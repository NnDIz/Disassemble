import { describe, expect, it } from 'vitest';
import { createProceduralModel } from './box';
import { cpuModel } from '../../data/models/cpu';

describe('createProceduralModel', () => {
  it('creates a normalized procedural model with a correct component count', () => {
    const model = createProceduralModel(cpuModel);
    expect(model.componentCount).toBe(9);
    expect(model.components).toHaveLength(9);
  });

  it('rejects duplicate component identifiers', () => {
    expect(() => createProceduralModel({ ...cpuModel, components: [cpuModel.components[0], cpuModel.components[0]] })).toThrow(/Duplicate/);
  });

  it('rejects missing parents', () => {
    expect(() => createProceduralModel({ ...cpuModel, components: [{ ...cpuModel.components[0], parentId: 'missing' }] })).toThrow(/Unknown parent/);
  });
});