<script setup lang="ts">
import { onMounted } from 'vue';
import AppProfile from './components/AppProfile.vue';
import { API_ROUTES } from './api.ts';
import type { Profile } from './interfaces/profile.interface.ts';
import { useProfileStore } from './stores/profile.store.ts';


const store = useProfileStore();

async function fetchProfile() {
  const data= await fetch(API_ROUTES.profile);
  const res = (await data.json()) as Profile;
  store.profile = res
}

onMounted(()=>{
  fetchProfile()
})
</script>

<template>
  <div class="app">
    <nav class="nav">
      <AppProfile v-if='store.profile' :name = 'store?.profile.name'></AppProfile>
    </nav>
    <main>Контент</main>
</div>

</template>

<style scoped>
.app{
  display: flex;
  min-height: calc(100vh - 140px);
  gap:200px;
  max-width: 1450px;
  margin: 140px auto 0 auto;
}

.nav{
  min-width: 400px;
}
</style>
