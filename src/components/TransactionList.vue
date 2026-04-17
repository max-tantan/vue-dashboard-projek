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
        <h2>Transaksi terbaru</h2>
      </div>
      <a href="#" class="text-link">Lihat semua</a>
    </div>

    <div class="transaction-list">
      <article v-for="item in items" :key="item.id" class="transaction-item">
        <div>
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
