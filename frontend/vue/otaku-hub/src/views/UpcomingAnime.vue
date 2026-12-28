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
          <div class="flex justify-between items-center mb-8">
            <h1 class="anime-title">📅 Upcoming Anime</h1>
            <button @click="fetchAnime" :disabled="loading" class="refresh-btn">
              <span v-if="loading">Refreshing...</span>
              <span v-else>Refresh</span>
            </button>
          </div>

          <div v-if="showLoginPrompt" class="login-warning">
            ⚠️ Please log in to access this page.
          </div>

          <div v-else-if="error" class="error-box" role="alert">
            <strong class="font-bold">Error!</strong>
            <p class="block sm:inline">{{ error }}</p>
            <button @click="fetchAnime" class="retry-btn">
              Try Again
            </button>
          </div>

          <div
            v-else-if="animeList.length > 0"
            class="anime-grid"
          >
            <div
              v-for="anime in filteredAnimeList"
              :key="anime.id"
              class="anime-wrapper"
              @click="navigateToDetail(anime.id)"
            >
              <AnimeCard :anime="anime" />
            </div>
          </div>

          <div v-else class="empty-state">
            <h3>No anime found</h3>
            <p>Try refreshing the page or check back later.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

  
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

/* MacBook Notch */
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

/* Content Scroll Container */
.anime-scrollable-content {
  padding: 80px 100px;
  box-sizing: border-box;
}

/* Main Title */
.anime-title {
  font-size: 36px;
  font-weight: 600;
  color: black;
}

/* Button */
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

/* Grid */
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

/* Error & Empty States */
.login-warning,
.empty-state {
  font-size: 20px;
  font-weight: 500;
  color: #a3202a;
  text-align: center;
  padding: 2rem 0;
}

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

.empty-state h3 {
  font-size: 24px;
  font-weight: 600;
  color: black;
}
.empty-state p {
  font-size: 16px;
  color: #555;
  margin-top: 8px;
}
</style>

  <script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import Header from '../components/Header.vue';
import { animeService } from '../services/animeService';
import AnimeCard from '../components/AnimeCard.vue';


const router = useRouter();
const animeList = ref([]);
const loading = ref(false);
const error = ref(null);

const isAllowed = ref(false);
const showLoginPrompt = ref(false);


onMounted(() => {
  const auth = getAuth();
  onAuthStateChanged(auth, (user) => {
    if (user?.uid) {
      isAllowed.value = true;
      fetchAnime(); // your fetch logic
    } else {
      showLoginPrompt.value = true;
      setTimeout(() => {
        router.push('/login');
      }, 3000); // 3 seconds delay
    }
  });
});

const fetchAnime = async () => {
  loading.value = true;
  error.value = null;
  try {
    const data = await animeService.getUpcomingAnime();
    animeList.value = data;
  } catch (err) {
    console.error('⚠️ Error fetching upcoming anime:', err.message);
    error.value = 'Failed to load upcoming anime. Please try again later.';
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