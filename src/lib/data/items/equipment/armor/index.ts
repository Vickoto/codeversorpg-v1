import { ALL_CHEST_ARMOR } from './chest';
import { ALL_FEET_ARMOR } from './feet';
import { ALL_GLOVES_ARMOR } from './gloves';
import { ALL_HEAD_ARMOR } from './head';
import { ALL_LEGS_ARMOR } from './legs';
import { ALL_SHOULDERS_ARMOR } from './shoulders';
import type { EquipmentItem } from '@/lib/types';


export const StalwartRecruitSet: EquipmentItem[] = [
    ALL_HEAD_ARMOR.find(i => i.id === 'novice-tank-head')!,
    ALL_CHEST_ARMOR.find(i => i.id === 'novice-tank-chest')!,
    ALL_LEGS_ARMOR.find(i => i.id === 'novice-tank-legs')!,
    ALL_FEET_ARMOR.find(i => i.id === 'novice-tank-feet')!,
];

export const VanguardRecruitSet: EquipmentItem[] = [
    ALL_HEAD_ARMOR.find(i => i.id === 'novice-str-head')!,
    ALL_CHEST_ARMOR.find(i => i.id === 'novice-str-chest')!,
    ALL_GLOVES_ARMOR.find(i => i.id === 'novice-str-gloves')!,
    ALL_LEGS_ARMOR.find(i => i.id === 'novice-str-legs')!,
    ALL_FEET_ARMOR.find(i => i.id === 'novice-str-feet')!,
];


export { ALL_CHEST_ARMOR, ALL_FEET_ARMOR, ALL_GLOVES_ARMOR, ALL_HEAD_ARMOR, ALL_LEGS_ARMOR, ALL_SHOULDERS_ARMOR };
