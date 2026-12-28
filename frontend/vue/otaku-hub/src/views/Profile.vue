<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { auth } from '../firebase/firebaseConfig';
import { firebaseService } from '../firebase/firebaseService';

const designMode = false; // ✅ Toggle this off to enable real logic
const router = useRouter();
const userProfile = ref(null);

const handleImageError = (event) => {
  event.target.src = '/assets/default-avatar.png';
};

const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const fetchUserProfile = async (user) => {
  try {
    const profile = await firebaseService.getUserProfile(user.uid);
    userProfile.value = {
      ...profile,
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || profile.username || 'Guest',
      username: profile.username || user.displayName || 'Guest',
      photoURL: user.photoURL || '/assets/default-avatar.png',
      createdAt: profile.createdAt || null
    };
  } catch (err) {
    console.error('❌ Failed to fetch profile:', err);
  }
};

const handleLogout = async () => {
  if (designMode) return; // 🚫 Disable logout logic during design
  try {
    await firebaseService.signOut();
    router.push('/login');
  } catch (err) {
    console.error('❌ Logout failed:', err);
  }
};

if (designMode) {
  userProfile.value = {
    username: 'OtakuMock',
    displayName: 'OtakuMock',
    email: 'mockuser@example.com',
    photoURL: '/assets/default-avatar.png',
    createdAt: new Date('2025-04-01')
  };
} else {
  const unsubscribe = auth.onAuthStateChanged(async (user) => {
    if (user) {
      await fetchUserProfile(user);
    } else {
      userProfile.value = null;
      router.push('/login');
    }
  });

  onMounted(async () => {
    if (auth.currentUser) {
      await fetchUserProfile(auth.currentUser);
    }
  });

  onUnmounted(() => {
    unsubscribe();
  });
}
</script>

<template>
  <div v-if="userProfile" class="profile">
    <h1>Welcome, {{ userProfile.username || userProfile.displayName }}</h1>

    <img
      :src="userProfile.photoURL || '/assets/default-avatar.png'"
      :alt="userProfile.username || userProfile.displayName"
      class="profile-image"
      @error="handleImageError"
    />

    <div class="profile-info">
      <p><strong>Username:</strong> {{ userProfile.username || userProfile.displayName }}</p>
      <p><strong>Email:</strong> {{ userProfile.email }}</p>
      <p><strong>Account Created:</strong> {{ formatDate(userProfile.createdAt) }}</p>
    </div>

    <!-- Navigation Buttons -->
    <div class="nav-buttons">
      <RouterLink to="/home" class="nav-btn">Home</RouterLink>
      <RouterLink to="/dashboard" class="nav-btn">Dashboard</RouterLink>
      <button @click="handleLogout" class="nav-btn">Logout</button>
    </div>
  </div>

  <div v-else class="loading">
    <p>Loading profile...</p>
  </div>
</template>


<style scoped>
.profile {
  text-align: center;
  margin-top: 50px;
  padding: 20px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.profile-image {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  margin: 20px auto;
  object-fit: cover;
  background-color: #f8f9fa;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #000;
}

.profile-info {
  background-color: #FFFFFF; /* White background (Secondary) */
  padding: 32px;
  border-radius: 10px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.08);
  margin: 24px 0;
  text-align: left;
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 400;
  color: #000000; 
  line-height: 1.6;
  letter-spacing: 0.2px;
}

.profile-info p {
  margin: 10px 0;
}

.nav-buttons {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 20px;
}

.nav-btn {
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 600;
  background: #BC002D;
  color: black;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
  text-decoration: none;
  display: inline-block;
  line-height: 1;
}

.nav-btn:hover {
  background: #6d0019;
  transform: scale(1.02);
}


.loading {
  text-align: center;
  margin-top: 50px;
  font-size: 1.2em;
  color: #666;
}
</style>
