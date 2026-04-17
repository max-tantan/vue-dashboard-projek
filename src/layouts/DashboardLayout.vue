<script setup>
import AppSidebar from '../components/AppSidebar.vue'
import { primaryNavigation } from '../constants/navigation'
</script>

<template>
  <div class="app-shell">
    <AppSidebar :items="primaryNavigation" />

    <main class="app-content">
      <RouterView />
    </main>
  </div>
</template>
