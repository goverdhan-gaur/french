import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  serverTimestamp, 
  Timestamp 
} from 'firebase/firestore';
import { db } from './config';
import { User, CEFRLevel, UserSettings, UserStats } from '@/types';

// Default initial settings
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

// Default initial stats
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

export async function getUserProfile(uid: string): Promise<User | null> {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    
    if (userDoc.exists()) {
      const data = userDoc.data();
      // Convert timestamps to Dates for the app
      return {
        ...data,
        createdAt: data.createdAt?.toDate(),
        updatedAt: data.updatedAt?.toDate(),
        stats: {
            ...data.stats,
            lastStudyDate: data.stats.lastStudyDate?.toDate() || null
        }
      } as User;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
}

export async function createUserProfile(
  uid: string, 
  email: string, 
  displayName: string,
  photoURL?: string
): Promise<User> {
  const now = new Date();
  
  const newUser: User = {
    uid,
    email,
    displayName,
    photoURL,
    currentLevel: 'A1',
    nativeLanguage: 'en', // Default to English
    learningGoal: 'casual', // Default goal
    settings: initialSettings,
    stats: initialStats,
    onboardingCompleted: false,
    createdAt: now,
    updatedAt: now,
  };

  try {
    // We store Timestamps in Firestore but use Dates in the app
    const firestoreUser = {
      ...newUser,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      stats: {
        ...newUser.stats,
        lastStudyDate: null
      }
    };
    
    await setDoc(doc(db, 'users', uid), firestoreUser);
    return newUser;
  } catch (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }
}

export async function updateUserProfile(uid: string, data: Partial<User>): Promise<void> {
  try {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
}
