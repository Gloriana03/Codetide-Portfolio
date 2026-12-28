// Placeholder for future social features such as follows, messaging, and user activity.
// Not included in the final build due to time prioritisation. Retained for planned expansion.

import { db } from '../firebase/firebaseConfig';
import { 
  doc, 
  collection,
  query,
  where,
  orderBy,
  limit,
  setDoc, 
  getDoc, 
  getDocs,
  updateDoc,
  deleteDoc,
  arrayUnion,
  arrayRemove,
  serverTimestamp 
} from 'firebase/firestore';
import { achievementService } from './achievementService';

class SocialService {
  async followUser(followerId, followedId) {
    try {
      // Add to followers collection
      const followRef = doc(db, 'followers', `${followerId}_${followedId}`);
      await setDoc(followRef, {
        followerId,
        followedId,
        timestamp: serverTimestamp()
      });

      // Update user stats
      const followerStatsRef = doc(db, 'userStats', followerId);
      const followedStatsRef = doc(db, 'userStats', followedId);

      await updateDoc(followerStatsRef, {
        following: arrayUnion(followedId),
        updatedAt: serverTimestamp()
      });

      await updateDoc(followedStatsRef, {
        followers: arrayUnion(followerId),
        updatedAt: serverTimestamp()
      });

      // Create activity
      const activityRef = doc(db, 'userActivity', Date.now().toString());
      await setDoc(activityRef, {
        userId: followerId,
        type: 'FOLLOW',
        targetUserId: followedId,
        timestamp: serverTimestamp()
      });

      // Check for achievements
      await achievementService.checkAndAwardAchievements(followedId, 'FOLLOWER_ADDED');

    } catch (error) {
      console.error('Error following user:', error);
      throw error;
    }
  }

  async unfollowUser(followerId, followedId) {
    try {
      // Remove from followers collection
      const followRef = doc(db, 'followers', `${followerId}_${followedId}`);
      await deleteDoc(followRef);

      // Update user stats
      const followerStatsRef = doc(db, 'userStats', followerId);
      const followedStatsRef = doc(db, 'userStats', followedId);

      await updateDoc(followerStatsRef, {
        following: arrayRemove(followedId),
        updatedAt: serverTimestamp()
      });

      await updateDoc(followedStatsRef, {
        followers: arrayRemove(followerId),
        updatedAt: serverTimestamp()
      });

    } catch (error) {
      console.error('Error unfollowing user:', error);
      throw error;
    }
  }

  async shareRecommendation(userId, animeId, message) {
    try {
      const recommendationRef = doc(db, 'recommendations', Date.now().toString());
      await setDoc(recommendationRef, {
        userId,
        animeId,
        message,
        likes: [],
        shares: 0,
        timestamp: serverTimestamp()
      });

      // Create activity
      const activityRef = doc(db, 'userActivity', Date.now().toString());
      await setDoc(activityRef, {
        userId,
        type: 'SHARE_RECOMMENDATION',
        animeId,
        timestamp: serverTimestamp()
      });

    } catch (error) {
      console.error('Error sharing recommendation:', error);
      throw error;
    }
  }

  async likeRecommendation(userId, recommendationId) {
    try {
      const recommendationRef = doc(db, 'recommendations', recommendationId);
      const recommendationDoc = await getDoc(recommendationRef);
      
      if (!recommendationDoc.exists()) {
        throw new Error('Recommendation not found');
      }

      const recommendation = recommendationDoc.data();

      await updateDoc(recommendationRef, {
        likes: arrayUnion(userId),
        updatedAt: serverTimestamp()
      });

      // Create activity
      const activityRef = doc(db, 'userActivity', Date.now().toString());
      await setDoc(activityRef, {
        userId,
        type: 'LIKE_RECOMMENDATION',
        recommendationId,
        timestamp: serverTimestamp()
      });

      // Check for achievements for the recommendation creator
      await achievementService.checkAndAwardAchievements(
        recommendation.userId,
        'RECOMMENDATION_LIKED'
      );

    } catch (error) {
      console.error('Error liking recommendation:', error);
      throw error;
    }
  }

  async unlikeRecommendation(userId, recommendationId) {
    try {
      const recommendationRef = doc(db, 'recommendations', recommendationId);
      await updateDoc(recommendationRef, {
        likes: arrayRemove(userId),
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error unliking recommendation:', error);
      throw error;
    }
  }

  async getFeed(userId, page = 1, pageSize = 10) {
    try {
      // Get user's following list
      const userStatsRef = doc(db, 'userStats', userId);
      const userStatsDoc = await getDoc(userStatsRef);
      const following = userStatsDoc.data()?.following || [];

      // Query recommendations from followed users
      const recommendationsQuery = query(
        collection(db, 'recommendations'),
        where('userId', 'in', [...following, userId]), // Include user's own recommendations
        orderBy('timestamp', 'desc'),
        limit(pageSize)
      );

      const recommendationsSnapshot = await getDocs(recommendationsQuery);
      const recommendations = [];

      for (const doc of recommendationsSnapshot.docs) {
        const recommendation = doc.data();
        // Get user details
        const userRef = doc(db, 'users', recommendation.userId);
        const userDoc = await getDoc(userRef);
        const userData = userDoc.data();

        recommendations.push({
          id: doc.id,
          ...recommendation,
          user: {
            id: userData.uid,
            username: userData.username,
            profilePicture: userData.profilePicture
          }
        });
      }

      return recommendations;

    } catch (error) {
      console.error('Error getting feed:', error);
      throw error;
    }
  }

  async getFollowers(userId) {
    try {
      const userStatsRef = doc(db, 'userStats', userId);
      const userStatsDoc = await getDoc(userStatsRef);
      const followers = userStatsDoc.data()?.followers || [];

      const followersData = [];
      for (const followerId of followers) {
        const userRef = doc(db, 'users', followerId);
        const userDoc = await getDoc(userRef);
        const userData = userDoc.data();

        followersData.push({
          id: userData.uid,
          username: userData.username,
          profilePicture: userData.profilePicture
        });
      }

      return followersData;

    } catch (error) {
      console.error('Error getting followers:', error);
      throw error;
    }
  }

  async getFollowing(userId) {
    try {
      const userStatsRef = doc(db, 'userStats', userId);
      const userStatsDoc = await getDoc(userStatsRef);
      const following = userStatsDoc.data()?.following || [];

      const followingData = [];
      for (const followedId of following) {
        const userRef = doc(db, 'users', followedId);
        const userDoc = await getDoc(userRef);
        const userData = userDoc.data();

        followingData.push({
          id: userData.uid,
          username: userData.username,
          profilePicture: userData.profilePicture
        });
      }

      return followingData;

    } catch (error) {
      console.error('Error getting following:', error);
      throw error;
    }
  }
}

export const socialService = new SocialService(); 