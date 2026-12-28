<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal-content">
      <h2 class="text-2xl font-bold mb-4">Submit a Review</h2>

      <!-- Login prompt -->
      <div v-if="loginRequired" class="text-center text-red-600 font-semibold mb-4">
        ⚠️ You must be logged in to submit a review. Redirecting to login...
      </div>

      <form v-else @submit.prevent="submitReview">
        <div class="mb-4">
          <label for="reviewContent" class="block text-sm font-medium text-gray-700">Your Review</label>
          <textarea
            id="reviewContent"
            v-model="reviewContent"
            rows="4"
            class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500"
            required
          ></textarea>
        </div>

        <div class="mb-4">
          <label for="rating" class="block text-sm font-medium text-gray-700">Rating</label>
          <select
            id="rating"
            v-model="rating"
            class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500"
            required
          >
            <option value="" disabled>Select a rating</option>
            <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
          </select>
        </div>

        <div v-if="error" class="text-red-600 text-sm mb-2">{{ error }}</div>

        <div class="flex justify-end">
          <button
            type="button"
            @click="close"
            class="mr-2 bg-gray-300 text-gray-700 px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            :disabled="submitting"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { animeService } from '../services/animeService';
import { getAuth } from 'firebase/auth';
import { useRouter } from 'vue-router';

export default {
  props: {
    animeId: { type: String, required: true },
    animeTitle: { type: String, required: true },
    uid: { type: String, default: '' },
    username: { type: String, default: '' }
  },
  setup(props, { emit }) {
    const reviewContent = ref('');
    const rating = ref('');
    const error = ref('');
    const submitting = ref(false);
    const loginRequired = ref(false);
    const router = useRouter();

    const auth = getAuth();

    const checkAuth = () => {
      const user = auth.currentUser;
      if (!user) {
        loginRequired.value = true;

        setTimeout(() => {
          router.push('/login');
        }, 3000);
      }
    };

    const close = () => {
      reviewContent.value = '';
      rating.value = '';
      error.value = '';
      submitting.value = false;
      loginRequired.value = false;
      emit('close');
    };

    const submitReview = async () => {
      if (submitting.value) return;
      submitting.value = true;

      const user = auth.currentUser;

      if (!user) {
        loginRequired.value = true;
        setTimeout(() => {
          router.push('/login');
        }, 3000);
        return;
      }

      try {
        await animeService.addReview(props.animeId, {
          uid: user.uid,
          username: user.displayName || 'Anonymous',
          content: reviewContent.value.trim(),
          rating: parseInt(rating.value),
          animeTitle: props.animeTitle.trim()
        });

        emit('submit');
        close();
      } catch (err) {
        console.error('❌ Error submitting review:', err.message);
        error.value = err.message || 'Something went wrong. Please try again.';
        submitting.value = false;
      }
    };

    onMounted(checkAuth);

    return {
      reviewContent,
      rating,
      error,
      submitting,
      submitReview,
      close,
      loginRequired
    };
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 50;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 90%;
  max-width: 500px;
}
</style>
