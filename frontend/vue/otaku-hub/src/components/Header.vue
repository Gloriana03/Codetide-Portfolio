<template>
  <header class="bg-white shadow py-4 px-6 flex justify-between items-center">
    <nav class="flex items-center gap-4 text-blue-600 relative">
      <div class="hamburger" @click="toggleDropdown">
        <div class="bar top"></div>
        <div class="bar middle"></div>
        <div class="bar bottom"></div>
      </div>

      <!-- Login Button (Unauthenticated) -->
<!-- Login Button (Unauthenticated) -->
<RouterLink
  v-if="!isAuthenticated"
  to="/login"
  class="login-btn"
  :class="{ disabled: isButtonDisabled }"
  @click.prevent="handleLoginClick"
>
  Login In
</RouterLink>

<div v-if="isAuthenticated" class="user-profile-inline">
  <RouterLink to="/profile" class="profile-link">
    <img
      :src="userPhotoURL || 'https://ui-avatars.com/api/?name=User&background=eee'"
      alt="Profile"
      class="profile-img"
    />
  </RouterLink>

  <span class="profile-name">{{ userDisplayName }}</span>

  <RouterLink to="/dashboard" class="dashboard-link">Dashboard</RouterLink>
  <button @click="logout" class="logout-btn">Logout</button>
</div>


    </nav>
  </header>

  <div :class="['nav-overlay', { open: dropdownOpen, closing: isClosing }]">
    <div class="nav-layer layer-1"></div>
    <div class="nav-layer layer-2"></div>
    <div
      class="nav-layer layer-3 nav-content"
      :class="{ show: dropdownOpen && !isClosing, hide: isClosing }"
    >
      <div class="nav-close-btn" @click="toggleDropdown"></div>
      <RouterLink to="/home" class="nav-link" style="--delay: 2.2s">Home</RouterLink>
      <RouterLink to="/anime-list" class="nav-link" style="--delay: 2.4s">All Anime</RouterLink>
      <RouterLink to="/anime/trending" class="nav-link" style="--delay: 2.6s">Trending</RouterLink>
      <RouterLink to="/anime/seasonal" class="nav-link" style="--delay: 2.8s">Seasonal</RouterLink>
      <RouterLink to="/anime/upcoming" class="nav-link" style="--delay: 3s">Upcoming</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { auth } from '../firebase/firebaseConfig'
import '/src/assets/styleguide.css'
import { firebaseService } from '../firebase/firebaseService'

const designMode = false
const isButtonDisabled = ref(false)

const dropdownOpen = ref(false)
const isClosing = ref(false)

const toggleDropdown = () => {
  if (dropdownOpen.value) {
    isClosing.value = true
    setTimeout(() => {
      dropdownOpen.value = false
      isClosing.value = false
    }, 2000) // reverse: content disappears first, then layers
  } else {
    dropdownOpen.value = true
  }
}

watch(dropdownOpen, (newVal) => {
  document.body.style.overflow = newVal ? 'hidden' : ''
})

const handleLoginClick = async () => {
  if (isButtonDisabled.value) return

  isButtonDisabled.value = true

  try {
    await router.push('/login')
  } catch (err) {
    console.error('[Login Navigation Failed]', err)
  } finally {
    // Ensure re-enabling happens smoothly and reliably
    setTimeout(() => {
      isButtonDisabled.value = false
    }, 400) // This delay matches the visual animation timing
  }
}


const isAuthenticated = ref(false)
const userDisplayName = ref('')
const userPhotoURL = ref('')
const router = useRouter()

let unsubscribe = () => {}

if (!designMode) {
  unsubscribe = auth.onAuthStateChanged(user => {
    isAuthenticated.value = !!user
    userDisplayName.value = user?.displayName || 'Anonymous'
    userPhotoURL.value = user?.photoURL || ''
  })
}

const logout = async () => {
  try {
    await firebaseService.signOut()
    dropdownOpen.value = false
    router.push('/login')
  } catch (err) {
    console.error('Logout failed:', err)
  }
}

const showLoginRequired = () => {
  alert('⚠️ Please log in to access your dashboard.')
}

onUnmounted(() => {
  if (!designMode && unsubscribe) unsubscribe()
})
</script>

<style scoped>
/* === Hamburger === */
.hamburger {
  width: 146px;
  height: 60px;
  position: relative;
  cursor: pointer;
  transform: translate(-20px, 90px);
  transition: transform 0.3s ease-in-out;
}
.bar {
  width: 145.64px;
  height: 11.48px;
  background-color: black;
  border-radius: 5px;
  position: absolute;
  left: 250px;
}
.bar.top { top: 0; }
.bar.middle { top: 21.48px; }
.bar.bottom { top: 42.96px; }

/* === Login Button === */
.login-btn {
  width: 275.25px;
  height: 74.46px;
  background: #BC002D;
  color: black;
  font-family: 'Inter', sans-serif;
  font-size: 32px;
  font-weight: 600;
  border-radius: 15px;
  text-align: center;
  line-height: 74.46px;
  position: absolute;
  top: 80px;
  right: 165px;
  text-decoration: none;
}

.login-btn:hover {
  background: #6d0019;
  transform: scale(1.02);
}

.login-btn:active,
.login-btn.disabled {
  background: #000;
  color: #BC002D;
  pointer-events: none;
  transform: scale(0.98);
}

.user-profile-inline {
  position: absolute;
  top: 70px;
  right: 75px;
  display: flex;
  align-items: center;
  gap: 18px;
  z-index: 10;
}
.profile-link {
  display: inline-block;
  text-decoration: none;
}
.profile-link:focus {
  outline: none;
}

.profile-img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #000;
}

.profile-name {
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 600;
  color: black;
  max-width: 150px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dashboard-link {
  background: #BC002D;
  color: black;
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 600;
  padding: 12px 20px;
  border-radius: 12px;
  text-align: center;
  text-decoration: none;
  line-height: 1;
  transition: background 0.2s ease, transform 0.2s ease;
  display: inline-block;
}

.dashboard-link:hover {
  background: #6d0019;
  transform: scale(1.02);
}

.logout-btn {
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 600;
  color: black;
  background: #6d0019;
  padding: 12px 20px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
  display: inline-block;
}

.logout-btn:hover {
  background: #BC002D;
  transform: scale(1.02);
}

/* === Overlay Layers === */
.nav-overlay {
  position: fixed;
  top: 0; 
  left: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  z-index: 999;
  pointer-events: none; /* ← This disables all clicks inside the overlay */
}

.nav-overlay.open {
  display: block;
}

.nav-layer {
  position: absolute;
  top: 45px;
  left: 0;
  width: 2740.25px;
  height: 1420.65px;
  transform: translateX(-100%);
  pointer-events: auto;
  border-radius: 20px;
}
.layer-1 {
  background-color: #FAF1E6;
  z-index: 1;
  transition: transform 0.6s ease-in-out;
}
.layer-2 {
  background-color: #FFFFFF;
  z-index: 2;
  transition: transform 0.9s ease-in-out;
  transition-delay: 0.3s;
}
.layer-3 {
  background-color: #000000;
  z-index: 3;
  transition: transform 1s ease-in-out;
  transition-delay: 0.6s;
  overflow: hidden;
  box-shadow: 0 0 0 2px #000;
}

.nav-overlay.open .layer-1,
.nav-overlay.open .layer-2,
.nav-overlay.open .layer-3 {
  transform: translateX(0);
}

.nav-overlay.closing .layer-3 {
  transform: translateX(-100%);
  transition-delay: 0s;
}
.nav-overlay.closing .layer-2 {
  transform: translateX(-100%);
  transition-delay: 0.3s;
}
.nav-overlay.closing .layer-1 {
  transform: translateX(-100%);
  transition-delay: 0.5s;
}

/* === Content Reveal Timing === */
.nav-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3rem;
  padding-top: 4rem;
  height: 100%;
  pointer-events: auto;
}
.nav-content .nav-link {
  font-family: 'Inter', sans-serif;
  font-size: 3.2rem;
  font-weight: 500;
  color: #FFFFFF;
  opacity: 0;
  text-decoration: none;
  transform: scale(0.95);
}

.nav-content.show .nav-link,
.nav-content.show .nav-close-btn {
  animation: fadeInNav 0.6s ease forwards;
  animation-delay: var(--delay);
}

.nav-content.hide .nav-link,
.nav-content.hide .nav-close-btn {
  animation: fadeOutNav 0.5s ease forwards;
}

.nav-link:hover {
  color: #A3202A;
  transform: scale(1.05);
  transition: 0.2s ease;
}

@keyframes fadeInNav {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes fadeOutNav {
  to {
    opacity: 0;
    transform: scale(0.92);
  }
}

/* === X Button === */
.nav-close-btn {
  position: absolute;
  top: 40px;
  left: 50px;
  width: 40px;
  height: 40px;
  cursor: pointer;
  z-index: 10;
}
.nav-close-btn::before,
.nav-close-btn::after {
  content: '';
  position: absolute;
  width: 4px;
  height: 40px;
  background: white;
  top: 0;
  left: 18px;
  border-radius: 4px;
}
.nav-close-btn::before { 
  transform: rotate(45deg); }
.nav-close-btn::after { 
  transform: rotate(-45deg); }
</style>

