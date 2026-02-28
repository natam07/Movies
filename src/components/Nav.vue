<template>

    <ul class="nav">
        <li v-for="nav in navs" :key="nav.id">
            <router-link v-if="nav.name === 'Home'" to="/" :class="{ active: nav.active }" @click="handleActive(nav.id)"><i class="bi bi-house-door-fill"></i></router-link>
            <router-link v-else to="/favorites" :class="{ active: nav.active }" @click="handleActive(nav.id)">{{ nav.name }}</router-link>
        </li>
    </ul>

</template>

<script setup>
import { navsdata } from '@/data/data';
import { ref } from 'vue';

const navs = ref(navsdata);

const handleActive = (id) => {
    navs.value.map(nav => {
        nav.active = false;
        if (nav.id === id) {
            nav.active = true;
            return nav;
        }
    });
}
</script>