<template>
    <header id="home">
        <RouterLink to="/" class="logo">iMovies</RouterLink>
        <button class="menu-btn" @click="toggleMenu">
            <i class="bi bi-menu-app-fill"></i>
        </button>
        <div :class="['menu-content', { show: menuOpen}]">
            <Nav></Nav>
            <div class="feature">
                <SearchBar></SearchBar>
            </div>
        </div> 
    </header>
</template>

<script setup>

import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import '@/assets/CSS/nav.css'
import SearchBar from '@/components/SearchBar.vue';
import Nav from './Nav.vue';

const menuOpen = ref(false)

const toggleMenu = () => {
    menuOpen.value = !menuOpen.value
}

</script>