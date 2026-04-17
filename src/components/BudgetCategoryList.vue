<script setup>
import { formatCurrency, formatPercent } from '../utils/currency'

defineProps({
  items: {
    type: Array,
    required: true,
  },
})

function getUsage(spent, limit) {
  return Math.round((spent / limit) * 100)
}
</script>

<template>
  <section class="panel">
    <div class="panel__header">
      <div>
        <p class="eyebrow">Budget tracker</p>
        <h2>Anggaran per kategori</h2>
      </div>
    </div>

    <div class="budget-list">
      <article v-for="item in items" :key="item.name" class="budget-item">
        <div class="budget-item__top">
          <div>
            <h3>{{ item.name }}</h3>
            <p>{{ formatCurrency(item.spent) }} dari {{ formatCurrency(item.limit) }}</p>
          </div>
          <strong>{{ formatPercent(getUsage(item.spent, item.limit)) }}</strong>
        </div>
        <div class="progress-track" aria-hidden="true">
          <span class="progress-bar" :style="{ width: `${getUsage(item.spent, item.limit)}%` }" />
        </div>
      </article>
    </div>
  </section>
</template>
