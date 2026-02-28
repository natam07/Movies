<template>
    <div class="search-container">
        <input v-model="query" placeholder="Buscar película" @keyup.enter="handleSearch">

        <button @click="handleSearch">Buscar</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMovieStore } from '@/stores/movieStore.js'

const query = ref('')
const movieStore = useMovieStore()

const handleSearch = () => {
    if (query.value.trim() !== '') {
        movieStore.searchMovies(query.value)
    }
}
</script>