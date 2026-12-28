import {
  collection,
  getDocs,
  doc,
  setDoc,
  getDoc,
  addDoc,
  deleteDoc,
  serverTimestamp,
  query,
  where
} from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import axios from 'axios';
import { md5 } from 'hash-wasm';
import { achievementService } from './achievementService.js';

export const animeService = {
  async getTrendingAnime() {
    try {
      await this.updateTrendingAnime();
    } catch {
      console.warn('⚠️ Failed to fetch trending — using Firestore cache');
    }
    const snapshot = await getDocs(collection(db, 'trendingAnime'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async updateTrendingAnime() {
    const res = await axios.get('https://localhost:5030/api/anime/trending');
    const ref = collection(db, 'trendingAnime');

    const data = res.data.data.map(({ node }) => ({
      id: node.id.toString(),
      title: node.title?.trim() || 'Untitled',
      coverImage: node.main_picture?.large || '',
      synopsis: node.synopsis || '',
      rating: node.mean || null,
      episodes: node.num_episodes || 'TBA',
      genres: node.genres?.map(g => g.name) || [],
      studio: node.studios?.[0]?.name || 'Unknown',
      releaseDate: node.start_date?.split('-')[0] || 'Unknown',
      trailerURL: node.trailer_url || '',
      createdAT: serverTimestamp(),
      updatedAt: serverTimestamp()
    }));

    await Promise.all(data.map(a => setDoc(doc(ref, a.id), a)));
    return data;
  },

  async getSeasonalAnime() {
    try {
      await this.updateSeasonalAnime();
    } catch {
      console.warn('⚠️ Failed to fetch seasonal — using cache');
    }
    const snap = await getDocs(collection(db, 'seasonalAnime'));
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async updateSeasonalAnime() {
    const res = await axios.get('https://api.jikan.moe/v4/seasons/now?limit=25');
    const ref = collection(db, 'seasonalAnime');

    const data = res.data.data.map(anime => ({
      id: anime.mal_id.toString(),
      title: anime.title?.trim() || 'Untitled',
      coverImage: anime.images?.jpg?.large_image_url || '',
      synopsis: anime.synopsis || '',
      rating: anime.score || null,
      episodes: anime.episodes || 'TBA',
      genres: anime.genres?.map(g => g.name) || [],
      studio: anime.studios?.[0]?.name || 'Unknown',
      releaseDate: anime.aired?.from?.split('T')[0]?.split('-')[0] || 'Unknown',
      trailerURL: anime.trailer?.url || '',
      createdAT: serverTimestamp(),
      updatedAt: serverTimestamp()
    }));

    await Promise.all(data.map(a => setDoc(doc(ref, a.id), a)));
    return data;
  },

  async getUpcomingAnime() {
    try {
      await this.updateUpcomingAnime();
    } catch {
      console.warn('⚠️ Failed to fetch upcoming — using cache');
    }
    const snap = await getDocs(collection(db, 'upcomingAnime'));
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async updateUpcomingAnime() {
    const res = await axios.get('https://api.jikan.moe/v4/seasons/upcoming?limit=25');
    const ref = collection(db, 'upcomingAnime');

    const data = res.data.data.map(anime => ({
      id: anime.mal_id.toString(),
      title: anime.title?.trim() || 'Untitled',
      coverImage: anime.images?.jpg?.large_image_url || '',
      synopsis: anime.synopsis || '',
      rating: anime.score || null,
      episodes: anime.episodes || 'TBA',
      genres: anime.genres?.map(g => g.name) || [],
      studio: anime.studios?.[0]?.name || 'Unknown',
      releaseDate: anime.aired?.from?.split('T')[0]?.split('-')[0] || 'Unknown',
      trailerURL: anime.trailer?.url || '',
      createdAT: serverTimestamp(),
      updatedAt: serverTimestamp()
    }));

    await Promise.all(data.map(a => setDoc(doc(ref, a.id), a)));
    return data;
  },

  async getAllAnime() {
    const allAnime = [];
    const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
    const pagesToFetch = 5;

    for (let page = 1; page <= pagesToFetch; page++) {
      try {
        const res = await axios.get(`https://api.jikan.moe/v4/top/anime?filter=bypopularity&page=${page}&limit=25`);
        const data = res.data.data;

        const formatted = data.map(anime => ({
          id: anime.mal_id?.toString(),
          title: anime.title?.trim() || 'Untitled',
          coverImage: anime.images?.jpg?.large_image_url || 'https://via.placeholder.com/300x450?text=No+Image',
          synopsis: anime.synopsis?.trim() || 'No synopsis available.',
          rating: anime.score || null,
          episodes: anime.episodes || 'TBA',
          genres: anime.genres?.map(g => g.name) || [],
          studio: anime.studios?.[0]?.name || 'Unknown',
          releaseDate: anime.aired?.from?.split('T')[0]?.split('-')[0] || 'Unknown',
          trailerURL: anime.trailer?.url || '',
          isFromJikan: true,
          createdAT: serverTimestamp(),
          updatedAt: serverTimestamp()
        }));

        allAnime.push(...formatted);
        if (page < pagesToFetch) await delay(1000);
      } catch (err) {
        console.warn('⚠️ Failed to fetch from Jikan API in getAllAnime:', err.message);
        break;
      }
    }

    return allAnime;
  },

  async fetchAnimeDetails(id) {
    const collections = ['trendingAnime', 'seasonalAnime', 'upcomingAnime'];
    for (const col of collections) {
      const ref = doc(db, col, id.toString());
      const snap = await getDoc(ref);
      if (snap.exists()) return { id: snap.id, ...snap.data() };
    }

    try {
      const res = await axios.get(`https://api.jikan.moe/v4/anime/${id}`);
      const anime = res.data.data;

      return {
        id: anime.mal_id?.toString(),
        title: anime.title?.trim() || 'Untitled',
        coverImage: anime.images?.jpg?.large_image_url || 'https://via.placeholder.com/300x450?text=No+Image',
        synopsis: anime.synopsis || 'No synopsis available.',
        rating: anime.score || null,
        episodes: anime.episodes || 'TBA',
        genres: anime.genres?.map(g => g.name) || [],
        studio: anime.studios?.[0]?.name || 'Unknown',
        releaseDate: anime.aired?.from?.split('T')[0]?.split('-')[0] || 'Unknown',
        trailerURL: anime.trailer?.url || ''
      };
    } catch (e) {
      console.error('❌ Anime not found in Firestore or Jikan:', e.message);
      throw new Error('Anime not found.');
    }
  },

  async getAnimeReviews(animeId) {
    const snap = await getDocs(collection(db, 'reviews', animeId, 'userReviews'));
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },
  async addReview(animeId, reviewData) {
    const reviewRef = collection(db, 'anime', animeId, 'reviews');
    await addDoc(reviewRef, {
      ...reviewData,
      timestamp: serverTimestamp()
    });
  },

  async getRecommendationsFromGenres(currentId, genres = []) {
    const collections = ['trendingAnime', 'seasonalAnime', 'upcomingAnime'];
    let animeList = [];

    for (const col of collections) {
      const snap = await getDocs(collection(db, col));
      animeList.push(...snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }

    return animeList
      .filter(anime => anime.id !== currentId)
      .map(anime => ({
        ...anime,
        matchScore: anime.genres?.filter(g => genres.includes(g)).length || 0
      }))
      .filter(a => a.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 6);
  }
};
