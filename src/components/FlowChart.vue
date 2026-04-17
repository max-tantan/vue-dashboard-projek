<script setup>
import { computed } from 'vue'
import { formatCurrency } from '../utils/currency'

const props = defineProps({
  income: { type: Number, required: true },
  expense: { type: Number, required: true },
  savingsPercent: { type: Number, default: 0 },
})

const balance = computed(() => props.income - props.expense)
const maxValue = computed(() => Math.max(props.income, props.expense) * 1.2)

const incomeHeight = computed(() => (props.income / maxValue.value) * 100)
const expenseHeight = computed(() => (props.expense / maxValue.value) * 100)
const balanceHeight = computed(() => (Math.max(balance.value, 0) / maxValue.value) * 100)

const balancePercent = computed(() => {
  if (props.income === 0) return 0
  return Math.round((balance.value / props.income) * 100)
})

const weekData = [
  { label: 'Minggu 1', income: 3500000, expense: 1200000 },
  { label: 'Minggu 2', income: 0, expense: 1800000 },
  { label: 'Minggu 3', income: 2500000, expense: 980000 },
  { label: 'Minggu 4', income: 1700000, expense: 1000000 },
]

const maxWeekValue = computed(() => Math.max(...weekData.map(w => Math.max(w.income, w.expense))) * 1.2)
</script>

<template>
  <div class="chart-widget">
    <div class="chart-header">
      <h3>Arus Kas April 2026</h3>
      <span class="chart-badge" :class="balancePercent >= 0 ? 'positive' : 'negative'">
        {{ balancePercent >= 0 ? '+' : '' }}{{ balancePercent }}%
      </span>
    </div>

    <div class="chart-main">
      <div class="bar-group">
        <div class="bar-container">
          <span class="bar-value">{{ formatCurrency(income) }}</span>
          <div class="bar-track">
            <div class="bar bar--income" :style="{ height: `${incomeHeight}%` }"></div>
          </div>
          <span class="bar-label">Pemasukan</span>
        </div>
        <div class="bar-container">
          <span class="bar-value">{{ formatCurrency(expense) }}</span>
          <div class="bar-track">
            <div class="bar bar--expense" :style="{ height: `${expenseHeight}%` }"></div>
          </div>
          <span class="bar-label">Pengeluaran</span>
        </div>
        <div class="bar-container">
          <span class="bar-value">{{ formatCurrency(balance) }}</span>
          <div class="bar-track">
            <div class="bar bar--balance" :style="{ height: `${balanceHeight}%` }"></div>
          </div>
          <span class="bar-label">Saldo</span>
        </div>
      </div>

      <div class="chart-summary">
        <div class="summary-item">
          <span class="summary-dot summary-dot--income"></span>
          <span class="summary-text">Pemasukan</span>
          <strong>{{ formatCurrency(income) }}</strong>
        </div>
        <div class="summary-item">
          <span class="summary-dot summary-dot--expense"></span>
          <span class="summary-text">Pengeluaran</span>
          <strong class="text-danger">{{ formatCurrency(expense) }}</strong>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-item summary-item--total">
          <span class="summary-text">Saldo Bersih</span>
          <strong :class="balance >= 0 ? 'text-success' : 'text-danger'">{{ formatCurrency(balance) }}</strong>
        </div>
      </div>
    </div>

    <div class="chart-weekly">
      <h4>Ringkasan Mingguan</h4>
      <div class="weekly-bars">
        <div v-for="week in weekData" :key="week.label" class="weekly-item">
          <div class="weekly-bar-container">
            <div class="weekly-bar-track">
              <div 
                class="weekly-bar weekly-bar--income" 
                :style="{ height: `${(week.income / maxWeekValue) * 100}%` }"
              ></div>
              <div 
                class="weekly-bar weekly-bar--expense" 
                :style="{ height: `${(week.expense / maxWeekValue) * 100}%` }"
              ></div>
            </div>
          </div>
          <span class="weekly-label">{{ week.label }}</span>
        </div>
      </div>
      <div class="weekly-legend">
        <span><span class="legend-dot legend-dot--income"></span> Pemasukan</span>
        <span><span class="legend-dot legend-dot--expense"></span> Pengeluaran</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chart-widget {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-header h3 {
  font-size: 1.1rem;
}

.chart-badge {
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
}

.chart-badge.positive {
  background: rgba(42, 157, 143, 0.15);
  color: var(--success);
}

.chart-badge.negative {
  background: rgba(209, 73, 91, 0.15);
  color: var(--danger);
}

.chart-main {
  display: flex;
  gap: 2rem;
  align-items: flex-end;
}

.bar-group {
  display: flex;
  gap: 1.5rem;
  flex: 1;
  justify-content: center;
}

.bar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.bar-value {
  font-size: 0.78rem;
  color: var(--text-soft);
  white-space: nowrap;
}

.bar-track {
  width: 48px;
  height: 120px;
  background: rgba(20, 33, 61, 0.06);
  border-radius: 0.5rem;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  position: relative;
}

.bar {
  width: 100%;
  border-radius: 0.5rem 0.5rem 0 0;
  transition: height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: absolute;
  bottom: 0;
}

.bar--income {
  background: linear-gradient(180deg, #2a9d8f, #8dd3c7);
}

.bar--expense {
  background: linear-gradient(180deg, #d1495b, #f4a261);
}

.bar--balance {
  background: linear-gradient(180deg, #ef8354, #ffd166);
}

.bar-label {
  font-size: 0.75rem;
  color: var(--text-soft);
  font-weight: 600;
}

.chart-summary {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1rem;
  background: rgba(20, 33, 61, 0.04);
  border-radius: 1rem;
  min-width: 180px;
}

.summary-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.88rem;
}

.summary-item--total {
  font-weight: 600;
}

.summary-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.summary-dot--income {
  background: var(--success);
}

.summary-dot--expense {
  background: var(--danger);
}

.summary-text {
  flex: 1;
  color: var(--text-soft);
}

.summary-divider {
  height: 1px;
  background: var(--line);
  margin: 0.25rem 0;
}

.text-success {
  color: var(--success);
}

.text-danger {
  color: var(--danger);
}

.chart-weekly {
  border-top: 1px solid var(--line);
  padding-top: 1.25rem;
}

.chart-weekly h4 {
  font-size: 0.95rem;
  margin-bottom: 1rem;
  color: var(--text-soft);
}

.weekly-bars {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
}

.weekly-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
}

.weekly-bar-container {
  width: 100%;
  height: 60px;
  display: flex;
  justify-content: center;
}

.weekly-bar-track {
  width: 32px;
  display: flex;
  gap: 4px;
  align-items: flex-end;
}

.weekly-bar {
  width: 12px;
  border-radius: 4px 4px 0 0;
  transition: height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.weekly-bar--income {
  background: var(--success);
}

.weekly-bar--expense {
  background: var(--danger);
}

.weekly-label {
  font-size: 0.7rem;
  color: var(--text-soft);
}

.weekly-legend {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1rem;
  font-size: 0.78rem;
  color: var(--text-soft);
}

.weekly-legend span {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}

.legend-dot--income {
  background: var(--success);
}

.legend-dot--expense {
  background: var(--danger);
}

@media (max-width: 480px) {
  .chart-main {
    flex-direction: column;
    align-items: stretch;
  }
  
  .bar-group {
    justify-content: space-around;
  }
  
  .chart-summary {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: space-between;
  }
  
  .summary-divider {
    display: none;
  }
}
</style>
