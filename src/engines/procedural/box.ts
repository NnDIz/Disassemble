import type { ModelComponent, ProceduralModel } from '../../types/model';

/** Clone component tuples so callers cannot mutate the source model through shared arrays. */
export function createBoxComponent(input: ModelComponent): ModelComponent {
  const tuples = [input.position, input.size, input.explode];
  if (tuples.some((tuple) => tuple.length !== 3 || tuple.some((value) => !Number.isFinite(value)))) {
    throw new Error('Component "' + input.id + '" has invalid 3D coordinates');
  }
  if (input.size.some((value) => value <= 0)) {
    throw new Error('Component "' + input.id + '" must have positive dimensions');
  }
  if (!input.id.trim() || !input.name.trim()) {
    throw new Error('Every component must have a non-empty id and name');
  }
  return {
    ...input,
    position: [...input.position],
    size: [...input.size],
    explode: [...input.explode],
  };
}

/** Validate and normalize a model before it is handed to the renderer. */
export function createProceduralModel(model: ProceduralModel): ProceduralModel {
  if (!model.id.trim() || !model.name.trim()) {
    throw new Error('A model must have a non-empty id and name');
  }

  const ids = new Set<string>();
  const components = model.components.map((component) => {
    if (ids.has(component.id)) throw new Error('Duplicate component id: ' + component.id);
    ids.add(component.id);
    return createBoxComponent(component);
  });

  const byId = new Map(components.map((component) => [component.id, component]));
  for (const component of components) {
    if (component.parentId && !byId.has(component.parentId)) {
      throw new Error('Unknown parent "' + component.parentId + '" for component "' + component.id + '"');
    }
    if (component.parentId === component.id) {
      throw new Error('A component cannot be its own parent: ' + component.id);
    }

    const visited = new Set([component.id]);
    let parentId = component.parentId;
    while (parentId) {
      if (visited.has(parentId)) {
        throw new Error('Circular component hierarchy detected at: ' + parentId);
      }
      visited.add(parentId);
      parentId = byId.get(parentId)?.parentId;
    }
  }

  return { ...model, components, componentCount: components.length };
}
