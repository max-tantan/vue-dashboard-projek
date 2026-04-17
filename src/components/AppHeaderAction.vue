<script setup>
const emit = defineEmits(['click'])
</script>

<template>
  <button type="button" class="btn-action" @click="emit('click')">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
      <path d="M12 5v14M5 12h14"/>
    </svg>
    Tambah Transaksi
  </button>
</template>

<style scoped>
.btn-action {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.25rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #ef8354, #d1495b);
  box-shadow: 0 4px 12px rgba(239, 131, 84, 0.25);
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
}

.btn-action:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(239, 131, 84, 0.35);
}

.btn-action:active {
  transform: translateY(0);
}
</style>
