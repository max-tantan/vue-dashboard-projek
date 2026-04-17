<script setup>
import { formatCurrency } from '../utils/currency'

defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
    required: true,
  },
  note: {
    type: String,
    required: true,
  },
  tone: {
    type: String,
    default: 'primary',
  },
})
</script>

<template>
  <article class="summary-card" :class="`summary-card--${tone}`">
    <p class="summary-card__label">{{ title }}</p>
    <strong class="summary-card__value">{{ formatCurrency(value) }}</strong>
    <p class="summary-card__note">{{ note }}</p>
  </article>
</template>
