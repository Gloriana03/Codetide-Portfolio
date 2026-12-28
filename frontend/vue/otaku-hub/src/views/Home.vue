<script setup>
import { onMounted, nextTick, ref, onUnmounted } from 'vue'
import Header from '../components/Header.vue'
import { useRouter } from 'vue-router'
import { auth } from '../firebase/firebaseConfig'
import '/src/assets/styleguide.css'
import { firebaseService } from '../firebase/firebaseService'

const designMode = false
const isButtonDisabled = ref(false)
const isAuthenticated = ref(false)
const userDisplayName = ref('')
const userPhotoURL = ref('')
const dropdownOpen = ref(false)
const router = useRouter()

let unsubscribe = () => {}

if (!designMode) {
  unsubscribe = auth.onAuthStateChanged(user => {
    isAuthenticated.value = !!user
    userDisplayName.value = user?.displayName || 'Anonymous'
    userPhotoURL.value = user?.photoURL || ''
  })
}

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value
}

const handleLoginClick = () => {
  isButtonDisabled.value = true
  requestAnimationFrame(() => {
    isButtonDisabled.value = false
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
  alert('⚠️ Please log in to access your dashboard. (This will be replaced by a Figma-designed popup.)')
}

onMounted(async () => {
  await nextTick()
  if (!designMode) {
    console.log('Homepage mounted and running.')
  } else {
    console.log('🛠️ Design Mode Active – Logic is paused.')
  }
})

onUnmounted(() => {
  if (!designMode && unsubscribe) unsubscribe()
})
</script>

<template>
  <div class="outer-wrapper">
    <div class="macbook-box">
      <div class="notch">
        <div class="left-rectangle"></div>
        <div class="right-rectangle"></div>
      </div>
      <Header />

      <section class="intro-section">
      <h2 class="welcome-text">Welcome to OtakuHub!</h2>
      <p class="subtitle">Explore the world of anime and connect with the community.</p>
    </section>

    <img
  src="/images/anime-style-portrait-traditional-japanese-samurai-character.jpg"
  alt="Traditional Anime Samurai"
  class="intro-image"
/>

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
  overflow: visible;
  box-sizing: border-box;
  border-radius: 20px;
}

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

.intro-section {
  background-color: #FAF1E6; /* Soft beige */
  padding: 80px 40px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  max-width: 1200px;
  margin: 0 auto 64px;
}

.welcome-text {
  font-size: 48px;
  font-weight: 600;
  color: #000000;
  font-family: 'Inter', sans-serif;
  margin-bottom: 24px;
}

.subtitle {
  font-size: 20px;
  font-weight: 400;
  color: #A3202A; /* Japanese red */
  font-family: 'Inter', sans-serif;
}

.intro-image {
  margin-top: 48px;
  max-width: 100%;
  height: auto;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  object-fit: cover;
  transition: transform 0.3s ease;
}

.intro-image:hover {
  transform: scale(1.02);
}


</style>


<!-- <template>
  <div class="home-page">
    <Header />

    <section class="intro-section">
      <h2 class="welcome-text">Welcome to OtakuHub!</h2>
      <p class="subtitle">Explore the world of anime and connect with the community.</p>
    </section>
  </div>
</template>



<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #FAF1E6; /* Soft Beige */
}

.intro-section {
  text-align: center;
  margin-top: 5rem;
  padding: 0 1rem;
}

.welcome-text {
  font-size: 2rem;
  font-weight: bold;
  color: #000000; /* Primary Black */
  margin-bottom: 1rem;
}


</style> -->
