<template>


  <!-- Outer MacBook-like Frame -->
  <div class="macbook-frame">
    <!-- Inner Beige Rectangle -->
    <div class="macbook-content">
      <div class="user-dashboard-content px-10 py-14">

        <h1 class="text-4xl font-semibold text-black mb-12">👤 Your Watchlist</h1>

        <div v-if="isLoading" class="text-gray-500 text-lg">Loading your data...</div>

        <!-- WATCHLIST -->
        <div v-else>
          <div v-if="Object.keys(categorisedWatchlist).length">
            <div
              v-for="(animeList, category) in categorisedWatchlist"
              :key="category"
              class="mb-14"
            >
              <h2 class="text-2xl font-semibold text-black mb-6 capitalize">
                {{ category }}
              </h2>
              <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                <AnimeCard
                  v-for="anime in animeList"
                  :key="anime.animeId"
                  :anime="anime"
                  @click="navigateToDetail(anime.animeId)"
                />
              </div>
            </div>
          </div>
          <div v-else class="text-gray-400 text-lg italic">Your watchlist is empty.</div>
        </div>

        <!-- ACHIEVEMENTS -->
        <div class="bg-white shadow-lg rounded-xl px-8 py-6 mb-16 mt-20">
          <h2 class="text-2xl font-semibold text-black mb-2">🏅 Achievements</h2>
          <p class="text-base text-gray-600 mb-6">
            Level {{ achievementData.level }} — {{ achievementData.points }} XP
          </p>
          <div class="flex flex-wrap gap-4">
            <div
              v-for="id in achievementData.achievements"
              :key="id"
              class="bg-red-100 text-red-800 px-5 py-2 rounded-full text-sm font-medium tracking-wide border border-red-300"
            >
              {{ achievementService.achievements[id]?.icon || '🏆' }}
              {{ achievementService.achievements[id]?.name || id }}
            </div>
            <div
              v-if="achievementData.achievements.length === 0"
              class="text-gray-500 italic"
            >
              No badges earned yet.
            </div>
          </div>
        </div>

        <!-- RECOMMENDATIONS -->
        <div
          v-if="recommendations.length"
          class="bg-white shadow-lg rounded-xl px-8 py-6 mb-16"
        >
          <h2 class="text-2xl font-semibold text-black mb-2">🎯 Recommended For You</h2>
          <p class="text-sm text-gray-600 mb-6">
            Based on your top genres from reviews
          </p>
          <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimeCard
              v-for="anime in recommendations"
              :key="anime.id"
              :anime="anime"
              @click="navigateToDetail(anime.id)"
            />
          </div>
        </div>

        <!-- ACTIVITY LOG -->
        <div v-if="activityLog.length" class="mt-24">
          <h2 class="text-3xl font-semibold text-black mb-8">📜 Your Activity Log</h2>
          <div class="space-y-4">
            <div
              v-for="log in activityLog"
              :key="log.id"
              class="bg-white border border-gray-300 rounded-xl px-6 py-4 shadow"
            >
              <div class="flex justify-between items-center">
                <div>
                  <p class="font-semibold text-black">{{ log.animeTitle }}</p>
                  <p class="text-sm text-gray-600">
                    {{ formatActivityType(log.type) }} • {{ formatDate(log.timestamp) }}
                  </p>
                </div>
                <div
                  v-if="log.rating"
                  class="text-yellow-500 font-semibold text-lg"
                >
                  ★ {{ log.rating }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="text-gray-500 mt-24 text-lg">No recent activity found.</div>
      </div>
    </div>
  </div>
</template>



<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import Header from '../components/Header.vue';
import AnimeCard from './AnimeCard.vue';
import { animeService } from '../services/animeService';
import { achievementService } from '../services/achievementService';

const router = useRouter();
const isLoading = ref(true);
const categorisedWatchlist = ref({});
const activityLog = ref([]);
const recommendations = ref([]);
const achievementData = ref({
  achievements: [],
  points: 0,
  level: 1
});

// Navigation
const navigateToDetail = (id) => {
  router.push({ name: 'AnimeDetails', params: { id } });
};

// Watchlist fetch
const fetchWatchlist = async (uid) => {
  const rawWatchlist = await animeService.getFullWatchlist(uid);
  const enriched = await Promise.all(
    rawWatchlist.map(async (entry) => {
      try {
        const data = await animeService.fetchAnimeDetails(entry.animeId);
        return { ...entry, ...data };
      } catch {
        return entry;
      }
    })
  );
  const grouped = enriched.reduce((acc, anime) => {
    const category = anime.category || 'Uncategorised';
    if (!acc[category]) acc[category] = [];
    acc[category].push(anime);
    return acc;
  }, {});
  categorisedWatchlist.value = grouped;
};

// Activity + Achievements
const fetchActivityLog = async (uid) => {
  activityLog.value = await animeService.getUserActivity(uid);
};
const fetchAchievements = async (uid) => {
  achievementData.value = await achievementService.getUserAchievements(uid);
};
const fetchRecommendations = async (uid) => {
  recommendations.value = await animeService.getPersonalisedRecommendations(uid);
};

// 🔐 Enforce immediate redirect
onMounted(() => {
  const auth = getAuth();
  onAuthStateChanged(auth, async (user) => {
    if (!user?.uid) {
      router.push('/login');
      return;
    }

    isLoading.value = true;
    try {
      await Promise.all([
        fetchWatchlist(user.uid),
        fetchActivityLog(user.uid),
        fetchAchievements(user.uid),
        fetchRecommendations(user.uid)
      ]);
    } finally {
      isLoading.value = false;
    }
  });
});

// Format utils
const formatDate = (ts) => {
  const date = ts?.toDate?.() || new Date(ts);
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

const formatActivityType = (type) => {
  const map = {
    VIEW: 'Viewed',
    REVIEW: 'Reviewed',
    ADD_TO_LIST: 'Added to Watchlist',
    ACHIEVEMENT_EARNED: 'Achievement Unlocked',
    LEVEL_UP: 'Level Up'
  };
  return map[type] || type;
};
</script>

<style scoped>

.macbook-frame {
  background-color: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem 2rem;
  min-height: 70vh;
}

.macbook-content {
  background-color: #FAF1E6;
  width: 100%;
  max-width: 2600px;
  min-height: 1200px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.5);
}

.user-dashboard-content {
  max-width: 1280px;
  margin: 0 auto;
}
</style>


<
