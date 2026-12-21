export type ComponentKind = 'package' | 'board' | 'silicon' | 'contact' | 'substrate' | 'detail';

export type ComponentShape = 'box' | 'cylinder' | 'ring' | 'gear' | 'lens' | 'markers' | 'hand-hour' | 'hand-minute' | 'hand-second' | 'crown' | 'screws';

export interface ModelComponent {
  id: string;
  name: string;
  kind: ComponentKind;
  shape?: ComponentShape;
  description: string;
  purpose: string;
  material: string;
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  explode: [number, number, number];
  parentId?: string;
}

export interface ProceduralModel {
  id: string;
  name: string;
  category: string;
  description: string;
  difficulty: 'Начальный' | 'Средний' | 'Продвинутый';
  componentCount: number;
  components: ModelComponent[];
}

export interface ComponentGenerator {
  generate(): ProceduralModel;
}