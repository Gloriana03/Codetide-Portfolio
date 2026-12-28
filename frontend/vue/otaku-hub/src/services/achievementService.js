import { db } from '../firebase/firebaseConfig';
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  arrayUnion,
  increment,
  serverTimestamp
} from 'firebase/firestore';

class AchievementService {
  constructor() {
    this.achievements = {
      FIRST_REVIEW: {
        id: 'FIRST_REVIEW',
        name: 'First Steps',
        description: 'Write your first anime review',
        icon: '📝',
        points: 10
      },
      REVIEW_MASTER: {
        id: 'REVIEW_MASTER',
        name: 'Review Master',
        description: 'Write 10 detailed reviews',
        icon: '🎭',
        points: 50
      },
      GENRE_EXPLORER: {
        id: 'GENRE_EXPLORER',
        name: 'Genre Explorer',
        description: 'Watch anime from 5 different genres',
        icon: '🌟',
        points: 30
      },
      SOCIAL_BUTTERFLY: {
        id: 'SOCIAL_BUTTERFLY',
        name: 'Social Butterfly',
        description: 'Follow 10 other users',
        icon: '🦋',
        points: 20
      },
      RECOMMENDATION_GURU: {
        id: 'RECOMMENDATION_GURU',
        name: 'Recommendation Guru',
        description: 'Get 5 likes on your recommendations',
        icon: '🎯',
        points: 40
      }
    };
  }

  async initializeUserAchievements(userId) {
    try {
      const ref = doc(db, 'userAchievements', userId);
      const snapshot = await getDoc(ref);

      if (!snapshot.exists()) {
        await setDoc(ref, {
          userId,
          achievements: [],
          points: 0,
          level: 1,
          progress: {
            reviews: 0,
            genresWatched: [],
            followers: 0,
            recommendationLikes: 0
          },
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        console.log('🎉 User achievements initialised for:', userId);
      }
    } catch (error) {
      console.error('❌ Error initializing user achievements:', error);
      throw error;
    }
  }

  async checkAndAwardAchievements(userId, action, data = {}) {
    try {
      console.log(`🏅 Action triggered: ${action} for user ${userId}`);

      const ref = doc(db, 'userAchievements', userId);
      const snapshot = await getDoc(ref);

      if (!snapshot.exists()) {
        await this.initializeUserAchievements(userId);
        return;
      }

      const userData = snapshot.data();
      const progress = userData.progress || {
        reviews: 0,
        genresWatched: [],
        followers: 0,
        recommendationLikes: 0
      };

      const newAchievements = [];

      switch (action) {
        case 'REVIEW_ADDED':
          console.log('📝 Current review count:', progress.reviews);

          if (progress.reviews === 0) {
            newAchievements.push(this.achievements.FIRST_REVIEW);
          }
          if (progress.reviews === 9) {
            newAchievements.push(this.achievements.REVIEW_MASTER);
          }

          await updateDoc(ref, {
            'progress.reviews': increment(1),
            updatedAt: serverTimestamp()
          });
          break;

        case 'ANIME_WATCHED':
          const genre = data.genre;
          const genres = progress.genresWatched || [];

          console.log('🎬 Watching genre:', genre);

          if (!genres.includes(genre)) {
            const updatedGenres = [...genres, genre];

            if (updatedGenres.length === 5) {
              newAchievements.push(this.achievements.GENRE_EXPLORER);
            }

            await updateDoc(ref, {
              'progress.genresWatched': updatedGenres,
              updatedAt: serverTimestamp()
            });
          }
          break;

        case 'FOLLOWER_ADDED':
          console.log('👥 Current followers:', progress.followers);

          if (progress.followers === 9) {
            newAchievements.push(this.achievements.SOCIAL_BUTTERFLY);
          }

          await updateDoc(ref, {
            'progress.followers': increment(1),
            updatedAt: serverTimestamp()
          });
          break;

        case 'RECOMMENDATION_LIKED':
          console.log('👍 Current likes:', progress.recommendationLikes);

          if (progress.recommendationLikes === 4) {
            newAchievements.push(this.achievements.RECOMMENDATION_GURU);
          }

          await updateDoc(ref, {
            'progress.recommendationLikes': increment(1),
            updatedAt: serverTimestamp()
          });
          break;
      }

      if (newAchievements.length > 0) {
        const totalPoints = newAchievements.reduce((sum, a) => sum + a.points, 0);
        console.log('🏆 Awarding achievements:', newAchievements.map(a => a.id));
        await this.awardAchievements(userId, newAchievements, totalPoints);
      }

      return newAchievements;
    } catch (error) {
      console.error('❌ Error checking achievements:', error);
      throw error;
    }
  }

  async awardAchievements(userId, achievements, points) {
    try {
      const ref = doc(db, 'userAchievements', userId);

      await updateDoc(ref, {
        achievements: arrayUnion(...achievements.map(a => a.id)),
        points: increment(points),
        updatedAt: serverTimestamp()
      });

      await this.checkAndUpdateLevel(userId);

      const activityRef = doc(db, 'userActivity', Date.now().toString());
      await setDoc(activityRef, {
        userId,
        type: 'ACHIEVEMENT_EARNED',
        achievements: achievements.map(a => ({
          id: a.id,
          name: a.name,
          icon: a.icon
        })),
        timestamp: serverTimestamp()
      });
    } catch (error) {
      console.error('❌ Error awarding achievements:', error);
      throw error;
    }
  }

  async checkAndUpdateLevel(userId) {
    try {
      const ref = doc(db, 'userAchievements', userId);
      const snapshot = await getDoc(ref);
      const data = snapshot.data();

      const newLevel = Math.floor(data.points / 100) + 1;

      if (newLevel > data.level) {
        console.log('⬆️ User levelled up to:', newLevel);

        await updateDoc(ref, {
          level: newLevel,
          updatedAt: serverTimestamp()
        });

        const activityRef = doc(db, 'userActivity', Date.now().toString());
        await setDoc(activityRef, {
          userId,
          type: 'LEVEL_UP',
          newLevel,
          timestamp: serverTimestamp()
        });
      }
    } catch (error) {
      console.error('❌ Error updating level:', error);
      throw error;
    }
  }

  async getUserAchievements(userId) {
    try {
      const ref = doc(db, 'userAchievements', userId);
      const snapshot = await getDoc(ref);

      if (!snapshot.exists()) {
        await this.initializeUserAchievements(userId);
        return {
          achievements: [],
          points: 0,
          level: 1,
          progress: {
            reviews: 0,
            genresWatched: [],
            followers: 0,
            recommendationLikes: 0
          }
        };
      }

      return snapshot.data();
    } catch (error) {
      console.error('❌ Error getting user achievements:', error);
      throw error;
    }
  }
}

export const achievementService = new AchievementService();
