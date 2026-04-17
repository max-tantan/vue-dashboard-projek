<script setup>
import { ref, computed } from 'vue'
import { formatCurrency } from '../utils/currency'
import { allTransactions } from '../data/dashboard'

const transactions = ref([...allTransactions])
const filterType = ref('all')
const filterCategory = ref('all')
const searchQuery = ref('')

const categories = computed(() => {
  const cats = new Set(transactions.value.map(t => t.category))
  return ['all', ...cats].sort((a, b) => a === 'all' ? -1 : b === 'all' ? 1 : a.localeCompare(b))
})

const filteredTransactions = computed(() => {
  return transactions.value.filter(t => {
    const matchType = filterType.value === 'all' || t.type === filterType.value
    const matchCategory = filterCategory.value === 'all' || t.category === filterCategory.value
    const matchSearch = t.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchType && matchCategory && matchSearch
  })
})

const totalIncome = computed(() => 
  filteredTransactions.value
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
)

const totalExpense = computed(() => 
  filteredTransactions.value
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
)

const setFilter = (type) => {
  filterType.value = type
}
</script>

<template>
  <div class="view-container">
    <div class="page-header">
      <div>
        <p class="eyebrow">Manajemen Keuangan</p>
        <h1>Riwayat Transaksi</h1>
        <p class="page-description">Pantau semua pemasukan dan pengeluaran Anda</p>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-card stat-card--income">
        <span class="stat-card__label">Total Pemasukan</span>
        <strong class="stat-card__value">{{ formatCurrency(totalIncome) }}</strong>
      </div>
      <div class="stat-card stat-card--expense">
        <span class="stat-card__label">Total Pengeluaran</span>
        <strong class="stat-card__value">{{ formatCurrency(totalExpense) }}</strong>
      </div>
      <div class="stat-card stat-card--balance">
        <span class="stat-card__label">Saldo</span>
        <strong class="stat-card__value">{{ formatCurrency(totalIncome - totalExpense) }}</strong>
      </div>
    </div>

    <div class="filters-section">
      <div class="filter-group">
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Cari transaksi..." 
          class="search-input"
        />
      </div>

      <div class="filter-group">
        <label class="filter-label">Kategori:</label>
        <select v-model="filterCategory" class="filter-select">
          <option v-for="cat in categories" :key="cat" :value="cat">
            {{ cat === 'all' ? 'Semua Kategori' : cat }}
          </option>
        </select>
      </div>
    </div>

    <div class="filter-tabs">
      <button 
        class="filter-tab" 
        :class="{ active: filterType === 'all' }"
        @click="setFilter('all')"
      >
        Semua
      </button>
      <button 
        class="filter-tab filter-tab--income" 
        :class="{ active: filterType === 'income' }"
        @click="setFilter('income')"
      >
        Pemasukan
      </button>
      <button 
        class="filter-tab filter-tab--expense" 
        :class="{ active: filterType === 'expense' }"
        @click="setFilter('expense')"
      >
        Pengeluaran
      </button>
    </div>

    <div class="panel">
      <div class="panel__header">
        <h2>{{ filteredTransactions.length }} Transaksi</h2>
      </div>

      <div v-if="filteredTransactions.length === 0" class="empty-state">
        <p>Tidak ada transaksi yang sesuai dengan filter</p>
      </div>

      <div v-else class="transaction-list">
        <article v-for="item in filteredTransactions" :key="item.id" class="transaction-item">
          <div class="transaction-icon" :class="item.type === 'income' ? 'transaction-icon--income' : 'transaction-icon--expense'">
            <svg v-if="item.type === 'income'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 5v14M5 12h14"/>
            </svg>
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
    </div>
  </div>
</template>

<style scoped>
.view-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.page-header h1 {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  margin: 0.5rem 0;
}

.page-description {
  color: var(--text-soft);
  font-size: 1rem;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat-card {
  padding: 1.25rem;
  border-radius: 1.2rem;
  border: 1px solid var(--line);
  background: var(--bg-panel);
  backdrop-filter: blur(10px);
}

.stat-card__label {
  display: block;
  color: var(--text-soft);
  font-size: 0.88rem;
  margin-bottom: 0.5rem;
}

.stat-card__value {
  font-size: 1.3rem;
}

.stat-card--income .stat-card__value {
  color: var(--success);
}

.stat-card--expense .stat-card__value {
  color: var(--danger);
}

.stat-card--balance .stat-card__value {
  color: var(--text-main);
}

.filters-section {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-label {
  color: var(--text-soft);
  font-size: 0.9rem;
}

.search-input {
  padding: 0.75rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--bg-panel);
  font-size: 0.95rem;
  min-width: 220px;
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: var(--accent);
}

.filter-select {
  padding: 0.75rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--bg-panel);
  font-size: 0.95rem;
  outline: none;
  cursor: pointer;
}

.filter-tabs {
  display: flex;
  gap: 0.5rem;
}

.filter-tab {
  padding: 0.6rem 1.2rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--bg-panel);
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.filter-tab:hover {
  border-color: var(--accent);
}

.filter-tab.active {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

.filter-tab--income.active {
  background: var(--success);
  border-color: var(--success);
}

.filter-tab--expense.active {
  background: var(--danger);
  border-color: var(--danger);
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: var(--text-soft);
}

.transaction-list {
  display: flex;
  flex-direction: column;
}

.transaction-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--line);
}

.transaction-item:last-child {
  border-bottom: none;
}

.transaction-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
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

.amount {
  font-size: 0.98rem;
}

.amount--income {
  color: var(--success);
}

.amount--expense {
  color: var(--danger);
}

@media (max-width: 768px) {
  .stats-row {
    grid-template-columns: 1fr;
  }
  
  .filters-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-input {
    min-width: auto;
    width: 100%;
  }
}
</style>
