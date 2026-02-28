<template>
  <Header></Header>
  <router-view />

</template>

<script setup>
import { onMounted } from 'vue'
import { useMovieStore } from '@/stores/movieStore.js'
import Header from '@/components/Header.vue';

const movieStore = useMovieStore()

onMounted(() => {
  movieStore.fetchPopular()
})

</script>