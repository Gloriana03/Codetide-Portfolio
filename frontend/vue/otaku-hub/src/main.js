import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { VueFire } from 'vuefire';
import '/src/assets/styleguide.css';
import { db, auth, isConnected } from './firebase/firebaseConfig';

// Create the app instance
const app = createApp(App);

// Add global properties
app.config.globalProperties.$isConnected = isConnected;

// Configure error handling
app.config.errorHandler = (err, instance, info) => {
  console.error('Vue Error:', err);
  console.error('Component:', instance);
  console.error('Error Info:', info);
};

// Add connection state to provide/inject
app.provide('isConnected', isConnected);

// Initialize VueFire with proper configuration
app.use(VueFire, {
  firestore: db,
  auth,
  modules: [],
  // VueFire options
  firestoreOptions: {
    // Don't create a new instance
    createFirestoreInstance: false,
    // Wait for auth before loading data
    waitForAuth: true,
    // Reset data when auth state changes
    reset: true
  }
});

// Use router
app.use(router);

// Mount the app
app.mount('#app'); // Ensure this matches the div id in index.html



