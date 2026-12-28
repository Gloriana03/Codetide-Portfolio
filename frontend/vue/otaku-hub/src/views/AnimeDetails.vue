<template>
  <div>
    <!-- Title + Watchlist -->
    <div class="anime-header-section">
      <h1 class="anime-title-box">{{ anime.title || 'Untitled Anime' }}</h1>

      <div class="watchlist-controls">
        <select v-model="selectedCategory" class="category-select">
          <option disabled value="">Select Category</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>

        <button @click="handleAddToWatchlist" class="watchlist-button">
          Add to Watchlist
        </button>
      </div>
    </div>

    <!-- Anime Cover -->
<img
  v-if="anime.coverImage"
  :src="anime.coverImage"
  alt="Anime Cover"
  class="anime-cover"
/>


    <!-- Info Section -->
    <div class="info-section">
      <InfoBlock label="Description" :value="anime.synopsis || 'No synopsis available.'" />
      <InfoBlock label="Rating" :value="anime.rating ? `${anime.rating} / 10` : 'Rating not available'" />
      <InfoBlock label="Community Rating" :value="averageCommunityRating ? `${averageCommunityRating.toFixed(1)} / 10` : 'No ratings yet'" />
      <InfoBlock label="Studio" :value="anime.studio || 'Unknown'" />
      <InfoBlock label="Episodes" :value="anime.episodes || 'TBA'" />
      <InfoBlock label="Release Date" :value="anime.releaseDate || 'Unknown'" />
      <InfoBlock v-if="anime.genres?.length" label="Genres" :value="anime.genres.join(', ')" />
    </div>

    <!-- Review Section -->
    <div class="review-section-wrapper">
      <h2 class="review-title">Reviews</h2>

      <div class="review-box">
        <div v-if="reviews.length" class="review-scroll">
          <div
            v-for="review in reviews"
            :key="review.id"
            class="single-review"
          >
            <div v-if="editingReviewId === review.id">
              <textarea v-model="editContent" rows="3" class="edit-textarea" />
              <div class="edit-controls">
                <input type="number" min="1" max="10" v-model.number="editRating" class="edit-rating" />
                <button @click="updateReview(review.id)" class="edit-btn">Update</button>
                <button @click="cancelEdit" class="cancel-btn">Cancel</button>
              </div>
            </div>
            <div v-else>
              <p>
                <strong>{{ review.username || 'Anonymous' }}:</strong>
                {{ review.content }}
                <span class="review-rating">(Rating: {{ review.rating }})</span>
              </p>
              <div v-if="user?.uid === review.uid" class="review-actions">
                <button @click="editReview(review)" class="edit-link">Edit</button>
                <button @click="deleteReview(review.id)" class="delete-link">Delete</button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="no-review-msg">No reviews yet. Be the first to review!</div>

        <button
          v-if="user"
          @click="showReviewModal = true"
          class="submit-review-btn"
        >
          Submit a Review
        </button>
        <p v-else class="login-prompt-msg">Login to submit a review.</p>
      </div>
    </div>

    
    <!-- Recommendations Section -->
   <!-- Recommendations Section -->
<div class="recommendation-wrapper">
  <h2 class="recommendation-title">Recommendations</h2>

  <div class="recommendation-box">
    <div v-if="recommendations.length" class="recommendation-scroll">
      <div
        v-for="rec in recommendations"
        :key="rec.id"
        class="recommendation-card-wrapper"
      >
        <AnimeCard :anime="rec" @click="navigateToAnime(rec.id)" />
      </div>
    </div>
    <p v-else class="no-review-msg">No recommendations available.</p>
  </div>
</div>


    <!-- Review Modal -->
    <ReviewModal
      v-if="showReviewModal"
      :animeId="anime.id"
      :animeTitle="anime.title || 'Untitled Anime'"
      :uid="user?.uid"
      :username="user?.displayName || 'Anonymous'"
      @close="showReviewModal = false"
      @submit="fetchAnimeDetails"
    />
  </div>
</template>

<script>
import { ref, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { animeService } from '../services/animeService';
import { achievementService } from '../services/achievementService';
import ReviewModal from '../components/ReviewModal.vue';
import InfoBlock from '../components/InfoBlock.vue';
import AnimeCard from '../components/AnimeCard.vue';

import { computed } from 'vue';

const userReviewExists = computed(() => {
  if (!user.value || !reviews.value.length) return false;
  return reviews.value.some(r => r.uid === user.value.uid);
});


export default {
  components: { ReviewModal, InfoBlock, AnimeCard },
  setup() {
    const route = useRoute();
    const router = useRouter();

    const anime = ref({});
    const reviews = ref([]);
    const averageCommunityRating = ref(null);
    const recommendations = ref([]);

    const user = ref(null);
    const showReviewModal = ref(false);
    const selectedCategory = ref('');
    const categories = ['Watching', 'Completed', 'On-Hold', 'Dropped', 'Plan to Watch'];

    const editingReviewId = ref(null);
    const editContent = ref('');
    const editRating = ref('');

    const fetchAnimeDetails = async () => {
      const animeId = route.params.id;
      anime.value = await animeService.fetchAnimeDetails(animeId);
      const allReviews = await animeService.getAnimeReviews(animeId);
      reviews.value = allReviews.filter(r => r.uid);
      averageCommunityRating.value = reviews.value.length
        ? reviews.value.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.value.length
        : null;
      recommendations.value = anime.value.genres?.length
        ? await animeService.getRecommendationsFromGenres(anime.value.id, anime.value.genres)
        : [];

      editingReviewId.value = null;
      editContent.value = '';
      editRating.value = '';
      selectedCategory.value = '';
    };

    const handleAddToWatchlist = async () => {
      if (!user.value) return alert('⚠️ You must be logged in.');
      if (!selectedCategory.value) return alert('⚠️ Please select a category.');

      await animeService.addToWatchlistWithCategory(user.value.uid, anime.value, selectedCategory.value);
      for (const genre of anime.value.genres || []) {
        await achievementService.checkAndAwardAchievements(user.value.uid, 'ANIME_WATCHED', { genre });
      }

      alert(`✅ Added to "${selectedCategory.value}"!`);
    };

    const editReview = (review) => {
      editingReviewId.value = review.id;
      editContent.value = review.content;
      editRating.value = review.rating;
    };

    const cancelEdit = () => {
      editingReviewId.value = null;
      editContent.value = '';
      editRating.value = '';
    };

    const updateReview = async (reviewId) => {
      await animeService.updateReview(anime.value.id, reviewId, user.value.uid, {
        content: editContent.value,
        rating: editRating.value
      });
      await fetchAnimeDetails();
      cancelEdit();
    };

    const deleteReview = async (reviewId) => {
      if (confirm('Are you sure you want to delete this review?')) {
        await animeService.deleteReview(anime.value.id, reviewId, user.value.uid);
        await fetchAnimeDetails();
      }
    };

    const navigateToAnime = (id) => {
      if (route.params.id !== id) {
        router.push({ name: 'AnimeDetails', params: { id } });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    watch(() => route.params.id, fetchAnimeDetails);
    onMounted(() => {
      const auth = getAuth();
      onAuthStateChanged(auth, currentUser => user.value = currentUser);
      fetchAnimeDetails();
    });

    return {
      anime, reviews, user, showReviewModal, selectedCategory,
      categories, editingReviewId, editContent, editRating,
      editReview, cancelEdit, updateReview, deleteReview,
      handleAddToWatchlist, fetchAnimeDetails,
      averageCommunityRating, recommendations,
      navigateToAnime
    };
  }
};
</script>

<style scoped>
.anime-details {
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}
</style>


<style scoped>
.anime-header-section {
  position: relative;
  width: 100%;
  height: 450px; /* adjusted to fit title + buttons */
}

.anime-title-box {
  position: absolute;
  top: 170px;
  left: 80px;
  width: 483px;
  height: 132px;
  background-color: #A3202A;
  font-family: 'Inter', sans-serif;
  font-size: 36px;
  font-weight: 500;
  color: black;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
}

.watchlist-controls {
  position: absolute;
  top: 1200px;
  left: 80px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.category-select {
  width: 476px;
  height: 73px;
  border: 2px solid #BC002D;
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 36px;
  font-weight: 500;
  color: black;
  padding: 0 1rem;
  appearance: none;
  background-color: white;
  background-image: url("data:image/svg+xml;utf8,<svg fill='%23BC002D' height='48' viewBox='0 0 24 24' width='48' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 2rem;
}

.watchlist-button {
  width: 476px;
  height: 73px;
  background-color: #A3202A;
  font-family: 'Inter', sans-serif;
  font-size: 36px;
  font-weight: 500;
  color: black;
  border-radius: 12px;
  text-align: center;
}

.anime-cover {
  position: absolute;
  top: 400px; /* adjust as needed */
  left: 80px;
  width: 483px;
  height: 720px;
  border-radius: 12px;
  object-fit: cover;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.info-section {
  position: absolute;
  top: 90px;
  left: 910px;
  width: 1634px;
  height: 431px;
  background-color: #A3202A;
  border-radius: 12px;
  padding: 32px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 32px;
  overflow-y: auto;
  scroll-behavior: smooth;
}
.recommendation-box {
  flex: 1;
  overflow-y: auto;
  scroll-behavior: smooth;
}

/* Match Info section scrollbar style */
.recommendation-box::-webkit-scrollbar {
  width: 12px;
}

.recommendation-box::-webkit-scrollbar-track {
  background: transparent;
}

.recommendation-box::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.4);
  border-radius: 6px;
}

.recommendation-scroll {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.review-section-wrapper {
  position: absolute;
  top: 560px;
  left: 910px;
  width: 888px;
}

.review-title {
  font-family: 'Inter', sans-serif;
  font-size: 28px;
  font-weight: 500;
  color: #A3202A;
  text-align: center;
  margin-bottom: 16px;
}

.review-box {
  background-color: #A3202A;
  border-radius: 12px;
  width: 742px; /* reduced from 888px */
  height: 715px; /* reduced from 820px */
  padding: 36px 40px;
  position: relative;
  overflow: hidden;
}

.review-scroll {
  max-height: 540px; /* reduced from 640px */
  overflow-y: auto;
  padding-right: 10px;
}


.single-review {
  font-size: 20px;
  color: black;
  margin-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 10px;
}

.edit-textarea {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  font-size: 18px;
  font-family: 'Inter', sans-serif;
}

.edit-controls {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.edit-rating {
  width: 80px;
  padding: 8px;
  font-size: 16px;
}

.edit-btn, .cancel-btn {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
}

.edit-btn {
  background-color: #2563EB;
  color: white;
}

.cancel-btn {
  background-color: #D1D5DB;
  color: black;
}

.review-rating {
  font-size: 16px;
  color: #333;
  margin-left: 10px;
}

.review-actions {
  margin-top: 10px;
  display: flex;
  gap: 16px;
}

.edit-link, .delete-link {
  font-size: 16px;
  text-decoration: underline;
  cursor: pointer;
}

.edit-link {
  color: #2563EB;
}

.delete-link {
  color: #DC2626;
}

.no-review-msg {
  font-size: 18px;
  font-style: italic;
  color: #eee;
}
.submit-review-btn {
  position: absolute;
  bottom: 30px;
  right: 30px;
  width: 460px;
  height: 96px;
  border-radius: 12px;
  background-color: #000;
  color: #A3202A;
  font-size: 26px;
  font-weight: 500;
  font-family: 'Inter', sans-serif;
}
.submit-review-btn {
  position: absolute;
  bottom: 30px;
  right: 30px;
  width: 460px;
  height: 96px;
  border-radius: 12px;
  background-color: #000;
  color: #A3202A;
  font-size: 26px;
  font-weight: 500;
  font-family: 'Inter', sans-serif;
}


.login-prompt-msg {
  margin-top: 10px;
  font-size: 16px;
  color: #ccc;
  text-align: center;
}
.recommendation-wrapper {
  position: absolute;
  top: 630px; /* aligned with .review-section-wrapper */
  left: 2006px; /* adjust based on layout */
  width: 539.48px;
  height: 821.26px;
  background-color: #A3202A;
  border-radius: 12px;
  padding: 32px;
  box-sizing: border-box;
  overflow: hidden;
}

.recommendation-title {
  width: 439px;
  height: 70px;
  font-family: 'Inter', sans-serif;
  font-size: 36px;
  font-weight: 500;
  color: black;
  text-align: center;
  margin-bottom: 24px;
}

.recommendation-box {
  height: calc(100% - 70px - 24px);
  overflow-y: auto;
  padding-right: 8px;
  scroll-behavior: smooth;
}

/* Scrollbar Styling (same as info-section) */
.recommendation-box::-webkit-scrollbar {
  width: 12px;
}

.recommendation-box::-webkit-scrollbar-track {
  background: transparent;
}

.recommendation-box::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.4);
  border-radius: 6px;
}

.recommendation-scroll {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.recommendation-card-wrapper {
  width: 100%;
}


</style>


<!-- <template>
  <div class="anime-details">
    <div class="flex justify-between items-start mb-6">
      <h1 class="text-3xl font-bold">{{ anime.title || 'Untitled Anime' }}</h1>
      <div class="flex gap-2 items-center">
        <select v-model="selectedCategory" class="border px-2 py-1 rounded text-sm">
          <option disabled value="">Select Category</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
        <button @click="handleAddToWatchlist" class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Add to Watchlist
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <img
        :src="anime.coverImage || 'https://via.placeholder.com/300x450?text=No+Image'"
        alt="Anime Cover"
        class="rounded shadow w-full max-w-[300px]"
      />
      <div class="space-y-4">
        <InfoBlock label="Description" :value="anime.synopsis || 'No synopsis available.'" />
        <InfoBlock label="Rating" :value="anime.rating ? `${anime.rating} / 10` : 'Rating not available'" />
        <InfoBlock label="Community Rating" :value="averageCommunityRating ? `${averageCommunityRating.toFixed(1)} / 10` : 'No ratings yet'" />
        <InfoBlock label="Studio" :value="anime.studio || 'Unknown'" />
        <InfoBlock label="Episodes" :value="anime.episodes || 'TBA'" />
        <InfoBlock label="Release Date" :value="anime.releaseDate || 'Unknown'" />
        <InfoBlock v-if="anime.genres?.length" label="Genres" :value="anime.genres.join(', ')" />
      </div>
    </div>

    Reviews
    <div class="reviews-section mt-8">
      <h2 class="text-2xl font-bold mb-4">Reviews</h2>
      <div v-if="reviews.length" class="space-y-6">
        <div v-for="review in reviews" :key="review.id" class="border-b pb-4">
          <p><strong>{{ review.username || 'Anonymous' }}:</strong> {{ review.content }}
            <span class="text-sm text-gray-500">(Rating: {{ review.rating }})</span>
          </p>
        </div>
      </div>
      <div v-else class="text-gray-600 italic">No reviews yet. Be the first to review!</div>

      <button v-if="user" class="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Submit a Review
      </button>
      <p v-else class="mt-4 text-sm text-gray-500">Login to submit a review.</p>
    </div>

    Recommendations
    <div class="mt-10">
      <h2 class="text-xl font-semibold mb-4">Community Recommendations</h2>
      <div v-if="recommendations.length" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimeCard
          v-for="rec in recommendations"
          :key="rec.id"
          :anime="rec"
        />
      </div>
      <p v-else class="text-gray-500 italic">No recommendations available.</p>
    </div>
  </div>
</template>


<style scoped>
.anime-details {
  background: white;
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
  min-height: 100vh;
}
</style> -->
