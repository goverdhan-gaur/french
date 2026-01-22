import { Unit, Lesson } from '@/types';
import a1unit1 from './a1/unit1.json';

// In a real app, this might come from Firestore
// For now, we import local JSON files
const units: Record<string, Unit> = {
  'a1-unit1': a1unit1 as Unit,
};

export const getAllUnits = (): Unit[] => {
  return Object.values(units).sort((a, b) => {
      if (a.level !== b.level) return a.level.localeCompare(b.level);
      return a.unitNumber - b.unitNumber;
  });
};

export const getUnitById = (unitId: string): Unit | undefined => {
  return units[unitId];
};

export const getLessonsForUnit = (unitId: string): string[] => {
    return units[unitId]?.lessonIds || [];
};
