import type { ProceduralModel } from '../../types/model';

export const cpuModel: ProceduralModel = {
  id: 'silicon-core-x1',
  name: 'Процессор — учебная модель',
  category: 'Компьютерная техника',
  description: 'Процедурно собранная модель корпуса процессора и условных внутренних узлов. Это демонстрационная схема, а не чертёж конкретного серийного чипа.',
  difficulty: 'Начальный',
  componentCount: 9,
  components: [
    { id: 'package', name: 'Защитная крышка', kind: 'package', description: 'Верхняя металлическая пластина корпуса.', purpose: 'Защищает кристалл и помогает передавать тепло системе охлаждения.', material: 'Никелированная медь (условно)', position: [0, 0.18, 0], size: [2.55, 0.18, 2.55], color: '#aeb8c9', explode: [0, 1.35, 0] },
    { id: 'substrate', name: 'Подложка', kind: 'substrate', description: 'Основа корпуса, на которой размещаются соединения и кристалл.', purpose: 'Соединяет внутренние элементы с контактной площадкой.', material: 'Композит (условно)', position: [0, -0.02, 0], size: [2.9, 0.16, 2.9], color: '#263b55', explode: [0, -0.55, 0] },
    { id: 'die', name: 'Кремниевый кристалл', kind: 'silicon', description: 'Условная модель полупроводникового кристалла.', purpose: 'Выполняет вычисления и управляет потоками данных.', material: 'Кремний', position: [0, 0.32, 0], size: [1.25, 0.1, 1.25], color: '#7d5cff', explode: [0, 0.85, 0] },
    { id: 'core-a', name: 'Вычислительный блок A', kind: 'silicon', description: 'Условный блок внутри кристалла.', purpose: 'Показывает, как сложная структура может быть разделена на логические узлы.', material: 'Кремний', position: [-0.32, 0.39, -0.28], size: [0.42, 0.055, 0.42], color: '#b59aff', explode: [-0.7, 1.05, -0.45], parentId: 'die' },
    { id: 'core-b', name: 'Вычислительный блок B', kind: 'silicon', description: 'Второй условный вычислительный блок.', purpose: 'Демонстрирует вложенность компонентов.', material: 'Кремний', position: [0.32, 0.39, -0.28], size: [0.42, 0.055, 0.42], color: '#9b83ff', explode: [0.7, 1.05, -0.45], parentId: 'die' },
    { id: 'cache', name: 'Кэш-память', kind: 'silicon', description: 'Условная область кэш-памяти.', purpose: 'Хранит часто используемые данные ближе к вычислительным блокам.', material: 'Кремний', position: [-0.32, 0.39, 0.28], size: [0.42, 0.055, 0.42], color: '#65c9e8', explode: [-0.7, 1.05, 0.45], parentId: 'die' },
    { id: 'controller', name: 'Контроллер', kind: 'silicon', description: 'Условный управляющий блок.', purpose: 'Координирует обмен данными между узлами.', material: 'Кремний', position: [0.32, 0.39, 0.28], size: [0.42, 0.055, 0.42], color: '#50d6b1', explode: [0.7, 1.05, 0.45], parentId: 'die' },
    { id: 'contacts', name: 'Контактная площадка', kind: 'contact', description: 'Нижняя сторона корпуса с контактами.', purpose: 'Обеспечивает электрическое соединение с сокетом материнской платы.', material: 'Металл', position: [0, -0.16, 0], size: [2.55, 0.055, 2.55], color: '#d8b76a', explode: [0, -1.05, 0] },
    { id: 'pins', name: 'Контактные зоны', kind: 'detail', description: 'Условно показанные контактные участки на нижней стороне.', purpose: 'Передают питание и сигналы между процессором и платой.', material: 'Металлическое покрытие', position: [0, -0.205, 0], size: [2.15, 0.025, 2.15], color: '#f0d48b', explode: [0, -1.35, 0], parentId: 'contacts' },
  ],
};