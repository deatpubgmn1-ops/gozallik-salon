import { SERVICES_PART_1 } from './servicesPart1';
import { SERVICES_PART_2 } from './servicesPart2';
import { BeautyService } from '../types/salon';

export const ALL_SERVICES: BeautyService[] = [...SERVICES_PART_1, ...SERVICES_PART_2];
