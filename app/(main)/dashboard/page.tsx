'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Star, BookOpen, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bonjour, {user.displayName?.split(' ')[0]}! 👋</h1>
          <p className="text-muted-foreground mt-1">Ready to continue your French journey?</p>
        </div>
        <Link href="/learn">
            <Button size="lg" className="w-full md:w-auto">
            Continue Learning
            <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Day Streak</p>
              <Flame className="h-4 w-4 text-orange-500" />
            </div>
            <div className="text-2xl font-bold">{user.stats.currentStreak}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Total XP</p>
              <Star className="h-4 w-4 text-yellow-500" />
            </div>
            <div className="text-2xl font-bold">{user.stats.totalXP}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Words Learned</p>
              <BookOpen className="h-4 w-4 text-blue-500" />
            </div>
            <div className="text-2xl font-bold">{user.stats.totalWordsLearned}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Hours Studied</p>
              <Clock className="h-4 w-4 text-green-500" />
            </div>
            <div className="text-2xl font-bold">
              {Math.round(user.stats.totalStudyMinutes / 60 * 10) / 10}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Daily Goal */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Daily Goal</CardTitle>
            <CardDescription>
              You&apos;ve completed 0 of {user.settings.dailyGoalMinutes} minutes today.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
               <Progress value={0} className="h-4" />
               <p className="text-sm text-muted-foreground text-center">
                 Keep going! You&apos;re doing great.
               </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
             <Link href="/review">
                <Button variant="outline" className="w-full justify-start">
                    <RotateCw className="mr-2 h-4 w-4" />
                    Review Flashcards
                </Button>
             </Link>
             <Link href="/practice">
                <Button variant="outline" className="w-full justify-start">
                    <Dumbbell className="mr-2 h-4 w-4" />
                    Practice Exercises
                </Button>
             </Link>
          </CardContent>
        </Card>
      </div>
      
      {/* Current Level Progress */}
      <Card>
        <CardHeader>
            <CardTitle>Current Level: {user.currentLevel}</CardTitle>
            <CardDescription>Progress towards next level</CardDescription>
        </CardHeader>
        <CardContent>
             <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>0% Completed</span>
                    <span>100%</span>
                </div>
                <Progress value={5} className="h-3" />
             </div>
        </CardContent>
      </Card>
    </div>
  );
}
// Icon import for RotateCw was missing in Quick Actions part, adding it to imports
import { RotateCw } from 'lucide-react';
