<template>
    <div>Loading...</div>
  </template>
  
  <script setup>
  import { onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  
  const router = useRouter();
  
  onMounted(() => {
    // Extract the ID token from the URL hash
    const hash = window.location.hash;
    const params = new URLSearchParams(hash.slice(1));
    const idToken = params.get('id_token');
  
    if (idToken) {
      // Send the ID token back to the parent window
      window.opener.postMessage({ id_token: idToken }, 'http://localhost:5173');
      window.close(); // Close the Google Sign-In window
    } else {
      console.error('Failed to retrieve ID token from Google Sign-In.');
      router.push({ name: 'Login' }); // Redirect to login if the ID token is missing
    }
  });
  </script>