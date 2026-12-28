import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  getDocs,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
  orderBy,
  limit
} from 'firebase/firestore';
import { auth, db, googleProvider, twitterProvider } from './firebaseConfig';

export const firebaseService = {
  // Authentication methods
  _authStateUnsubscribe: null,

  async getRedirectResult() {
    try {
      return await getRedirectResult(auth);
    } catch (error) {
      console.error('Get redirect result error:', error);
      throw new Error(`Failed to get redirect result: ${error.message}`);
    }
  },

  async signInWithProvider(provider) {
    try {
      // Try popup first
      try {
        const result = await signInWithPopup(auth, provider);
        await this.createOrUpdateUserProfile(result.user);
        return result.user;
      } catch (popupError) {
        console.warn('Popup failed, falling back to redirect:', popupError);
        // Fallback to redirect
        await signInWithRedirect(auth, provider);
        const result = await this.getRedirectResult();
        if (result?.user) {
          await this.createOrUpdateUserProfile(result.user);
          return result.user;
        }
        throw new Error('No user data after redirect');
      }
    } catch (error) {
      console.error(`${provider.providerId} sign-in error:`, error);
      throw new Error(`Failed to sign in with ${provider.providerId}: ${error.message}`);
    }
  },

  async signInWithGoogle() {
    return this.signInWithProvider(googleProvider);
  },

  async signInWithTwitter() {
    return this.signInWithProvider(twitterProvider);
  },

  async signOut() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign out error:', error);
      throw new Error(`Failed to sign out: ${error.message}`);
    }
  },

  onAuthStateChange(callback) {
    // Clean up any existing listener
    if (this._authStateUnsubscribe) {
      this._authStateUnsubscribe();
    }
    // Set up new listener
    this._authStateUnsubscribe = onAuthStateChanged(auth, callback);
    return this._authStateUnsubscribe;
  },

  removeAuthStateListener() {
    if (this._authStateUnsubscribe) {
      this._authStateUnsubscribe();
      this._authStateUnsubscribe = null;
    }
  },

  // User Profile methods
  async createOrUpdateUserProfile(user) {
    try {
      const userRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userRef);
      
      const userData = {
        username: user.displayName,
        email: user.email,
        profilePicture: user.photoURL,
        uid: user.uid,
        preferences: {
          genres: [],
          themes: []
        },
        watchlist: [],
        updatedAt: serverTimestamp()
      };

      if (!userDoc.exists()) {
        // New user - set creation date
        await setDoc(userRef, {
          ...userData,
          createdAt: serverTimestamp()
        });
        console.log('✅ New user profile created with creation date');
      } else {
        // Existing user - only update last login and updatedAt
        const { createdAt, ...updateData } = userData;
        await updateDoc(userRef, updateData);
        console.log('✅ Existing user profile updated');
      }
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw new Error(`Failed to update user profile: ${error.message}`);
    }
  },

  async getUserProfile(userId) {
    try {
      const docRef = doc(db, 'users', userId);
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? docSnap.data() : null;
    } catch (error) {
      console.error('Get profile error:', error);
      throw new Error(`Failed to get user profile: ${error.message}`);
    }
  },

  async updateUserProfile(userId, updates) {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Update profile error:', error);
      throw new Error(`Failed to update user profile: ${error.message}`);
    }
  },

  // Watchlist methods
  async addToWatchlist(userId, animeId) {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        watchlist: arrayUnion(animeId)
      });

      // Add activity
      await this.addUserActivity(userId, {
        type: 'ADD_TO_LIST',
        animeId: animeId
      });
    } catch (error) {
      console.error('Add to watchlist error:', error);
      throw new Error(`Failed to add to watchlist: ${error.message}`);
    }
  },

  async removeFromWatchlist(userId, animeId) {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        watchlist: arrayRemove(animeId)
      });

      // Add activity
      await this.addUserActivity(userId, {
        type: 'REMOVE_FROM_LIST',
        animeId: animeId
      });
    } catch (error) {
      console.error('Remove from watchlist error:', error);
      throw new Error(`Failed to remove from watchlist: ${error.message}`);
    }
  },

  // User Preferences methods
  async updateUserPreferences(userId, preferences) {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        preferences: preferences,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Update preferences error:', error);
      throw new Error(`Failed to update preferences: ${error.message}`);
    }
  },

  // Reviews and Ratings methods
  async addReview(userId, animeId, reviewData) {
    try {
      const reviewRef = doc(db, 'reviews', `${userId}_${animeId}`);
      await setDoc(reviewRef, {
        userId,
        animeId,
        ...reviewData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      // Add activity
      await this.addUserActivity(userId, {
        type: 'REVIEW',
        animeId: animeId,
        rating: reviewData.rating
      });
    } catch (error) {
      console.error('Add review error:', error);
      throw new Error(`Failed to add review: ${error.message}`);
    }
  },

  async updateReview(userId, animeId, updates) {
    try {
      const reviewRef = doc(db, 'reviews', `${userId}_${animeId}`);
      await updateDoc(reviewRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });

      // Add activity
      await this.addUserActivity(userId, {
        type: 'UPDATE_REVIEW',
        animeId: animeId,
        rating: updates.rating
      });
    } catch (error) {
      console.error('Update review error:', error);
      throw new Error(`Failed to update review: ${error.message}`);
    }
  },

  async deleteReview(userId, animeId) {
    try {
      const reviewRef = doc(db, 'reviews', `${userId}_${animeId}`);
      const reviewDoc = await getDoc(reviewRef);
      const reviewData = reviewDoc.data();

      await deleteDoc(reviewRef);

      // Add activity
      await this.addUserActivity(userId, {
        type: 'DELETE_REVIEW',
        animeId: animeId
      });
    } catch (error) {
      console.error('Delete review error:', error);
      throw new Error(`Failed to delete review: ${error.message}`);
    }
  },

  async getAnimeReviews(animeId) {
    try {
      const reviewsQuery = query(
        collection(db, 'reviews'),
        where('animeId', '==', animeId)
      );
      const querySnapshot = await getDocs(reviewsQuery);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Get anime reviews error:', error);
      throw new Error(`Failed to get anime reviews: ${error.message}`);
    }
  },

  // User Statistics and Insights
  async getUserStats(userId) {
    try {
      const userStatsRef = doc(db, 'userStats', userId);
      const docSnap = await getDoc(userStatsRef);
      
      if (!docSnap.exists()) {
        // Initialize user stats if the document does not exist
        await this.initializeUserStats(userId);
        return await getDoc(userStatsRef).then(doc => doc.data()); // Fetch again after initialization
      }
      
      return docSnap.data();
    } catch (error) {
      console.error('Error fetching user stats:', error);
      throw new Error(`Failed to fetch user stats: ${error.message}`);
    }
  },

  // User Activity methods
  async getUserActivity(userId) {
    try {
      const activityQuery = query(
        collection(db, 'userActivity'),
        where('userId', '==', userId),
        orderBy('timestamp', 'desc'),
        limit(10)
      );

      const querySnapshot = await getDocs(activityQuery);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Get user activity error:', error);
      throw new Error(`Failed to get user activity: ${error.message}`);
    }
  },

  async addUserActivity(userId, activityData) {
    try {
      const activityRef = doc(collection(db, 'userActivity'));
      await setDoc(activityRef, {
        userId,
        ...activityData,
        timestamp: serverTimestamp()
      });
    } catch (error) {
      console.error('Add user activity error:', error);
      throw new Error(`Failed to add user activity: ${error.message}`);
    }
  },

  async updateUserActivity(activityId, updates) {
    try {
      const activityRef = doc(db, 'userActivity', activityId);
      await updateDoc(activityRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Update user activity error:', error);
      throw new Error(`Failed to update user activity: ${error.message}`);
    }
  },

  async deleteUserActivity(activityId) {
    try {
      await deleteDoc(doc(db, 'userActivity', activityId));
    } catch (error) {
      console.error('Delete user activity error:', error);
      throw new Error(`Failed to delete user activity: ${error.message}`);
    }
  },

  // Private helper methods
  _calculateGenrePreferences(reviews) {
    const genreCounts = {};
    reviews.forEach(review => {
      // Get anime data to access genres
      const animeGenres = review.anime?.genres || [];
      animeGenres.forEach(genre => {
        genreCounts[genre] = (genreCounts[genre] || 0) + 1;
      });
    });
    return Object.entries(genreCounts)
      .sort(([, a], [, b]) => b - a)
      .reduce((acc, [genre, count]) => ({
        ...acc,
        [genre]: count
      }), {});
  },

  async initializeUserStats(userId) {
    try {
      const userStatsRef = doc(db, 'userStats', userId);
      const userStatsDoc = await getDoc(userStatsRef);

      if (!userStatsDoc.exists()) {
        await setDoc(userStatsRef, {
          followers: 0,
          following: 0,
          updatedAt: serverTimestamp(),
        });
        console.log('✅ User stats initialized for user:', userId);
      }
    } catch (error) {
      console.error('Error initializing user stats:', error);
      throw new Error(`Failed to initialize user stats: ${error.message}`);
    }
  },

  async getRecommendations(userId) {
    const recommendations = await getRecommendations(userId); // Implement this function based on user data
    return recommendations;
  },

  async fetchAnimeData(animeId) {
    const animeData = await fetchAnimeData(animeId); // Ensure this function fetches all required fields
    return animeData;
  },

  async navigateToDetail(animeId) {
    try {
      this.$router.push({ name: 'AnimeDetail', params: { id: animeId } });
    } catch (error) {
      console.error('Navigation error:', error);
    }
  }
}; 