'use client';

import React from 'react';
import { getAllUnits } from '@/data/curriculum';
import { UnitCard } from '@/components/lessons/UnitCard';

export default function LearnPage() {
  const units = getAllUnits();

  // In a real app, we would check user progress to determine locked state
  // For now, unlock all A1 units
  const isUnitLocked = (unit: any) => {
    // Demo logic: Only A1 is unlocked initially
    return unit.level !== 'A1';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Curriculum</h1>
        <p className="text-muted-foreground mt-1">
          Master French one unit at a time, from A1 to B2.
        </p>
      </div>

      <div className="space-y-6">
        {units.map((unit) => (
          <UnitCard 
            key={unit.id} 
            unit={unit} 
            isLocked={isUnitLocked(unit)} 
          />
        ))}
      </div>
    </div>
  );
}
