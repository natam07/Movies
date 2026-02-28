<script setup>
import { onMounted } from 'vue'
import { useMovieStore } from '@/stores/movieStore.js'
import MovieCard from '@/components/MovieCard.vue'
import '@/assets/CSS/main.css'

const movieStore = useMovieStore()

onMounted(() => {
    movieStore.fetchPopular()
})
</script>

<template>
    <div>
        <div class="movies">
            <MovieCard v-for="movie in movieStore.movies" :key="movie.id" :movie="movie" />
        </div>
    </div>

    
</template>