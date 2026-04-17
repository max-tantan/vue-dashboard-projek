<script setup>
import { formatCurrency } from '../utils/currency'

defineProps({
  items: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section class="panel">
    <div class="panel__header">
      <div>
        <p class="eyebrow">Cash flow</p>
        <h2>Riwayat Transaksi</h2>
      </div>
    </div>

    <div class="transaction-list">
      <article v-for="item in items" :key="item.id" class="transaction-item">
        <div class="transaction-icon" :class="item.type === 'income' ? 'transaction-icon--income' : 'transaction-icon--expense'">
          <span>{{ item.type === 'income' ? '+' : '-' }}</span>
        </div>
        <div class="transaction-info">
          <h3>{{ item.title }}</h3>
          <p>{{ item.category }} • {{ item.date }}</p>
        </div>
        <strong :class="item.type === 'income' ? 'amount amount--income' : 'amount amount--expense'">
          {{ item.type === 'income' ? '+' : '-' }}{{ formatCurrency(item.amount) }}
        </strong>
      </article>
    </div>
  </section>
</template>

<style scoped>
.transaction-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.1rem;
}

.transaction-icon--income {
  background: rgba(42, 157, 143, 0.15);
  color: var(--success);
}

.transaction-icon--expense {
  background: rgba(209, 73, 91, 0.12);
  color: var(--danger);
}

.transaction-info {
  flex: 1;
}

.transaction-info h3 {
  font-size: 0.98rem;
  margin-bottom: 0.2rem;
}

.transaction-info p {
  font-size: 0.85rem;
}
</style>
