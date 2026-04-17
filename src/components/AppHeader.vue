<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <header class="hero-card">
    <div>
      <p class="eyebrow">Financial overview</p>
      <h1>{{ title }}</h1>
      <p class="hero-card__description">{{ description }}</p>
    </div>

    <div class="hero-card__actions">
      <button type="button" class="button button--ghost">Export ringkasan</button>
      <button type="button" class="button button--primary">Tambah transaksi</button>
    </div>
  </header>
</template>
