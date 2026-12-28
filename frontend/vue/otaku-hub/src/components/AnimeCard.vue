<script>
export default {
  name: 'AnimeCard',
  props: {
    anime: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      fallbackImage: 'https://via.placeholder.com/300x450?text=No+Image'
    };
  },
  methods: {
    handleImageError(event) {
      event.target.src = this.fallbackImage;
    }
  }
};
</script>

<template>
  <div class="anime-card" @click="$emit('click')">
    <div class="anime-card-inner">
      <div class="relative">
        <img 
          :src="anime.coverImage || fallbackImage" 
          :alt="anime.title || 'Untitled Anime'" 
          class="w-full h-64 object-cover rounded-t-lg"
          @error="handleImageError"
        />
        <div class="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded-full text-sm shadow-md">
          {{ anime.rating || 'N/A' }}
        </div>
      </div>
      <div class="p-4">
        <h2 class="text-lg font-semibold mb-2 line-clamp-2">
          {{ anime.title || 'Untitled Anime' }}
        </h2>
        <div class="flex flex-col gap-2 text-sm">
          <div class="flex items-center justify-between">
            <span class="text-gray-600">Studio:</span>
            <span class="font-medium">{{ anime.studio || 'Unknown' }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-gray-600">Episodes:</span>
            <span>{{ anime.episodes || 'TBA' }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-gray-600">Release:</span>
            <span>{{ anime.releaseDate || 'Unknown' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>
.anime-card {
  width: 100%;
  cursor: pointer;
}

.anime-card-inner {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s ease;
}

.anime-card-inner:hover {
  transform: translateY(-4px);
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  max-height: 3em;
}

</style>
