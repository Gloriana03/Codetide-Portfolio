import axios from 'axios';
import { db } from '../firebase/firebaseConfig';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

class ApiService {
  constructor() {
    this.cache = new Map();
    this.retryLimit = 3;
    this.cacheExpiration = 5 * 60 * 1000; // 5 minutes
    this.requestQueue = new Map();
    this.rateLimit = 50; // requests per minute
    this.requestCount = 0;
    this.lastReset = Date.now();

    // Create axios instance with defaults
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Add request interceptor for rate limiting
    this.api.interceptors.request.use(async (config) => {
      await this.checkRateLimit();
      return config;
    });

    // Add response interceptor for caching
    this.api.interceptors.response.use(
      (response) => {
        if (response.config.method === 'get') {
          this.setCache(response.config.url, response.data);
        }
        return response;
      },
      async (error) => {
        return this.handleApiError(error);
      }
    );
  }

  // Rate limiting
  async checkRateLimit() {
    const now = Date.now();
    if (now - this.lastReset > 60000) {
      this.requestCount = 0;
      this.lastReset = now;
    }

    if (this.requestCount >= this.rateLimit) {
      const waitTime = 60000 - (now - this.lastReset);
      await new Promise(resolve => setTimeout(resolve, waitTime));
      this.requestCount = 0;
      this.lastReset = Date.now();
    }

    this.requestCount++;
  }

  // Caching
  getCache(key) {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < this.cacheExpiration) {
      return cached.data;
    }
    return null;
  }

  setCache(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  // Request deduplication
  async deduplicateRequest(key, requestFn) {
    if (this.requestQueue.has(key)) {
      return this.requestQueue.get(key);
    }

    const promise = requestFn();
    this.requestQueue.set(key, promise);

    try {
      const result = await promise;
      this.requestQueue.delete(key);
      return result;
    } catch (error) {
      this.requestQueue.delete(key);
      throw error;
    }
  }

  // Error handling with retry mechanism
  async handleApiError(error) {
    if (!error.config || error.config.__retryCount >= this.retryLimit) {
      await this.logError(error);
      throw error;
    }

    error.config.__retryCount = error.config.__retryCount || 0;
    error.config.__retryCount++;

    // Exponential backoff
    const backoffTime = Math.pow(2, error.config.__retryCount) * 1000;
    await new Promise(resolve => setTimeout(resolve, backoffTime));

    return this.api(error.config);
  }

  // Error logging to Firestore
  async logError(error) {
    try {
      const errorLog = {
        timestamp: serverTimestamp(),
        error: {
          message: error.message,
          code: error.code,
          status: error.response?.status,
          endpoint: error.config?.url
        },
        context: {
          userAgent: navigator.userAgent,
          timestamp: new Date().toISOString()
        }
      };

      const errorLogRef = doc(db, 'errorLogs', Date.now().toString());
      await setDoc(errorLogRef, errorLog);
    } catch (logError) {
      console.error('Error logging failed:', logError);
    }
  }

  // Generic request method with caching and retry
  async request(method, url, data = null, options = {}) {
    const cacheKey = `${method}:${url}:${JSON.stringify(data)}`;
    
    if (method === 'get' && !options.bypassCache) {
      const cached = this.getCache(cacheKey);
      if (cached) return cached;
    }

    return this.deduplicateRequest(cacheKey, async () => {
      try {
        const response = await this.api({
          method,
          url,
          data,
          ...options
        });
        return response.data;
      } catch (error) {
        throw error;
      }
    });
  }

  // Convenience methods
  async get(url, options = {}) {
    return this.request('get', url, null, options);
  }

  async post(url, data, options = {}) {
    return this.request('post', url, data, options);
  }

  async put(url, data, options = {}) {
    return this.request('put', url, data, options);
  }

  async delete(url, options = {}) {
    return this.request('delete', url, null, options);
  }
}

export const apiService = new ApiService(); 