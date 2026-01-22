import { 
  createEmptyCard, 
  fsrs, 
  generatorParameters, 
  Rating,
  Card,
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
