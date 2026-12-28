// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import { auth } from '../firebase/firebaseConfig';

// Views
import Intro from '../views/Intro.vue'
import Home from '../views/Home.vue';
import Login from '../views/Login.vue';
import Profile from '../views/Profile.vue';
import AnimeList from '../views/AnimeList.vue';
import AnimeDetails from '../views/AnimeDetails.vue';
import TrendingAnime from '../views/TrendingAnime.vue';
import SeasonalAnime from '../views/SeasonalAnime.vue';
import UpcomingAnime from '../views/UpcomingAnime.vue';

// Components
import UserDashboard from '../components/UserDashboard.vue';

const routes = [
  {
    path: '/',
    name: 'Intro',
    component: Intro
  },
  
  {
    path: '/home',
    name: 'Home',
    component: Home
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresGuest: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/anime-list',
    name: 'AnimeList',
    component: AnimeList,
    meta: { requiresAuth: true }
  },
  {
    path: '/anime/:id',
    name: 'AnimeDetails',
    component: AnimeDetails,
    props: true,
    meta: { requiresAuth: true }
  },
  {
    path: '/dashboard',
    name: 'UserDashboard',
    component: UserDashboard,
    meta: { requiresAuth: true }
  },

  {
    path: '/anime/trending',
    name: 'TrendingAnime',
    component: TrendingAnime,
    meta: { requiresAuth: true }
  },
  {
    path: '/anime/seasonal',
    name: 'SeasonalAnime',
    component: SeasonalAnime,
    meta: { requiresAuth: true }
  },
  {
    path: '/anime/upcoming',
    name: 'UpcomingAnime',
    component: UpcomingAnime,
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});


let authReady = false;

const waitForAuth = () => {
  if (authReady) return Promise.resolve();
  return new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged(() => {
      authReady = true;
      unsubscribe();
      resolve();
    });
  });
};

router.beforeEach(async (to, from, next) => {
  await waitForAuth();

  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const requiresGuest = to.matched.some(record => record.meta.requiresGuest);
  const isLoggedIn = !!auth.currentUser;

  // 🔒 Redirect to login if trying to access a protected route
  if (requiresAuth && !isLoggedIn) return next('/login');

  // 🔁 Prevent logged-in users from accessing guest-only pages like login
  if (requiresGuest && isLoggedIn) return next('/profile');

  next();
});


export default router;
