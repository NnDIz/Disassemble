import type { ProceduralModel } from '../../types/model';
import { cpuModel } from './cpu';
import { phoneModel } from './smartphone';
import { watchModel } from './watch';

export const modelCatalog: ProceduralModel[] = [cpuModel, phoneModel, watchModel];
export const getModelById = (id: string) => modelCatalog.find((model) => model.id === id);
