<script setup>
import { formatCurrency } from '../utils/currency'

defineProps({
  goals: {
    type: Array,
    required: true,
  },
})

function getProgress(saved, target) {
  return Math.round((saved / target) * 100)
}
</script>

<template>
  <section class="panel">
    <div class="panel__header">
      <div>
        <p class="eyebrow">Saving goals</p>
        <h2>Target keuangan</h2>
      </div>
    </div>

    <div class="goal-list">
      <article v-for="goal in goals" :key="goal.title" class="goal-card">
        <div class="goal-card__header">
          <div>
            <h3>{{ goal.title }}</h3>
            <p>Target selesai {{ goal.deadline }}</p>
          </div>
          <strong>{{ getProgress(goal.saved, goal.target) }}%</strong>
        </div>

        <div class="progress-track" aria-hidden="true">
          <span class="progress-bar progress-bar--soft" :style="{ width: `${getProgress(goal.saved, goal.target)}%` }" />
        </div>

        <p class="goal-card__meta">
          {{ formatCurrency(goal.saved) }} terkumpul dari {{ formatCurrency(goal.target) }}
        </p>
      </article>
    </div>
  </section>
</template>
