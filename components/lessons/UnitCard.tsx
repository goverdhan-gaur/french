'use client';

import React from 'react';
import { Unit } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronRight, BookOpen, Layers } from 'lucide-react';
import Link from 'next/link';

interface UnitCardProps {
  unit: Unit;
  isLocked?: boolean;
}

export function UnitCard({ unit, isLocked = false }: UnitCardProps) {
  return (
    <Card className={`overflow-hidden transition-all hover:shadow-md ${isLocked ? 'opacity-70 grayscale' : ''}`}>
      <div className="flex flex-col md:flex-row">
        {/* Image/Icon Section */}
        <div className="bg-muted md:w-48 h-32 md:h-auto flex items-center justify-center shrink-0">
            {/* Placeholder for now */}
            <div className="text-4xl">🇫🇷</div>
        </div>

        {/* Content Section */}
        <div className="flex-1 flex flex-col">
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <div className="space-y-1">
                        <Badge variant="outline" className="mb-2">Unit {unit.unitNumber}</Badge>
                        <CardTitle className="text-xl">{unit.title}</CardTitle>
                        <CardDescription className="italic">{unit.titleFrench}</CardDescription>
                    </div>
                    {/* Badge for Level */}
                    <Badge className={
                        unit.level === 'A1' ? 'bg-green-500' :
                        unit.level === 'A2' ? 'bg-blue-500' :
                        unit.level === 'B1' ? 'bg-yellow-500' : 'bg-red-500'
                    }>{unit.level}</Badge>
                </div>
            </CardHeader>
            <CardContent className="flex-1 pb-4">
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {unit.description}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center">
                        <BookOpen className="h-3 w-3 mr-1" />
                        {unit.totalLessons} Lessons
                    </div>
                    <div className="flex items-center">
                        <Layers className="h-3 w-3 mr-1" />
                        {unit.vocabularyCount} Words
                    </div>
                </div>
            </CardContent>
            
            <div className="p-4 pt-0 mt-auto md:text-right">
                <Link href={`/learn/${unit.level.toLowerCase()}/${unit.id}`}>
                    <Button disabled={isLocked} variant={isLocked ? "outline" : "default"} className="w-full md:w-auto">
                        {isLocked ? 'Locked' : 'Start Unit'}
                        {!isLocked && <ChevronRight className="ml-2 h-4 w-4" />}
                    </Button>
                </Link>
            </div>
        </div>
      </div>
    </Card>
  );
}
