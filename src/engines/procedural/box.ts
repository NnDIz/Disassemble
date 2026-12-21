import type { ModelComponent, ProceduralModel } from '../../types/model';

/** Minimal procedural-model factory. Geometry is generated at runtime, not loaded from a model marketplace. */
export function createBoxComponent(input: ModelComponent): ModelComponent {
  return { ...input, position: [...input.position], size: [...input.size], explode: [...input.explode] };
}

export function createProceduralModel(model: ProceduralModel): ProceduralModel {
  const ids = new Set<string>();
  const components = model.components.map((component) => {
    if (ids.has(component.id)) throw new Error('Duplicate component id: ' + component.id);
    ids.add(component.id);
    return createBoxComponent(component);
  });
  for (const component of components) {
    if (component.parentId && !ids.has(component.parentId)) {
      throw new Error('Unknown parent "' + component.parentId + '" for component "' + component.id + '"');
    }
  }
  return { ...model, components, componentCount: components.length };
}