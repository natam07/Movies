<template>
    <div class="container">
        <h1>Mis Favoritos ❤️</h1>

        <div v-if="movieStore.favorites.length === 0">
            <p>No tienes películas favoritas aún. ¡Agrega algunas!</p>
        </div>

        <div v-else class="movies">
            <MovieCard v-for="movie in movieStore.favorites" :key="movie.id" :movie="movie" />
        </div>

    </div>
</template>

<script setup>
import { useMovieStore } from '@/stores/movieStore.js'
import MovieCard from '@/components/MovieCard.vue'

const movieStore = useMovieStore()
</script>