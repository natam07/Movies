<template>
    <div class="card">
        <img :src="posterUrl" alt="Movie Poster" class="poster" />

        <div class="info">
            <h4>🎬 {{ movie.title }}</h4>
            <p :class="ratingColor">⭐ {{ movie.vote_average }}</p>

        </div>

        <div class="button">
            <button @click="toggleFav">
                <i class="bi" :class="isFavorite ? 'bi-heartbreak-fill' : 'bi-suit-heart-fill'">
                </i>
            </button>
        </div>

    </div>
</template>

<script setup>
import { useMovieStore } from '@/stores/movieStore.js'
import { computed } from 'vue'
import '@/assets/CSS/cards.css'

const props = defineProps({
    movie: Object
})

const movieStore = useMovieStore()

const posterUrl = props.movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${props.movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image'

const ratingColor = computed(() => {
    const rating = props.movie.vote_average
    if (rating >= 7) return 'green'
    if (rating >= 5) return 'yellow'
    return 'red'
})

const isFavorite = computed(() => {
    return movieStore.favorites.some(
        fav => fav.id === props.movie.id
    )
})

const toggleFav = () => {
    console.log('CLICK FAVORITO', props.movie.title)

    movieStore.toggleFavorite(props.movie)
}
</script>