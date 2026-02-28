import { defineStore } from 'pinia'

const API_KEY = '3bf793ca8650c7c1e5b05f450e51bae6'
const BASE_URL = 'https://api.themoviedb.org/3'

export const useMovieStore = defineStore('movies', {

    state: () => ({
        movies: [],
        favorites: []
    }),

    actions: {

        async fetchPopular() {
            try {
                const res = await fetch(
                    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
                )

                const data = await res.json()

                this.movies = data.results
            } catch (error) {
                console.error('Error fetching movies:', error)
            }
        },

        async searchMovies(query) {
            try {
                const res = await fetch(
                    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
                )

                const data = await res.json()

                this.movies = data.results
            } catch (error) {
                console.error('Error searching movies:', error)
            }
        },

        toggleFavorite(movie) {

            const exists = this.favorites.find(m => m.id === movie.id)

            if (exists) {
                this.favorites = this.favorites.filter(m => m.id !== movie.id)
            } else {
                this.favorites.push(movie)
            }
        }

    }

})