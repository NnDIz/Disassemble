export type ComponentKind = 'package' | 'board' | 'silicon' | 'contact' | 'substrate' | 'detail';

export interface ModelComponent {
  id: string;
  name: string;
  kind: ComponentKind;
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