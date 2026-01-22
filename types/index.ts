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
