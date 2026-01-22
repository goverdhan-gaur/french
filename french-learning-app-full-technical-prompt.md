# French Learning Web App - Complete Development Prompt

## Project Overview

Build a personal French learning web application using Next.js and Firebase that takes learners from complete beginner (A1) to upper-intermediate (B2) proficiency. The app combines spaced repetition for vocabulary retention, comprehensible input for natural acquisition, and gamification for sustained engagement.

**Target User:** Personal use (single user, but architecture should support multi-user)
**Platform:** Web (PWA for offline capability)
**Goal:** Learn French efficiently using evidence-based methodologies

---

## Tech Stack

```
Framework:          Next.js 14+ (App Router)
Language:           TypeScript
UI Library:         React 18+
Styling:            Tailwind CSS
Component Library:  shadcn/ui
State Management:   Zustand (client state) + React Query/TanStack Query (server state)
Database:           Firebase Firestore
Authentication:     Firebase Auth (Email/Password + Google)
Storage:            Firebase Storage (audio files, images)
SRS Algorithm:      ts-fsrs (npm package)
Speech Recognition: Web Speech API
Text-to-Speech:     Web Speech Synthesis API + ElevenLabs API (premium voices)
Audio Playback:     Howler.js
Form Handling:      React Hook Form + Zod validation
Animations:         Framer Motion
Charts:             Recharts
PWA:                next-pwa + Workbox
Local Storage:      IndexedDB via Dexie.js (offline support)
Deployment:         Vercel
```

### Package.json Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "typescript": "^5.0.0",
    "firebase": "^10.7.0",
    "firebase-admin": "^12.0.0",
    "ts-fsrs": "^4.0.0",
    "zustand": "^4.4.0",
    "@tanstack/react-query": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "framer-motion": "^10.16.0",
    "howler": "^2.2.4",
    "dexie": "^3.2.0",
    "dexie-react-hooks": "^1.1.0",
    "react-hook-form": "^7.48.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "recharts": "^2.10.0",
    "date-fns": "^2.30.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "lucide-react": "^0.294.0",
    "next-pwa": "^5.6.0",
    "@radix-ui/react-dialog": "^1.0.0",
    "@radix-ui/react-dropdown-menu": "^2.0.0",
    "@radix-ui/react-progress": "^1.0.0",
    "@radix-ui/react-tabs": "^1.0.0",
    "@radix-ui/react-toast": "^1.0.0",
    "@radix-ui/react-tooltip": "^1.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/howler": "^2.2.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^14.0.0",
    "prettier": "^3.0.0"
  }
}
```

---

## Project Structure

```
french-learning-app/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── (main)/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── learn/
│   │   │   ├── page.tsx
│   │   │   ├── [level]/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [unitId]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── [lessonId]/
│   │   │   │           └── page.tsx
│   │   ├── review/
│   │   │   └── page.tsx
│   │   ├── practice/
│   │   │   ├── page.tsx
│   │   │   ├── speaking/
│   │   │   │   └── page.tsx
│   │   │   ├── listening/
│   │   │   │   └── page.tsx
│   │   │   ├── reading/
│   │   │   │   └── page.tsx
│   │   │   └── writing/
│   │   │       └── page.tsx
│   │   ├── progress/
│   │   │   ├── page.tsx
│   │   │   ├── vocabulary/
│   │   │   │   └── page.tsx
│   │   │   ├── grammar/
│   │   │   │   └── page.tsx
│   │   │   └── achievements/
│   │   │       └── page.tsx
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   └── route.ts
│   │   ├── tts/
│   │   │   └── route.ts
│   │   └── sync/
│   │       └── route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/                          # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── progress.tsx
│   │   ├── toast.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── BottomNav.tsx
│   │   ├── MainLayout.tsx
│   │   └── AuthLayout.tsx
│   ├── dashboard/
│   │   ├── DailyProgress.tsx
│   │   ├── StreakDisplay.tsx
│   │   ├── ReviewCard.tsx
│   │   ├── ContinueLearning.tsx
│   │   └── QuickActions.tsx
│   ├── lessons/
│   │   ├── LessonContainer.tsx
│   │   ├── LessonProgress.tsx
│   │   ├── LessonComplete.tsx
│   │   └── UnitCard.tsx
│   ├── exercises/
│   │   ├── ExerciseContainer.tsx
│   │   ├── ExerciseResult.tsx
│   │   ├── vocabulary/
│   │   │   ├── MultipleChoice.tsx
│   │   │   ├── TypeAnswer.tsx
│   │   │   ├── AudioRecognition.tsx
│   │   │   ├── PictureMatch.tsx
│   │   │   └── WordIntroduction.tsx
│   │   ├── grammar/
│   │   │   ├── ClozeExercise.tsx
│   │   │   ├── SentenceBuilder.tsx
│   │   │   ├── ConjugationTable.tsx
│   │   │   ├── ErrorCorrection.tsx
│   │   │   └── GrammarTransform.tsx
│   │   ├── listening/
│   │   │   ├── Dictation.tsx
│   │   │   ├── ListenComprehension.tsx
│   │   │   ├── ListenAndSelect.tsx
│   │   │   └── SpeedListening.tsx
│   │   ├── speaking/
│   │   │   ├── Shadowing.tsx
│   │   │   ├── ReadAloud.tsx
│   │   │   ├── PictureDescription.tsx
│   │   │   └── Conversation.tsx
│   │   ├── reading/
│   │   │   ├── ReadingPassage.tsx
│   │   │   ├── ComprehensionQuestions.tsx
│   │   │   └── VocabularyInContext.tsx
│   │   └── writing/
│   │       ├── GuidedWriting.tsx
│   │       ├── Translation.tsx
│   │       └── FreeWriting.tsx
│   ├── review/
│   │   ├── ReviewSession.tsx
│   │   ├── Flashcard.tsx
│   │   ├── FlashcardFront.tsx
│   │   ├── FlashcardBack.tsx
│   │   ├── RatingButtons.tsx
│   │   └── ReviewSummary.tsx
│   ├── progress/
│   │   ├── StatsOverview.tsx
│   │   ├── VocabularyList.tsx
│   │   ├── VocabularyDetail.tsx
│   │   ├── GrammarReference.tsx
│   │   ├── AchievementGrid.tsx
│   │   ├── StreakCalendar.tsx
│   │   └── ProgressCharts.tsx
│   ├── audio/
│   │   ├── AudioPlayer.tsx
│   │   ├── AudioRecorder.tsx
│   │   ├── PlayButton.tsx
│   │   └── SpeedControl.tsx
│   ├── gamification/
│   │   ├── XPDisplay.tsx
│   │   ├── LevelBadge.tsx
│   │   ├── StreakFire.tsx
│   │   ├── AchievementToast.tsx
│   │   └── ProgressRing.tsx
│   └── common/
│       ├── FrenchKeyboard.tsx
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       └── OfflineIndicator.tsx
├── lib/
│   ├── firebase/
│   │   ├── config.ts
│   │   ├── auth.ts
│   │   ├── firestore.ts
│   │   └── storage.ts
│   ├── srs/
│   │   ├── fsrs.ts
│   │   ├── cardGenerator.ts
│   │   └── scheduler.ts
│   ├── speech/
│   │   ├── recognition.ts
│   │   ├── synthesis.ts
│   │   └── pronunciation.ts
│   ├── offline/
│   │   ├── db.ts
│   │   ├── sync.ts
│   │   └── queue.ts
│   └── utils/
│       ├── cn.ts
│       ├── dates.ts
│       ├── scoring.ts
│       └── validators.ts
├── hooks/
│   ├── useAuth.ts
│   ├── useUser.ts
│   ├── useSRS.ts
│   ├── useLesson.ts
│   ├── useExercise.ts
│   ├── useAudio.ts
│   ├── useSpeechRecognition.ts
│   ├── useSpeechSynthesis.ts
│   ├── useStreak.ts
│   ├── useAchievements.ts
│   ├── useOffline.ts
│   └── useKeyboard.ts
├── stores/
│   ├── authStore.ts
│   ├── userStore.ts
│   ├── lessonStore.ts
│   ├── reviewStore.ts
│   ├── settingsStore.ts
│   └── offlineStore.ts
├── types/
│   ├── user.ts
│   ├── vocabulary.ts
│   ├── grammar.ts
│   ├── lesson.ts
│   ├── exercise.ts
│   ├── card.ts
│   ├── achievement.ts
│   └── index.ts
├── constants/
│   ├── levels.ts
│   ├── achievements.ts
│   ├── exercises.ts
│   └── config.ts
├── data/
│   ├── curriculum/
│   │   ├── a1/
│   │   │   ├── unit1.json
│   │   │   ├── unit2.json
│   │   │   └── ...
│   │   ├── a2/
│   │   ├── b1/
│   │   └── b2/
│   ├── vocabulary/
│   │   ├── a1-vocabulary.json
│   │   ├── a2-vocabulary.json
│   │   ├── b1-vocabulary.json
│   │   └── b2-vocabulary.json
│   └── grammar/
│       ├── topics.json
│       └── explanations/
├── public/
│   ├── audio/
│   │   └── vocabulary/
│   ├── images/
│   │   ├── vocabulary/
│   │   └── achievements/
│   ├── icons/
│   ├── manifest.json
│   └── sw.js
├── styles/
│   └── globals.css
├── .env.local
├── .env.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## Firebase Configuration

### Firestore Database Structure

```typescript
// Collection: users
interface UserDocument {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  
  // Profile
  currentLevel: 'A1' | 'A2' | 'B1' | 'B2';
  nativeLanguage: string;
  learningGoal: string;
  
  // Settings
  dailyGoalMinutes: number;
  newCardsPerDay: number;
  audioAutoplay: boolean;
  notificationsEnabled: boolean;
  reminderTime?: string;
  
  // Stats
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: Timestamp | null;
  totalStudyMinutes: number;
  totalWordsLearned: number;
  totalLessonsCompleted: number;
  
  // Onboarding
  onboardingCompleted: boolean;
  placementTestCompleted: boolean;
  placementTestResult?: string;
}

// Subcollection: users/{uid}/cards
interface CardDocument {
  id: string;
  cardType: 'vocab_fr_en' | 'vocab_en_fr' | 'vocab_audio' | 'cloze' | 'conjugation' | 'sentence';
  contentType: 'vocabulary' | 'grammar';
  contentId: string;
  
  // Card content
  front: string;
  back: string;
  audioUrl?: string;
  imageUrl?: string;
  hint?: string;
  
  // FSRS fields
  due: Timestamp;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: 0 | 1 | 2 | 3; // New, Learning, Review, Relearning
  lastReview: Timestamp | null;
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
  sourceLesson?: string;
  tags: string[];
}

// Subcollection: users/{uid}/lessonProgress
interface LessonProgressDocument {
  lessonId: string;
  unitId: string;
  level: string;
  status: 'locked' | 'available' | 'in_progress' | 'completed';
  score?: number;
  bestScore?: number;
  completedAt?: Timestamp;
  attempts: number;
  exerciseProgress: {
    currentIndex: number;
    answers: ExerciseAnswer[];
  };
}

// Subcollection: users/{uid}/studySessions
interface StudySessionDocument {
  id: string;
  type: 'lesson' | 'review' | 'practice';
  startedAt: Timestamp;
  endedAt?: Timestamp;
  durationSeconds: number;
  
  // For reviews
  cardsReviewed?: number;
  cardsCorrect?: number;
  
  // For lessons
  lessonId?: string;
  exercisesCompleted?: number;
  exercisesCorrect?: number;
  
  xpEarned: number;
  newWordsLearned: number;
}

// Subcollection: users/{uid}/achievements
interface UserAchievementDocument {
  achievementId: string;
  unlockedAt: Timestamp;
  notified: boolean;
}

// Subcollection: users/{uid}/vocabularyNotes
interface VocabularyNoteDocument {
  vocabularyId: string;
  note: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Collection: vocabulary
interface VocabularyDocument {
  id: string;
  french: string;
  english: string;
  pronunciationIPA: string;
  audioUrl: string;
  imageUrl?: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'preposition' | 'conjunction' | 'pronoun' | 'interjection';
  gender?: 'masculine' | 'feminine';
  plural?: string;
  
  // For verbs
  conjugation?: {
    present: VerbConjugation;
    passeCompose?: VerbConjugation;
    imparfait?: VerbConjugation;
    future?: VerbConjugation;
    conditional?: VerbConjugation;
    subjunctive?: VerbConjugation;
  };
  
  exampleSentences: {
    french: string;
    english: string;
    audioUrl: string;
  }[];
  
  level: 'A1' | 'A2' | 'B1' | 'B2';
  frequencyRank: number;
  unit: string;
  lesson: string;
  tags: string[];
  relatedWords: string[];
  
  // Common mistakes / false friends
  notes?: string;
  falseFriend?: {
    english: string;
    explanation: string;
  };
}

interface VerbConjugation {
  je: string;
  tu: string;
  il: string;
  nous: string;
  vous: string;
  ils: string;
  auxiliaryVerb?: 'avoir' | 'être';
  pastParticiple?: string;
}

// Collection: grammarTopics
interface GrammarTopicDocument {
  id: string;
  slug: string;
  title: string;
  titleFrench: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  unit: string;
  orderIndex: number;
  
  explanation: string; // Markdown
  examples: {
    french: string;
    english: string;
    audioUrl: string;
    highlight?: string; // Part to highlight
  }[];
  
  rules: {
    title: string;
    content: string;
    exceptions?: string[];
  }[];
  
  commonMistakes: {
    wrong: string;
    correct: string;
    explanation: string;
  }[];
  
  relatedTopics: string[];
  prerequisiteTopics: string[];
}

// Collection: lessons
interface LessonDocument {
  id: string;
  slug: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  unitId: string;
  unitNumber: number;
  lessonNumber: number;
  
  title: string;
  titleFrench: string;
  description: string;
  objectives: string[];
  
  estimatedMinutes: number;
  xpReward: number;
  
  // Content references
  vocabularyIds: string[];
  grammarTopicId?: string;
  
  // Exercises
  exercises: Exercise[];
  
  // Prerequisites
  prerequisiteLessons: string[];
  
  // Cultural note
  culturalNote?: {
    title: string;
    content: string;
    imageUrl?: string;
  };
}

// Collection: units
interface UnitDocument {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  unitNumber: number;
  
  title: string;
  titleFrench: string;
  description: string;
  theme: string;
  
  imageUrl: string;
  
  lessonIds: string[];
  totalLessons: number;
  
  learningObjectives: string[];
  vocabularyCount: number;
  grammarTopics: string[];
}

// Collection: achievements
interface AchievementDocument {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string; // Emoji or icon name
  category: 'learning' | 'progress' | 'skill' | 'consistency' | 'challenge';
  xpReward: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  
  criteria: {
    type: string;
    target: number;
    comparison: 'gte' | 'eq' | 'lte';
  };
  
  hidden: boolean; // Don't show until unlocked
  orderIndex: number;
}
```

### Firebase Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      match /cards/{cardId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /lessonProgress/{progressId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /studySessions/{sessionId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /achievements/{achievementId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /vocabularyNotes/{noteId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
    
    // Public read access for content
    match /vocabulary/{vocabId} {
      allow read: if request.auth != null;
      allow write: if false; // Admin only via Firebase Admin SDK
    }
    
    match /grammarTopics/{topicId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
    
    match /lessons/{lessonId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
    
    match /units/{unitId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
    
    match /achievements/{achievementId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
```

### Firebase Storage Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Audio files are publicly readable
    match /audio/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if false;
    }
    
    // Images are publicly readable
    match /images/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if false;
    }
    
    // User recordings
    match /users/{userId}/recordings/{recordingId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## TypeScript Type Definitions

### types/index.ts

```typescript
// ============================================
// USER TYPES
// ============================================

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  currentLevel: CEFRLevel;
  nativeLanguage: string;
  learningGoal: string;
  settings: UserSettings;
  stats: UserStats;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSettings {
  dailyGoalMinutes: number;
  newCardsPerDay: number;
  audioAutoplay: boolean;
  notificationsEnabled: boolean;
  reminderTime?: string;
  showPronunciation: 'always' | 'on_tap' | 'never';
  reviewOrder: 'oldest' | 'random' | 'difficult';
  typingEnabled: boolean;
  fontSize: 'small' | 'medium' | 'large' | 'xlarge';
  highContrast: boolean;
  reduceAnimations: boolean;
}

export interface UserStats {
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: Date | null;
  totalStudyMinutes: number;
  totalWordsLearned: number;
  totalLessonsCompleted: number;
  averageAccuracy: number;
}

// ============================================
// VOCABULARY TYPES
// ============================================

export type PartOfSpeech = 
  | 'noun' 
  | 'verb' 
  | 'adjective' 
  | 'adverb' 
  | 'preposition' 
  | 'conjunction' 
  | 'pronoun' 
  | 'interjection'
  | 'article'
  | 'expression';

export type Gender = 'masculine' | 'feminine';

export interface VerbConjugation {
  je: string;
  tu: string;
  il: string;
  nous: string;
  vous: string;
  ils: string;
  auxiliaryVerb?: 'avoir' | 'être';
  pastParticiple?: string;
}

export interface VocabularyItem {
  id: string;
  french: string;
  english: string;
  pronunciationIPA: string;
  audioUrl: string;
  imageUrl?: string;
  partOfSpeech: PartOfSpeech;
  gender?: Gender;
  plural?: string;
  conjugation?: {
    present: VerbConjugation;
    passeCompose?: VerbConjugation;
    imparfait?: VerbConjugation;
    future?: VerbConjugation;
    conditional?: VerbConjugation;
    subjunctive?: VerbConjugation;
  };
  exampleSentences: ExampleSentence[];
  level: CEFRLevel;
  frequencyRank: number;
  unit: string;
  lesson: string;
  tags: string[];
  relatedWords: string[];
  notes?: string;
  falseFriend?: {
    english: string;
    explanation: string;
  };
}

export interface ExampleSentence {
  french: string;
  english: string;
  audioUrl: string;
}

// ============================================
// GRAMMAR TYPES
// ============================================

export interface GrammarTopic {
  id: string;
  slug: string;
  title: string;
  titleFrench: string;
  level: CEFRLevel;
  unit: string;
  orderIndex: number;
  explanation: string;
  examples: GrammarExample[];
  rules: GrammarRule[];
  commonMistakes: CommonMistake[];
  relatedTopics: string[];
  prerequisiteTopics: string[];
}

export interface GrammarExample {
  french: string;
  english: string;
  audioUrl: string;
  highlight?: string;
}

export interface GrammarRule {
  title: string;
  content: string;
  exceptions?: string[];
}

export interface CommonMistake {
  wrong: string;
  correct: string;
  explanation: string;
}

// ============================================
// LESSON TYPES
// ============================================

export interface Unit {
  id: string;
  level: CEFRLevel;
  unitNumber: number;
  title: string;
  titleFrench: string;
  description: string;
  theme: string;
  imageUrl: string;
  lessonIds: string[];
  totalLessons: number;
  learningObjectives: string[];
  vocabularyCount: number;
  grammarTopics: string[];
}

export interface Lesson {
  id: string;
  slug: string;
  level: CEFRLevel;
  unitId: string;
  unitNumber: number;
  lessonNumber: number;
  title: string;
  titleFrench: string;
  description: string;
  objectives: string[];
  estimatedMinutes: number;
  xpReward: number;
  vocabularyIds: string[];
  grammarTopicId?: string;
  exercises: Exercise[];
  prerequisiteLessons: string[];
  culturalNote?: CulturalNote;
}

export interface CulturalNote {
  title: string;
  content: string;
  imageUrl?: string;
}

export interface LessonProgress {
  lessonId: string;
  unitId: string;
  level: string;
  status: 'locked' | 'available' | 'in_progress' | 'completed';
  score?: number;
  bestScore?: number;
  completedAt?: Date;
  attempts: number;
  exerciseProgress: {
    currentIndex: number;
    answers: ExerciseAnswer[];
  };
}

// ============================================
// EXERCISE TYPES
// ============================================

export type ExerciseType =
  // Vocabulary
  | 'word_introduction'
  | 'multiple_choice_fr_en'
  | 'multiple_choice_en_fr'
  | 'audio_recognition'
  | 'type_answer_en_fr'
  | 'type_answer_fr_en'
  | 'picture_match'
  // Grammar
  | 'cloze_deletion'
  | 'sentence_builder'
  | 'conjugation_table'
  | 'error_correction'
  | 'grammar_transform'
  // Listening
  | 'dictation'
  | 'listen_comprehension'
  | 'listen_select'
  | 'speed_listening'
  // Speaking
  | 'shadowing'
  | 'read_aloud'
  | 'picture_description'
  | 'conversation'
  // Reading
  | 'reading_passage'
  | 'comprehension_questions'
  | 'vocabulary_in_context'
  // Writing
  | 'guided_writing'
  | 'translation'
  | 'free_writing';

export interface BaseExercise {
  id: string;
  type: ExerciseType;
  instruction: string;
  hint?: string;
  points: number;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple_choice_fr_en' | 'multiple_choice_en_fr' | 'listen_select' | 'audio_recognition';
  prompt: string;
  audioUrl?: string;
  imageUrl?: string;
  options: {
    id: string;
    text: string;
    audioUrl?: string;
  }[];
  correctOptionId: string;
}

export interface TypeAnswerExercise extends BaseExercise {
  type: 'type_answer_en_fr' | 'type_answer_fr_en' | 'dictation' | 'translation';
  prompt: string;
  audioUrl?: string;
  correctAnswers: string[]; // Multiple acceptable answers
  acceptTypos: boolean;
  acceptAccentVariations: boolean;
}

export interface ClozeExercise extends BaseExercise {
  type: 'cloze_deletion';
  sentence: string; // Use {{blank}} for blank position
  blankWord: string;
  options?: string[]; // If multiple choice
  audioUrl?: string;
}

export interface SentenceBuilderExercise extends BaseExercise {
  type: 'sentence_builder';
  englishPrompt: string;
  correctOrder: string[];
  wordTiles: string[]; // Includes distractors
  audioUrl?: string;
}

export interface ConjugationExercise extends BaseExercise {
  type: 'conjugation_table';
  verb: string;
  verbEnglish: string;
  tense: string;
  correctConjugation: VerbConjugation;
  mode: 'type' | 'multiple_choice';
}

export interface ReadingExercise extends BaseExercise {
  type: 'reading_passage' | 'vocabulary_in_context';
  passage: string;
  audioUrl?: string;
  glossary: { word: string; definition: string }[];
  questions?: ComprehensionQuestion[];
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  questionFrench?: string;
  type: 'multiple_choice' | 'true_false' | 'short_answer';
  options?: string[];
  correctAnswer: string;
}

export interface SpeakingExercise extends BaseExercise {
  type: 'shadowing' | 'read_aloud' | 'picture_description' | 'conversation';
  prompt?: string;
  audioUrl?: string;
  imageUrl?: string;
  textToRead?: string;
  expectedResponse?: string;
  conversationFlow?: ConversationTurn[];
  vocabularyHints?: string[];
}

export interface ConversationTurn {
  speaker: 'ai' | 'user';
  audioUrl?: string;
  text?: string;
  expectedUserResponse?: string;
  responseHints?: string[];
}

export interface WritingExercise extends BaseExercise {
  type: 'guided_writing' | 'free_writing';
  prompt: string;
  promptFrench?: string;
  bulletPoints?: string[];
  minWords?: number;
  maxWords?: number;
  vocabularyHints?: string[];
  modelResponse?: string;
}

export type Exercise =
  | MultipleChoiceExercise
  | TypeAnswerExercise
  | ClozeExercise
  | SentenceBuilderExercise
  | ConjugationExercise
  | ReadingExercise
  | SpeakingExercise
  | WritingExercise;

export interface ExerciseAnswer {
  exerciseId: string;
  userAnswer: string | string[];
  isCorrect: boolean;
  timeSpentSeconds: number;
  attempts: number;
}

// ============================================
// SRS / FLASHCARD TYPES
// ============================================

export type CardType =
  | 'vocab_fr_en'
  | 'vocab_en_fr'
  | 'vocab_audio'
  | 'cloze_vocab'
  | 'cloze_grammar'
  | 'conjugation'
  | 'sentence';

export type CardState = 0 | 1 | 2 | 3; // New, Learning, Review, Relearning

export interface SRSCard {
  id: string;
  cardType: CardType;
  contentType: 'vocabulary' | 'grammar';
  contentId: string;
  
  front: string;
  back: string;
  audioUrl?: string;
  imageUrl?: string;
  hint?: string;
  context?: string; // Example sentence
  
  // FSRS fields
  due: Date;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: CardState;
  lastReview: Date | null;
  
  createdAt: Date;
  updatedAt: Date;
  sourceLesson?: string;
  tags: string[];
}

export type Rating = 1 | 2 | 3 | 4; // Again, Hard, Good, Easy

export interface ReviewResult {
  cardId: string;
  rating: Rating;
  reviewedAt: Date;
  responseTimeMs: number;
}

// ============================================
// ACHIEVEMENT TYPES
// ============================================

export type AchievementCategory = 
  | 'learning' 
  | 'progress' 
  | 'skill' 
  | 'consistency' 
  | 'challenge';

export type AchievementRarity = 
  | 'common' 
  | 'uncommon' 
  | 'rare' 
  | 'epic' 
  | 'legendary';

export interface Achievement {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  xpReward: number;
  rarity: AchievementRarity;
  criteria: AchievementCriteria;
  hidden: boolean;
  orderIndex: number;
}

export interface AchievementCriteria {
  type: string;
  target: number;
  comparison: 'gte' | 'eq' | 'lte';
}

export interface UserAchievement {
  achievementId: string;
  unlockedAt: Date;
  notified: boolean;
}

// ============================================
// STUDY SESSION TYPES
// ============================================

export type SessionType = 'lesson' | 'review' | 'practice';

export interface StudySession {
  id: string;
  type: SessionType;
  startedAt: Date;
  endedAt?: Date;
  durationSeconds: number;
  
  // For reviews
  cardsReviewed?: number;
  cardsCorrect?: number;
  
  // For lessons
  lessonId?: string;
  exercisesCompleted?: number;
  exercisesCorrect?: number;
  
  xpEarned: number;
  newWordsLearned: number;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
```

---

## Core Implementation Files

### lib/firebase/config.ts

```typescript
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
```

### lib/srs/fsrs.ts

```typescript
import { 
  createEmptyCard, 
  fsrs, 
  generatorParameters, 
  Rating,
  Card,
  RecordLog 
} from 'ts-fsrs';
import { SRSCard, Rating as AppRating } from '@/types';

// FSRS parameters optimized for language learning
const params = generatorParameters({
  maximum_interval: 365,
  enable_fuzz: true,
  request_retention: 0.9, // Target 90% retention
});

const scheduler = fsrs(params);

// Convert app rating to FSRS rating
function toFSRSRating(rating: AppRating): Rating {
  const map: Record<AppRating, Rating> = {
    1: Rating.Again,
    2: Rating.Hard,
    3: Rating.Good,
    4: Rating.Easy,
  };
  return map[rating];
}

// Convert FSRS card to app card format
function toAppCard(fsrsCard: Card, baseCard: Partial<SRSCard>): Partial<SRSCard> {
  return {
    ...baseCard,
    due: fsrsCard.due,
    stability: fsrsCard.stability,
    difficulty: fsrsCard.difficulty,
    elapsedDays: fsrsCard.elapsed_days,
    scheduledDays: fsrsCard.scheduled_days,
    reps: fsrsCard.reps,
    lapses: fsrsCard.lapses,
    state: fsrsCard.state as 0 | 1 | 2 | 3,
    lastReview: fsrsCard.last_review || null,
    updatedAt: new Date(),
  };
}

export function createNewCard(): Partial<SRSCard> {
  const emptyCard = createEmptyCard();
  return {
    due: emptyCard.due,
    stability: emptyCard.stability,
    difficulty: emptyCard.difficulty,
    elapsedDays: 0,
    scheduledDays: 0,
    reps: 0,
    lapses: 0,
    state: 0,
    lastReview: null,
  };
}

export function reviewCard(card: SRSCard, rating: AppRating): Partial<SRSCard> {
  const fsrsCard: Card = {
    due: card.due,
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsedDays,
    scheduled_days: card.scheduledDays,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.lastReview || undefined,
  };

  const now = new Date();
  const scheduling = scheduler.repeat(fsrsCard, now);
  const fsrsRating = toFSRSRating(rating);
  const newFsrsCard = scheduling[fsrsRating].card;

  return toAppCard(newFsrsCard, card);
}

export function getNextReviewDate(card: SRSCard, rating: AppRating): Date {
  const fsrsCard: Card = {
    due: card.due,
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsedDays,
    scheduled_days: card.scheduledDays,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.lastReview || undefined,
  };

  const now = new Date();
  const scheduling = scheduler.repeat(fsrsCard, now);
  const fsrsRating = toFSRSRating(rating);
  
  return scheduling[fsrsRating].card.due;
}

export function getDueCards(cards: SRSCard[]): SRSCard[] {
  const now = new Date();
  return cards
    .filter(card => card.due <= now)
    .sort((a, b) => a.due.getTime() - b.due.getTime());
}

export function getNewCards(cards: SRSCard[], limit: number): SRSCard[] {
  return cards
    .filter(card => card.state === 0)
    .slice(0, limit);
}

export { Rating };
```

### lib/srs/cardGenerator.ts

```typescript
import { VocabularyItem, GrammarTopic, SRSCard, CardType } from '@/types';
import { createNewCard } from './fsrs';
import { v4 as uuidv4 } from 'uuid';

export function generateVocabularyCards(
  vocab: VocabularyItem,
  userId: string,
  lessonId?: string
): Omit<SRSCard, 'id'>[] {
  const baseCard = {
    ...createNewCard(),
    contentType: 'vocabulary' as const,
    contentId: vocab.id,
    createdAt: new Date(),
    updatedAt: new Date(),
    sourceLesson: lessonId,
    tags: vocab.tags,
  };

  const cards: Omit<SRSCard, 'id'>[] = [];

  // French → English card
  cards.push({
    ...baseCard,
    cardType: 'vocab_fr_en',
    front: vocab.french,
    back: vocab.english,
    audioUrl: vocab.audioUrl,
    imageUrl: vocab.imageUrl,
    context: vocab.exampleSentences[0]?.french,
  });

  // English → French card
  cards.push({
    ...baseCard,
    cardType: 'vocab_en_fr',
    front: vocab.english,
    back: vocab.french,
    audioUrl: vocab.audioUrl,
    hint: vocab.pronunciationIPA,
  });

  // Audio → Meaning card
  cards.push({
    ...baseCard,
    cardType: 'vocab_audio',
    front: '🔊 Listen and recall the meaning',
    back: `${vocab.french} = ${vocab.english}`,
    audioUrl: vocab.audioUrl,
  });

  // Cloze card with example sentence
  if (vocab.exampleSentences.length > 0) {
    const example = vocab.exampleSentences[0];
    const clozeText = example.french.replace(
      new RegExp(vocab.french, 'gi'),
      '______'
    );
    
    cards.push({
      ...baseCard,
      cardType: 'cloze_vocab',
      front: `${clozeText}\n(${example.english})`,
      back: vocab.french,
      audioUrl: example.audioUrl,
      context: example.french,
    });
  }

  return cards;
}

export function generateGrammarCards(
  topic: GrammarTopic,
  userId: string,
  lessonId?: string
): Omit<SRSCard, 'id'>[] {
  const baseCard = {
    ...createNewCard(),
    contentType: 'grammar' as const,
    contentId: topic.id,
    createdAt: new Date(),
    updatedAt: new Date(),
    sourceLesson: lessonId,
    tags: [topic.level, 'grammar', topic.slug],
  };

  const cards: Omit<SRSCard, 'id'>[] = [];

  // Create cloze cards from examples
  topic.examples.forEach((example, index) => {
    if (example.highlight) {
      const clozeText = example.french.replace(
        example.highlight,
        '______'
      );
      
      cards.push({
        ...baseCard,
        cardType: 'cloze_grammar',
        front: `${clozeText}\n(${example.english})`,
        back: example.highlight,
        audioUrl: example.audioUrl,
        context: example.french,
        hint: topic.title,
      });
    }
  });

  return cards;
}

export function generateConjugationCards(
  vocab: VocabularyItem,
  userId: string,
  lessonId?: string
): Omit<SRSCard, 'id'>[] {
  if (!vocab.conjugation || vocab.partOfSpeech !== 'verb') {
    return [];
  }

  const cards: Omit<SRSCard, 'id'>[] = [];
  const baseCard = {
    ...createNewCard(),
    contentType: 'vocabulary' as const,
    contentId: vocab.id,
    createdAt: new Date(),
    updatedAt: new Date(),
    sourceLesson: lessonId,
    tags: [...vocab.tags, 'conjugation'],
  };

  const pronouns = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
  const conjugation = vocab.conjugation.present;
  const forms = [
    conjugation.je,
    conjugation.tu,
    conjugation.il,
    conjugation.nous,
    conjugation.vous,
    conjugation.ils,
  ];

  pronouns.forEach((pronoun, index) => {
    cards.push({
      ...baseCard,
      cardType: 'conjugation',
      front: `${vocab.french} (${vocab.english})\n${pronoun} ______`,
      back: forms[index],
      hint: `Present tense of "${vocab.french}"`,
    });
  });

  return cards;
}
```

### stores/userStore.ts

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserSettings, UserStats, CEFRLevel } from '@/types';

interface UserState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User | null) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  updateStats: (stats: Partial<UserStats>) => void;
  updateLevel: (level: CEFRLevel) => void;
  addXP: (amount: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  incrementWordsLearned: (count: number) => void;
  incrementLessonsCompleted: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialStats: UserStats = {
  totalXP: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastStudyDate: null,
  totalStudyMinutes: 0,
  totalWordsLearned: 0,
  totalLessonsCompleted: 0,
  averageAccuracy: 0,
};

const initialSettings: UserSettings = {
  dailyGoalMinutes: 15,
  newCardsPerDay: 20,
  audioAutoplay: true,
  notificationsEnabled: true,
  showPronunciation: 'always',
  reviewOrder: 'oldest',
  typingEnabled: true,
  fontSize: 'medium',
  highContrast: false,
  reduceAnimations: false,
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      error: null,

      setUser: (user) => set({ user, error: null }),

      updateSettings: (newSettings) => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              settings: { ...user.settings, ...newSettings },
              updatedAt: new Date(),
            },
          });
        }
      },

      updateStats: (newStats) => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              stats: { ...user.stats, ...newStats },
              updatedAt: new Date(),
            },
          });
        }
      },

      updateLevel: (level) => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              currentLevel: level,
              updatedAt: new Date(),
            },
          });
        }
      },

      addXP: (amount) => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              stats: {
                ...user.stats,
                totalXP: user.stats.totalXP + amount,
              },
              updatedAt: new Date(),
            },
          });
        }
      },

      incrementStreak: () => {
        const { user } = get();
        if (user) {
          const newStreak = user.stats.currentStreak + 1;
          set({
            user: {
              ...user,
              stats: {
                ...user.stats,
                currentStreak: newStreak,
                longestStreak: Math.max(newStreak, user.stats.longestStreak),
                lastStudyDate: new Date(),
              },
              updatedAt: new Date(),
            },
          });
        }
      },

      resetStreak: () => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              stats: {
                ...user.stats,
                currentStreak: 0,
              },
              updatedAt: new Date(),
            },
          });
        }
      },

      incrementWordsLearned: (count) => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              stats: {
                ...user.stats,
                totalWordsLearned: user.stats.totalWordsLearned + count,
              },
              updatedAt: new Date(),
            },
          });
        }
      },

      incrementLessonsCompleted: () => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              stats: {
                ...user.stats,
                totalLessonsCompleted: user.stats.totalLessonsCompleted + 1,
              },
              updatedAt: new Date(),
            },
          });
        }
      },

      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      reset: () => set({ user: null, isLoading: false, error: null }),
    }),
    {
      name: 'french-app-user',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
```

### stores/reviewStore.ts

```typescript
import { create } from 'zustand';
import { SRSCard, Rating, ReviewResult } from '@/types';
import { reviewCard, getDueCards } from '@/lib/srs/fsrs';

interface ReviewState {
  // Session state
  isSessionActive: boolean;
  sessionCards: SRSCard[];
  currentCardIndex: number;
  showAnswer: boolean;
  
  // Results
  reviewResults: ReviewResult[];
  sessionStartTime: Date | null;
  
  // Computed
  currentCard: SRSCard | null;
  cardsRemaining: number;
  cardsReviewed: number;
  correctCount: number;
  accuracy: number;
  
  // Actions
  startSession: (cards: SRSCard[]) => void;
  revealAnswer: () => void;
  rateCard: (rating: Rating) => SRSCard;
  nextCard: () => void;
  endSession: () => ReviewSessionSummary;
  reset: () => void;
}

interface ReviewSessionSummary {
  totalReviewed: number;
  correctCount: number;
  accuracy: number;
  duration: number;
  results: ReviewResult[];
  updatedCards: SRSCard[];
}

export const useReviewStore = create<ReviewState>((set, get) => ({
  isSessionActive: false,
  sessionCards: [],
  currentCardIndex: 0,
  showAnswer: false,
  reviewResults: [],
  sessionStartTime: null,

  get currentCard() {
    const { sessionCards, currentCardIndex } = get();
    return sessionCards[currentCardIndex] || null;
  },

  get cardsRemaining() {
    const { sessionCards, currentCardIndex } = get();
    return sessionCards.length - currentCardIndex;
  },

  get cardsReviewed() {
    return get().reviewResults.length;
  },

  get correctCount() {
    return get().reviewResults.filter(r => r.rating >= 3).length;
  },

  get accuracy() {
    const { reviewResults } = get();
    if (reviewResults.length === 0) return 0;
    const correct = reviewResults.filter(r => r.rating >= 3).length;
    return Math.round((correct / reviewResults.length) * 100);
  },

  startSession: (cards) => {
    set({
      isSessionActive: true,
      sessionCards: cards,
      currentCardIndex: 0,
      showAnswer: false,
      reviewResults: [],
      sessionStartTime: new Date(),
    });
  },

  revealAnswer: () => {
    set({ showAnswer: true });
  },

  rateCard: (rating) => {
    const { sessionCards, currentCardIndex, reviewResults } = get();
    const card = sessionCards[currentCardIndex];
    
    // Update card with new SRS values
    const updatedCardData = reviewCard(card, rating);
    const updatedCard: SRSCard = { ...card, ...updatedCardData };
    
    // Record result
    const result: ReviewResult = {
      cardId: card.id,
      rating,
      reviewedAt: new Date(),
      responseTimeMs: 0, // TODO: Track actual response time
    };
    
    // Update session cards array
    const newSessionCards = [...sessionCards];
    newSessionCards[currentCardIndex] = updatedCard;
    
    set({
      sessionCards: newSessionCards,
      reviewResults: [...reviewResults, result],
    });
    
    return updatedCard;
  },

  nextCard: () => {
    const { currentCardIndex, sessionCards } = get();
    
    if (currentCardIndex < sessionCards.length - 1) {
      set({
        currentCardIndex: currentCardIndex + 1,
        showAnswer: false,
      });
    }
  },

  endSession: () => {
    const { sessionCards, reviewResults, sessionStartTime } = get();
    
    const summary: ReviewSessionSummary = {
      totalReviewed: reviewResults.length,
      correctCount: reviewResults.filter(r => r.rating >= 3).length,
      accuracy: get().accuracy,
      duration: sessionStartTime 
        ? Math.round((Date.now() - sessionStartTime.getTime()) / 1000)
        : 0,
      results: reviewResults,
      updatedCards: sessionCards.slice(0, reviewResults.length),
    };
    
    set({
      isSessionActive: false,
      sessionCards: [],
      currentCardIndex: 0,
      showAnswer: false,
      reviewResults: [],
      sessionStartTime: null,
    });
    
    return summary;
  },

  reset: () => {
    set({
      isSessionActive: false,
      sessionCards: [],
      currentCardIndex: 0,
      showAnswer: false,
      reviewResults: [],
      sessionStartTime: null,
    });
  },
}));
```

### hooks/useSpeechRecognition.ts

```typescript
import { useState, useEffect, useCallback, useRef } from 'react';

interface UseSpeechRecognitionOptions {
  lang?: string;
  continuous?: boolean;
  interimResults?: boolean;
}

interface UseSpeechRecognitionReturn {
  transcript: string;
  interimTranscript: string;
  isListening: boolean;
  isSupported: boolean;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

export function useSpeechRecognition(
  options: UseSpeechRecognitionOptions = {}
): UseSpeechRecognitionReturn {
  const {
    lang = 'fr-FR',
    continuous = false,
    interimResults = true,
  } = options;

  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const isSupported = typeof window !== 'undefined' && 
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  useEffect(() => {
    if (!isSupported) return;

    const SpeechRecognition = 
      window.SpeechRecognition || window.webkitSpeechRecognition;
    
    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.continuous = continuous;
    recognition.interimResults = interimResults;

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interim = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interim += result[0].transcript;
        }
      }

      if (finalTranscript) {
        setTranscript((prev) => prev + finalTranscript);
      }
      setInterimTranscript(interim);
    };

    recognition.onerror = (event) => {
      setError(event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.abort();
    };
  }, [lang, continuous, interimResults, isSupported]);

  const startListening = useCallback(() => {
    if (!recognitionRef.current || isListening) return;
    
    setError(null);
    setInterimTranscript('');
    
    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch (err) {
      setError('Failed to start speech recognition');
    }
  }, [isListening]);

  const stopListening = useCallback(() => {
    if (!recognitionRef.current || !isListening) return;
    
    recognitionRef.current.stop();
    setIsListening(false);
  }, [isListening]);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
  }, []);

  return {
    transcript,
    interimTranscript,
    isListening,
    isSupported,
    error,
    startListening,
    stopListening,
    resetTranscript,
  };
}
```

### hooks/useSpeechSynthesis.ts

```typescript
import { useState, useEffect, useCallback, useRef } from 'react';

interface UseSpeechSynthesisOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
}

interface UseSpeechSynthesisReturn {
  speak: (text: string) => void;
  cancel: () => void;
  isSpeaking: boolean;
  isSupported: boolean;
  voices: SpeechSynthesisVoice[];
  setVoice: (voice: SpeechSynthesisVoice) => void;
  setRate: (rate: number) => void;
}

export function useSpeechSynthesis(
  options: UseSpeechSynthesisOptions = {}
): UseSpeechSynthesisReturn {
  const {
    lang = 'fr-FR',
    rate: initialRate = 1,
    pitch = 1,
    volume = 1,
  } = options;

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [rate, setRate] = useState(initialRate);
  
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Load voices
  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      const frenchVoices = availableVoices.filter(
        (voice) => voice.lang.startsWith('fr')
      );
      setVoices(frenchVoices);
      
      // Select default French voice
      if (!selectedVoice && frenchVoices.length > 0) {
        // Prefer native French voice
        const nativeVoice = frenchVoices.find(v => v.lang === 'fr-FR');
        setSelectedVoice(nativeVoice || frenchVoices[0]);
      }
    };

    loadVoices();
    
    // Chrome loads voices asynchronously
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [isSupported, selectedVoice]);

  const speak = useCallback((text: string) => {
    if (!isSupported) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [isSupported, lang, rate, pitch, volume, selectedVoice]);

  const cancel = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [isSupported]);

  return {
    speak,
    cancel,
    isSpeaking,
    isSupported,
    voices,
    setVoice: setSelectedVoice,
    setRate,
  };
}
```

### lib/offline/db.ts

```typescript
import Dexie, { Table } from 'dexie';
import { SRSCard, VocabularyItem, LessonProgress, StudySession } from '@/types';

export class FrenchLearningDB extends Dexie {
  cards!: Table<SRSCard>;
  vocabulary!: Table<VocabularyItem>;
  lessonProgress!: Table<LessonProgress>;
  studySessions!: Table<StudySession>;
  pendingSync!: Table<PendingSyncItem>;

  constructor() {
    super('FrenchLearningDB');
    
    this.version(1).stores({
      cards: 'id, contentId, cardType, due, state, [state+due]',
      vocabulary: 'id, level, unit, lesson, frequencyRank',
      lessonProgress: 'lessonId, unitId, level, status',
      studySessions: 'id, type, startedAt',
      pendingSync: '++id, collection, documentId, operation, timestamp',
    });
  }
}

interface PendingSyncItem {
  id?: number;
  collection: string;
  documentId: string;
  operation: 'create' | 'update' | 'delete';
  data: any;
  timestamp: Date;
}

export const db = new FrenchLearningDB();

// Helper functions for offline operations
export async function getDueCardsOffline(): Promise<SRSCard[]> {
  const now = new Date();
  return db.cards
    .where('due')
    .belowOrEqual(now)
    .toArray();
}

export async function updateCardOffline(card: SRSCard): Promise<void> {
  await db.cards.put(card);
  await db.pendingSync.add({
    collection: 'cards',
    documentId: card.id,
    operation: 'update',
    data: card,
    timestamp: new Date(),
  });
}

export async function getPendingSyncItems(): Promise<PendingSyncItem[]> {
  return db.pendingSync.toArray();
}

export async function clearPendingSyncItem(id: number): Promise<void> {
  await db.pendingSync.delete(id);
}

export async function clearAllPendingSync(): Promise<void> {
  await db.pendingSync.clear();
}
```

---

## Component Specifications

### Flashcard Component

```typescript
// components/review/Flashcard.tsx

interface FlashcardProps {
  card: SRSCard;
  showAnswer: boolean;
  onReveal: () => void;
  onRate: (rating: Rating) => void;
}

/**
 * Flashcard component for SRS review
 * 
 * Features:
 * - Flip animation when revealing answer (use Framer Motion)
 * - Audio playback button for pronunciation
 * - Visual state indicators (new/learning/review/relearning)
 * - Hint reveal button (shows progressively)
 * - Context sentence display
 * 
 * States:
 * - Front: Shows question/prompt with "Tap to reveal" instruction
 * - Back: Shows answer with rating buttons
 * 
 * Styling:
 * - Card should be centered, max-width 400px
 * - Shadow and rounded corners
 * - Color-coded border based on card state:
 *   - New: Blue
 *   - Learning: Yellow
 *   - Review: Green
 *   - Relearning: Orange
 */
```

### Rating Buttons Component

```typescript
// components/review/RatingButtons.tsx

interface RatingButtonsProps {
  onRate: (rating: Rating) => void;
  disabled?: boolean;
  showNextDates?: boolean;
  card?: SRSCard;
}

/**
 * Rating buttons for SRS flashcard review
 * 
 * Buttons (left to right):
 * 1. Again (🔴) - "< 1m" - Forgot completely
 * 2. Hard (🟠) - "~X min" - Struggled to remember
 * 3. Good (🟢) - "~X days" - Remembered correctly
 * 4. Easy (🔵) - "~X days" - Instantly knew
 * 
 * Features:
 * - Show next review time below each button (calculated from FSRS)
 * - Keyboard shortcuts: 1, 2, 3, 4
 * - Touch-friendly large buttons
 * - Disable after selection with loading state
 */
```

### Exercise Container Component

```typescript
// components/exercises/ExerciseContainer.tsx

interface ExerciseContainerProps {
  exercise: Exercise;
  onAnswer: (answer: ExerciseAnswer) => void;
  onSkip: () => void;
  showHint?: boolean;
}

/**
 * Container that renders the appropriate exercise type
 * 
 * Responsibilities:
 * - Route to correct exercise component based on type
 * - Handle common exercise UI (progress, skip, hint)
 * - Track time spent on exercise
 * - Manage exercise state (active, answered, reviewing)
 * 
 * Common UI elements:
 * - Progress indicator (X of Y)
 * - Skip button
 * - Hint button (if hint available)
 * - Points indicator
 * 
 * After answer:
 * - Show correct/incorrect feedback
 * - Display explanation if wrong
 * - "Continue" button
 */
```

### Multiple Choice Component

```typescript
// components/exercises/vocabulary/MultipleChoice.tsx

interface MultipleChoiceProps {
  exercise: MultipleChoiceExercise;
  onAnswer: (selectedId: string) => void;
}

/**
 * Multiple choice exercise component
 * 
 * Layout:
 * - Prompt at top (text and/or audio)
 * - 4 option buttons in 2x2 grid (mobile) or vertical list (desktop)
 * - Each option has audio button if audioUrl provided
 * 
 * Behavior:
 * - Auto-play audio if autoplay enabled
 * - Highlight selected option
 * - After selection:
 *   - Correct: Green highlight + checkmark + celebration animation
 *   - Incorrect: Red highlight on selected + green on correct
 *   - Play correct answer audio
 * - Disable all options after selection
 * 
 * Accessibility:
 * - Keyboard navigation (arrow keys + enter)
 * - Screen reader announcements
 */
```

### Sentence Builder Component

```typescript
// components/exercises/grammar/SentenceBuilder.tsx

interface SentenceBuilderProps {
  exercise: SentenceBuilderExercise;
  onAnswer: (arrangedWords: string[]) => void;
}

/**
 * Drag-and-drop sentence building exercise
 * 
 * Layout:
 * - English prompt at top
 * - Drop zone (empty sentence area)
 * - Word bank (tiles to drag)
 * 
 * Behavior:
 * - Tap tile to move to sentence (simpler than drag)
 * - Tap word in sentence to return to bank
 * - Drag and drop for reordering
 * - Submit button appears when all words placed
 * - Check answer and show correct order if wrong
 * 
 * Visual feedback:
 * - Tiles animate when moving
 * - Correct position: Green
 * - Incorrect position: Red with correct position shown
 */
```

### Dictation Component

```typescript
// components/exercises/listening/Dictation.tsx

interface DictationProps {
  exercise: TypeAnswerExercise;
  onAnswer: (typed: string) => void;
}

/**
 * Dictation exercise - listen and type what you hear
 * 
 * Layout:
 * - Large audio player (play, pause, replay, slow speed)
 * - Text input area
 * - French keyboard for special characters
 * - Submit button
 * 
 * Features:
 * - Auto-play audio on mount
 * - Slow speed button (0.7x)
 * - Replay counter shown
 * - Character count hint (optional)
 * 
 * Validation:
 * - Normalize accents for comparison if acceptAccentVariations
 * - Allow minor typos if acceptTypos (Levenshtein distance)
 * - Show diff between user answer and correct answer
 */
```

### Shadowing Component

```typescript
// components/exercises/speaking/Shadowing.tsx

interface ShadowingProps {
  exercise: SpeakingExercise;
  onComplete: (userAudioBlob: Blob) => void;
}

/**
 * Shadowing exercise - listen and repeat
 * 
 * Flow:
 * 1. Play native audio (auto-play)
 * 2. Show "Your turn" prompt
 * 3. User records their attempt
 * 4. Show waveform comparison (native vs user)
 * 5. Allow replay of both
 * 6. Self-evaluation or speech recognition score
 * 
 * Layout:
 * - French text (toggleable visibility)
 * - Native audio waveform
 * - Record button
 * - User audio waveform (after recording)
 * - Play both / Compare buttons
 * 
 * Features:
 * - Visual recording indicator
 * - Max recording time (e.g., 30 seconds)
 * - Speech recognition for pronunciation feedback
 */
```

---

## Achievement Definitions

```typescript
// constants/achievements.ts

export const ACHIEVEMENTS: Achievement[] = [
  // Learning achievements
  {
    id: 'first-word',
    slug: 'first-word',
    title: 'First Word',
    description: 'Learn your first French word',
    icon: '🎯',
    category: 'learning',
    xpReward: 10,
    rarity: 'common',
    criteria: { type: 'words_learned', target: 1, comparison: 'gte' },
    hidden: false,
    orderIndex: 1,
  },
  {
    id: 'centurion',
    slug: 'centurion',
    title: 'Centurion',
    description: 'Learn 100 words',
    icon: '💯',
    category: 'learning',
    xpReward: 50,
    rarity: 'uncommon',
    criteria: { type: 'words_learned', target: 100, comparison: 'gte' },
    hidden: false,
    orderIndex: 2,
  },
  {
    id: 'half-thousand',
    slug: 'half-thousand',
    title: 'Half Thousand',
    description: 'Learn 500 words',
    icon: '📚',
    category: 'learning',
    xpReward: 150,
    rarity: 'rare',
    criteria: { type: 'words_learned', target: 500, comparison: 'gte' },
    hidden: false,
    orderIndex: 3,
  },
  {
    id: 'vocabulary-viking',
    slug: 'vocabulary-viking',
    title: 'Vocabulary Viking',
    description: 'Learn 1,000 words',
    icon: '⚔️',
    category: 'learning',
    xpReward: 300,
    rarity: 'epic',
    criteria: { type: 'words_learned', target: 1000, comparison: 'gte' },
    hidden: false,
    orderIndex: 4,
  },
  
  // Progress achievements
  {
    id: 'a1-complete',
    slug: 'a1-complete',
    title: 'A1 Graduate',
    description: 'Complete the A1 course',
    icon: '🎓',
    category: 'progress',
    xpReward: 500,
    rarity: 'rare',
    criteria: { type: 'level_completed', target: 1, comparison: 'eq' },
    hidden: false,
    orderIndex: 10,
  },
  {
    id: 'a2-complete',
    slug: 'a2-complete',
    title: 'A2 Graduate',
    description: 'Complete the A2 course',
    icon: '🎓',
    category: 'progress',
    xpReward: 750,
    rarity: 'epic',
    criteria: { type: 'level_completed', target: 2, comparison: 'eq' },
    hidden: false,
    orderIndex: 11,
  },
  
  // Consistency achievements
  {
    id: 'week-warrior',
    slug: 'week-warrior',
    title: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    category: 'consistency',
    xpReward: 50,
    rarity: 'uncommon',
    criteria: { type: 'streak', target: 7, comparison: 'gte' },
    hidden: false,
    orderIndex: 20,
  },
  {
    id: 'monthly-master',
    slug: 'monthly-master',
    title: 'Monthly Master',
    description: 'Maintain a 30-day streak',
    icon: '💪',
    category: 'consistency',
    xpReward: 200,
    rarity: 'rare',
    criteria: { type: 'streak', target: 30, comparison: 'gte' },
    hidden: false,
    orderIndex: 21,
  },
  {
    id: 'century-club',
    slug: 'century-club',
    title: 'Century Club',
    description: 'Maintain a 100-day streak',
    icon: '👑',
    category: 'consistency',
    xpReward: 500,
    rarity: 'epic',
    criteria: { type: 'streak', target: 100, comparison: 'gte' },
    hidden: false,
    orderIndex: 22,
  },
  {
    id: 'year-of-french',
    slug: 'year-of-french',
    title: 'Year of French',
    description: 'Maintain a 365-day streak',
    icon: '🏆',
    category: 'consistency',
    xpReward: 2000,
    rarity: 'legendary',
    criteria: { type: 'streak', target: 365, comparison: 'gte' },
    hidden: false,
    orderIndex: 23,
  },
  
  // Skill achievements
  {
    id: 'listening-apprentice',
    slug: 'listening-apprentice',
    title: 'Listening Apprentice',
    description: 'Complete 10 listening exercises',
    icon: '👂',
    category: 'skill',
    xpReward: 25,
    rarity: 'common',
    criteria: { type: 'listening_exercises', target: 10, comparison: 'gte' },
    hidden: false,
    orderIndex: 30,
  },
  {
    id: 'speaking-starter',
    slug: 'speaking-starter',
    title: 'Speaking Starter',
    description: 'Record 10 speaking exercises',
    icon: '🗣️',
    category: 'skill',
    xpReward: 25,
    rarity: 'common',
    criteria: { type: 'speaking_exercises', target: 10, comparison: 'gte' },
    hidden: false,
    orderIndex: 31,
  },
  
  // Challenge achievements
  {
    id: 'perfect-lesson',
    slug: 'perfect-lesson',
    title: 'Perfectionist',
    description: 'Complete a lesson with 100% accuracy',
    icon: '✨',
    category: 'challenge',
    xpReward: 30,
    rarity: 'uncommon',
    criteria: { type: 'perfect_lesson', target: 1, comparison: 'gte' },
    hidden: false,
    orderIndex: 40,
  },
  {
    id: 'speed-demon',
    slug: 'speed-demon',
    title: 'Speed Demon',
    description: 'Complete a lesson in under 5 minutes',
    icon: '⚡',
    category: 'challenge',
    xpReward: 30,
    rarity: 'uncommon',
    criteria: { type: 'fast_lesson', target: 300, comparison: 'lte' },
    hidden: false,
    orderIndex: 41,
  },
  {
    id: 'marathon',
    slug: 'marathon',
    title: 'Marathon',
    description: 'Study for 60+ minutes in one day',
    icon: '🏃',
    category: 'challenge',
    xpReward: 50,
    rarity: 'rare',
    criteria: { type: 'daily_minutes', target: 60, comparison: 'gte' },
    hidden: false,
    orderIndex: 42,
  },
];
```

---

## Sample Lesson Data Structure

```json
// data/curriculum/a1/unit1.json
{
  "id": "a1-unit1",
  "level": "A1",
  "unitNumber": 1,
  "title": "Hello, French!",
  "titleFrench": "Bonjour, le français !",
  "description": "Start your French journey with essential greetings, introductions, and basic phrases.",
  "theme": "greetings",
  "imageUrl": "/images/units/greetings.jpg",
  "lessonIds": [
    "a1-u1-l1",
    "a1-u1-l2",
    "a1-u1-l3",
    "a1-u1-l4",
    "a1-u1-l5",
    "a1-u1-l6",
    "a1-u1-l7",
    "a1-u1-l8"
  ],
  "totalLessons": 8,
  "learningObjectives": [
    "Greet people in French",
    "Introduce yourself",
    "Use basic pleasantries",
    "Count from 0 to 20",
    "Use subject pronouns",
    "Conjugate être (to be)"
  ],
  "vocabularyCount": 45,
  "grammarTopics": ["subject-pronouns", "etre-present"]
}
```

```json
// data/curriculum/a1/lessons/a1-u1-l1.json
{
  "id": "a1-u1-l1",
  "slug": "greetings",
  "level": "A1",
  "unitId": "a1-unit1",
  "unitNumber": 1,
  "lessonNumber": 1,
  "title": "Greetings",
  "titleFrench": "Les salutations",
  "description": "Learn to say hello and goodbye in French.",
  "objectives": [
    "Say hello at different times of day",
    "Say goodbye in various ways",
    "Understand when to use formal vs informal"
  ],
  "estimatedMinutes": 10,
  "xpReward": 20,
  "vocabularyIds": [
    "bonjour",
    "salut",
    "bonsoir",
    "au-revoir",
    "a-bientot",
    "bonne-nuit"
  ],
  "grammarTopicId": null,
  "exercises": [
    {
      "id": "ex1",
      "type": "word_introduction",
      "instruction": "Learn this word",
      "points": 2,
      "vocabularyId": "bonjour"
    },
    {
      "id": "ex2",
      "type": "multiple_choice_fr_en",
      "instruction": "What does this mean?",
      "points": 3,
      "prompt": "Bonjour",
      "audioUrl": "/audio/vocabulary/bonjour.mp3",
      "options": [
        { "id": "a", "text": "Hello / Good day" },
        { "id": "b", "text": "Goodbye" },
        { "id": "c", "text": "Good night" },
        { "id": "d", "text": "See you soon" }
      ],
      "correctOptionId": "a"
    },
    {
      "id": "ex3",
      "type": "audio_recognition",
      "instruction": "Listen and select the meaning",
      "points": 3,
      "audioUrl": "/audio/vocabulary/salut.mp3",
      "options": [
        { "id": "a", "text": "Hi (informal)" },
        { "id": "b", "text": "Hello (formal)" },
        { "id": "c", "text": "Goodbye" },
        { "id": "d", "text": "Good evening" }
      ],
      "correctOptionId": "a"
    },
    {
      "id": "ex4",
      "type": "type_answer_en_fr",
      "instruction": "Type the French word",
      "points": 4,
      "prompt": "Hello / Good day",
      "correctAnswers": ["bonjour", "Bonjour"],
      "acceptTypos": true,
      "acceptAccentVariations": true
    },
    {
      "id": "ex5",
      "type": "multiple_choice_en_fr",
      "instruction": "Select the French translation",
      "points": 3,
      "prompt": "Goodbye",
      "options": [
        { "id": "a", "text": "Bonjour", "audioUrl": "/audio/vocabulary/bonjour.mp3" },
        { "id": "b", "text": "Au revoir", "audioUrl": "/audio/vocabulary/au-revoir.mp3" },
        { "id": "c", "text": "Salut", "audioUrl": "/audio/vocabulary/salut.mp3" },
        { "id": "d", "text": "Bonsoir", "audioUrl": "/audio/vocabulary/bonsoir.mp3" }
      ],
      "correctOptionId": "b"
    },
    {
      "id": "ex6",
      "type": "listen_select",
      "instruction": "Listen and select what you hear",
      "points": 3,
      "audioUrl": "/audio/vocabulary/bonsoir.mp3",
      "options": [
        { "id": "a", "text": "Bonjour" },
        { "id": "b", "text": "Bonsoir" },
        { "id": "c", "text": "Bonne nuit" },
        { "id": "d", "text": "Au revoir" }
      ],
      "correctOptionId": "b"
    },
    {
      "id": "ex7",
      "type": "picture_match",
      "instruction": "Match the greeting to the image",
      "points": 3,
      "prompt": "Bonsoir",
      "audioUrl": "/audio/vocabulary/bonsoir.mp3",
      "images": [
        { "id": "a", "url": "/images/exercises/morning.jpg" },
        { "id": "b", "url": "/images/exercises/evening.jpg" },
        { "id": "c", "url": "/images/exercises/night.jpg" },
        { "id": "d", "url": "/images/exercises/goodbye.jpg" }
      ],
      "correctImageId": "b"
    },
    {
      "id": "ex8",
      "type": "shadowing",
      "instruction": "Listen and repeat",
      "points": 5,
      "audioUrl": "/audio/sentences/bonjour-comment-allez-vous.mp3",
      "textToRead": "Bonjour, comment allez-vous ?",
      "expectedResponse": "Bonjour, comment allez-vous ?"
    }
  ],
  "prerequisiteLessons": [],
  "culturalNote": {
    "title": "Formal vs Informal",
    "content": "In French, 'Bonjour' is the standard greeting for any time of day and is appropriate in both formal and informal situations. 'Salut' is more casual, like 'Hi' in English, and should only be used with friends, family, or people your own age. After about 6 PM, you can switch to 'Bonsoir' (Good evening)."
  }
}
```

---

## Environment Variables

```bash
# .env.local

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# Firebase Admin (Server-side)
FIREBASE_ADMIN_PROJECT_ID=your-project-id
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Optional: Premium TTS API
ELEVENLABS_API_KEY=your-elevenlabs-key

# Optional: Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

---

## PWA Configuration

```javascript
// next.config.js

const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/firebasestorage\.googleapis\.com/,
      handler: 'CacheFirst',
      options: {
        cacheName: 'firebase-storage',
        expiration: {
          maxEntries: 500,
          maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
        },
      },
    },
    {
      urlPattern: /\/audio\/.*/,
      handler: 'CacheFirst',
      options: {
        cacheName: 'audio-cache',
        expiration: {
          maxEntries: 200,
          maxAgeSeconds: 60 * 60 * 24 * 30,
        },
      },
    },
    {
      urlPattern: /\/images\/.*/,
      handler: 'CacheFirst',
      options: {
        cacheName: 'image-cache',
        expiration: {
          maxEntries: 200,
          maxAgeSeconds: 60 * 60 * 24 * 30,
        },
      },
    },
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['firebasestorage.googleapis.com'],
  },
};

module.exports = withPWA(nextConfig);
```

```json
// public/manifest.json

{
  "name": "French Learning App",
  "short_name": "LearnFrench",
  "description": "Learn French from A1 to B2 with spaced repetition",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3b82f6",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

---

## Development Phases

### Phase 1: Foundation (Week 1-2)
- [ ] Project setup (Next.js, TypeScript, Tailwind, shadcn/ui)
- [ ] Firebase configuration (Auth, Firestore, Storage)
- [ ] Authentication flow (signup, login, logout)
- [ ] Basic layout components (header, sidebar, bottom nav)
- [ ] User profile and settings

### Phase 2: Core Learning (Week 3-4)
- [ ] Vocabulary data structure and seeding
- [ ] Basic exercise components (multiple choice, typing)
- [ ] Lesson flow and progress tracking
- [ ] Unit/lesson navigation

### Phase 3: SRS System (Week 5-6)
- [ ] FSRS implementation with ts-fsrs
- [ ] Card generation from vocabulary/grammar
- [ ] Review session flow
- [ ] Flashcard component with ratings
- [ ] Due card scheduling

### Phase 4: Audio/Speech (Week 7-8)
- [ ] Audio playback integration (Howler.js)
- [ ] Text-to-speech for French
- [ ] Speech recognition for speaking exercises
- [ ] Recording and playback for shadowing

### Phase 5: Advanced Exercises (Week 9-10)
- [ ] Sentence builder (drag and drop)
- [ ] Dictation exercises
- [ ] Reading passages with glossary
- [ ] Speaking exercises with feedback

### Phase 6: Gamification (Week 11-12)
- [ ] XP system implementation
- [ ] Streak tracking and display
- [ ] Achievement system
- [ ] Progress statistics and charts

### Phase 7: Polish & PWA (Week 13-14)
- [ ] Offline support with IndexedDB
- [ ] PWA configuration
- [ ] Performance optimization
- [ ] Error handling and loading states
- [ ] Final testing and bug fixes

---

## Key Implementation Notes

1. **Audio First**: French pronunciation is critical. Ensure every vocabulary item has high-quality audio. Consider using ElevenLabs for natural-sounding TTS if budget allows.

2. **Offline Support**: Language learners often practice on commutes without reliable internet. Prioritize offline functionality for reviews and previously-loaded lessons.

3. **Forgiving Input**: For typing exercises, implement fuzzy matching that accepts minor typos (Levenshtein distance ≤ 2) and accent variations for beginners.

4. **French Keyboard**: Always show a special character keyboard (é, è, ê, ë, à, â, ù, û, ô, î, ï, ç, œ, æ) for typing exercises.

5. **Streak Protection**: Implement "streak freeze" system to prevent frustration from broken streaks. Lost streaks are a major cause of app abandonment.

6. **Session Length**: Keep sessions short (5-15 minutes). Use "one more?" prompts rather than overwhelming the user.

7. **Celebrate Progress**: Show frequent micro-celebrations (correct answers, completed lessons) with subtle animations.

8. **SRS Optimization**: Target 90% retention with FSRS. If accuracy drops below 70%, automatically reduce new cards and increase review of foundations.

---

This prompt provides a complete specification for building a production-ready French learning application. Use it as a reference guide throughout development, implementing features phase by phase.
