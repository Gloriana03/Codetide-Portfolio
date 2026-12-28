<template>
  <div class="outer-wrapper">
    <div class="macbook-box">
      <div class="notch">
        <div class="left-rectangle"></div>
        <div class="right-rectangle"></div>
      </div>

      <Header />

      <div class="anime-scrollable-content">
        <div class="anime-list">
          <!-- Title + Refresh -->
          <div class="flex justify-between items-center mb-8">
            <h1 class="anime-title">📚 All Anime</h1>
            <button @click="fetchAnime" :disabled="loading" class="refresh-btn">
              <span v-if="loading">Refreshing...</span>
              <span v-else>Refresh</span>
            </button>
          </div>

          <!-- Loading State -->
          <div v-if="loading" class="flex flex-col items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
            <p class="text-gray-600 text-lg">Loading anime list...</p>
          </div>

          <!-- Error State -->
          <div v-else-if="error" class="error-box" role="alert">
            <strong class="font-bold">Error!</strong>
            <p>{{ error }}</p>
            <button @click="fetchAnime" class="retry-btn">Try Again</button>
          </div>

          <!-- Anime Grid -->
          <div v-else-if="animeList.length" class="anime-grid">
            <div
              v-for="anime in filteredAnimeList"
              :key="anime.id"
              class="anime-wrapper"
              @click="navigateToDetail(anime.id)"
            >
              <AnimeCard :anime="anime" />
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="empty-state">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="mt-2 text-xl font-semibold text-gray-900">No anime found</h3>
            <p class="mt-1 text-sm text-gray-600">Try refreshing the page or check back later.</p>
            <button @click="fetchAnime" class="retry-btn mt-4">Refresh</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { animeService } from '../services/animeService';
import AnimeCard from '../components/AnimeCard.vue';
import Header from '../components/Header.vue';

const router = useRouter();
const animeList = ref([]);
const loading = ref(false);
const error = ref(null);


const fetchAnime = async () => {
  loading.value = true;
  error.value = null;

  try {
    const data = await animeService.getAllAnime();
    animeList.value = data;
  } catch (err) {
    console.error('⚠️ Error fetching all anime:', err.message);
    error.value = 'Failed to load anime. Please try again later.';
  } finally {
    loading.value = false;
  }
};

const navigateToDetail = (id) => {
  router.push({ name: 'AnimeDetails', params: { id } });
};

const filteredAnimeList = computed(() =>
  animeList.value.filter(anime => anime.title && anime.coverImage)
);

onMounted(fetchAnime);
</script>


<style scoped>
.outer-wrapper {
  background-color: #000;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.macbook-box {
  width: 2600.25px;
  height: 1340.65px;
  background-color: #FAF1E6;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
  border-radius: 20px;
  scroll-behavior: smooth;
}

/* Notch Styling */
.notch {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 1320px;
  height: 45px;
  background-color: #000000;
  border-bottom-right-radius: 20px;
  border-bottom-left-radius: 20px;
  z-index: 1;
}
.left-rectangle,
.right-rectangle {
  width: 10px;
  height: 100px;
  background-color: #FAF1E6;
  border-radius: 20px;
  position: absolute;
  top: 0;
}
.left-rectangle {
  left: -6px;
}
.right-rectangle {
  left: 1313.5px;
}

/* Inner Layout */
.anime-scrollable-content {
  padding: 80px 100px;
  box-sizing: border-box;
}

.anime-title {
  font-size: 36px;
  font-weight: 600;
  color: black;
}

.refresh-btn {
  background-color: #2563EB;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 500;
  transition: background-color 0.2s ease;
}
.refresh-btn:hover {
  background-color: #1e4db7;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Grid Display */
.anime-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  margin-top: 40px;
}
.anime-wrapper {
  cursor: pointer;
  transition: transform 0.2s ease;
}
.anime-wrapper:hover {
  transform: translateY(-4px);
}

/* Errors + Empty */
.error-box {
  background-color: #fee2e2;
  border: 1px solid #f87171;
  color: #b91c1c;
  padding: 1.5rem;
  border-radius: 12px;
  margin-top: 2rem;
  text-align: center;
}
.retry-btn {
  margin-top: 1rem;
  background-color: #b91c1c;
  color: white;
  padding: 10px 20px;
  border-radius: 6px;
  font-weight: 500;
}
.empty-state {
  font-size: 20px;
  font-weight: 500;
  color: #a3202a;
  text-align: center;
  padding: 2rem 0;
}
</style>

