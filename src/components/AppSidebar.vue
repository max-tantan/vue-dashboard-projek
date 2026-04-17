<script setup>
import { useRoute } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'

defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const route = useRoute()

const getRoutePath = (label) => {
  const paths = {
    'Dashboard': '/',
    'Transaksi': '/transaksi',
    'Anggaran': '/anggaran',
    'Target': '/target',
  }
  return paths[label] || '/'
}

const isActive = (item) => {
  const path = getRoutePath(item.label)
  return route.path === path
}
</script>

<template>
  <aside class="sidebar-panel">
    <div class="sidebar-brand">
      <span class="sidebar-brand__badge">FM</span>
      <div>
        <p class="sidebar-brand__title">Finance Mandiri</p>
        <p class="sidebar-brand__caption">Personal dashboard</p>
      </div>
    </div>

    <nav class="sidebar-nav" aria-label="Navigasi utama">
      <RouterLink
        v-for="item in items"
        :key="item.label"
        :to="getRoutePath(item.label)"
        class="sidebar-link"
        :class="{ 'is-active': isActive(item) }"
      >
        <span>{{ item.label }}</span>
        <small>{{ item.caption }}</small>
      </RouterLink>
    </nav>

    <div class="sidebar-footer">
      <ThemeToggle />
    </div>
  </aside>
</template>

<style scoped>
.sidebar-footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

[data-theme="dark"] .sidebar-footer {
  border-color: rgba(255, 255, 255, 0.06);
}
</style>
