# French Learning Web App Blueprint

## Overview
A personal French learning web application designed to take learners from A1 to B2 proficiency. The app leverages spaced repetition (SRS), comprehensible input, and gamification to ensure efficient learning. It is built with Next.js, Firebase, and Tailwind CSS, featuring a PWA architecture for offline capabilities.

## Completed
*   **Initialization**: Project structure, dependencies, global config.
*   **Authentication**:
    *   Auth Store, Hooks, Pages (`/login`, `/signup`).
    *   Protected route handling.
*   **Core Layout**:
    *   `MainLayout`, `Sidebar`, `Header`, `BottomNav`.
    *   `app/(main)/layout.tsx` for authenticated shell.
    *   `app/(main)/dashboard/page.tsx` with basic stats and quick actions.

## Current Plan: Learning Content Structure
The next phase is to set up the data structure for the curriculum and implement the Learn page.

### Steps
1.  **Data Models**:
    *   Create sample data for `Unit 1` in `data/curriculum/a1/unit1.json`.
    *   Create `data/curriculum/index.ts` to export curriculum data helpers.
2.  **Learn Page**:
    *   Create `app/(main)/learn/page.tsx` to list units/lessons.
    *   Create `components/lessons/UnitCard.tsx` to display unit info.
    *   Create `components/lessons/LessonList.tsx` to show lessons within a unit.

### Next Steps (Phase 2 Continued)
*   Vocabulary data seeding.
*   Implement Exercise components.
*   Lesson progression logic.
