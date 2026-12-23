import { describe, expect, it } from 'vitest';
import { modelCatalog } from './index';

describe('procedural model catalogue', () => {
  it('contains unique model identifiers', () => {
    const ids = modelCatalog.map((model) => model.id);
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps declared component counts synchronized with actual data', () => {
    for (const model of modelCatalog) {
      expect(model.componentCount, model.id).toBe(model.components.length);
    }
  });

  it('has unique component identifiers within each model', () => {
    for (const model of modelCatalog) {
      const ids = model.components.map((component) => component.id);
      expect(ids.every(Boolean), model.id).toBe(true);
      expect(new Set(ids).size, model.id).toBe(ids.length);
    }
  });

  it('uses valid parent references and finite positive geometry', () => {
    for (const model of modelCatalog) {
      const ids = new Set(model.components.map((component) => component.id));
      for (const component of model.components) {
        if (component.parentId) expect(ids.has(component.parentId), component.id).toBe(true);
        expect(component.position.every(Number.isFinite), component.id).toBe(true);
        expect(component.explode.every(Number.isFinite), component.id).toBe(true);
        expect(component.size.every((value) => Number.isFinite(value) && value > 0), component.id).toBe(true);
      }
    }
  });
});
