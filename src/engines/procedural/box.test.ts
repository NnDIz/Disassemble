import { describe, expect, it } from 'vitest';
import { createProceduralModel } from './box';
import { cpuModel } from '../../data/models/cpu';
import { modelCatalog } from '../../data/models';

describe('createProceduralModel', () => {
  it('creates a normalized model with a correct component count', () => {
    const model = createProceduralModel(cpuModel);
    expect(model.componentCount).toBe(14);
    expect(model.components).toHaveLength(14);
  });

  it('clones coordinate tuples instead of sharing mutable arrays', () => {
    const model = createProceduralModel(cpuModel);
    expect(model.components[0].position).not.toBe(cpuModel.components[0].position);
    expect(model.components[0].size).not.toBe(cpuModel.components[0].size);
  });

  it('rejects duplicate component identifiers', () => {
    expect(() => createProceduralModel({ ...cpuModel, components: [cpuModel.components[0], cpuModel.components[0]] })).toThrow(/Duplicate/);
  });

  it('rejects missing parents', () => {
    expect(() => createProceduralModel({ ...cpuModel, components: [{ ...cpuModel.components[0], parentId: 'missing' }] })).toThrow(/Unknown parent/);
  });

  it('rejects circular parent relationships', () => {
    const a = { ...cpuModel.components[0], id: 'a', parentId: 'b' };
    const b = { ...cpuModel.components[1], id: 'b', parentId: 'a' };
    expect(() => createProceduralModel({ ...cpuModel, components: [a, b] })).toThrow(/Circular/);
  });

  it('rejects zero or negative dimensions', () => {
    const invalid = { ...cpuModel.components[0], size: [1, 0, 1] as [number, number, number] };
    expect(() => createProceduralModel({ ...cpuModel, components: [invalid] })).toThrow(/positive dimensions/);
  });

  it('rejects non-finite coordinates', () => {
    const invalid = { ...cpuModel.components[0], position: [0, Number.NaN, 0] as [number, number, number] };
    expect(() => createProceduralModel({ ...cpuModel, components: [invalid] })).toThrow(/invalid 3D coordinates/);
  });
});


describe('model catalog', () => {
  it('contains three distinct learning models', () => {
    expect(modelCatalog.map((model) => model.id)).toEqual([
      'silicon-core-x1',
      'smartphone-s01',
      'mechanical-watch-m01',
    ]);
  });

  it.each(modelCatalog)('validates model: $name', (model) => {
    const normalized = createProceduralModel(model);
    expect(normalized.componentCount).toBe(model.components.length);
    expect(normalized.components.length).toBeGreaterThan(10);
  });

  it('includes multiple geometry types beyond basic boxes', () => {
    const shapes = new Set(modelCatalog.flatMap((model) => model.components.map((part) => part.shape).filter(Boolean)));
    expect(shapes.has('cylinder')).toBe(true);
    expect(shapes.has('gear')).toBe(true);
    expect(shapes.has('ring')).toBe(true);
    expect(shapes.has('lens')).toBe(true);
  });
});
