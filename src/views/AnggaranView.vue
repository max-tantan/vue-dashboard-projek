<script setup>
import { ref, computed } from 'vue'
import { formatCurrency, formatPercent } from '../utils/currency'
import { budgetCategories } from '../data/dashboard'

const budgets = ref(budgetCategories.map(b => ({
  ...b,
  id: b.name.toLowerCase().replace(/\s+/g, '-')
})))

const editingId = ref(null)
const editForm = ref({ spent: 0, limit: 0 })

const totalBudget = computed(() => budgets.value.reduce((sum, b) => sum + b.limit, 0))
const totalSpent = computed(() => budgets.value.reduce((sum, b) => sum + b.spent, 0))
const totalRemaining = computed(() => totalBudget.value - totalSpent.value)
const overallUsage = computed(() => Math.round((totalSpent.value / totalBudget.value) * 100))

const startEdit = (budget) => {
  editingId.value = budget.id
  editForm.value = { spent: budget.spent, limit: budget.limit }
}

const saveEdit = (budget) => {
  budget.spent = Number(editForm.value.spent)
  budget.limit = Number(editForm.value.limit)
  editingId.value = null
}

const cancelEdit = () => {
  editingId.value = null
}

const getUsage = (spent, limit) => Math.round((spent / limit) * 100)

const getStatusClass = (spent, limit) => {
  const usage = getUsage(spent, limit)
  if (usage >= 100) return 'danger'
  if (usage >= 80) return 'warning'
  return 'good'
}
</script>

<template>
  <div class="view-container">
    <div class="page-header">
      <div>
        <p class="eyebrow">Manajemen Keuangan</p>
        <h1>Pengaturan Anggaran</h1>
        <p class="page-description">Kelola batas pengeluaran per kategori</p>
      </div>
    </div>

    <div class="overview-card panel">
      <div class="overview-card__content">
        <div class="overview-item">
          <span class="overview-label">Total Anggaran</span>
          <strong class="overview-value">{{ formatCurrency(totalBudget) }}</strong>
        </div>
        <div class="overview-item">
          <span class="overview-label">Terpakai</span>
          <strong class="overview-value overview-value--expense">{{ formatCurrency(totalSpent) }}</strong>
        </div>
        <div class="overview-item">
          <span class="overview-label">Sisa</span>
          <strong class="overview-value overview-value--success">{{ formatCurrency(totalRemaining) }}</strong>
        </div>
        <div class="overview-item overview-item--progress">
          <span class="overview-label">Penggunaan Keseluruhan</span>
          <strong class="overview-value">{{ formatPercent(overallUsage) }}</strong>
          <div class="progress-track" style="margin-top: 0.5rem;">
            <span 
              class="progress-bar" 
              :style="{ width: `${overallUsage}%` }"
              :class="{ 'progress-bar--warning': overallUsage >= 80, 'progress-bar--danger': overallUsage >= 100 }"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="budget-grid">
      <article 
        v-for="budget in budgets" 
        :key="budget.id" 
        class="budget-card panel"
        :class="`budget-card--${getStatusClass(budget.spent, budget.limit)}`"
      >
        <div class="budget-card__header">
          <h3>{{ budget.name }}</h3>
          <span class="budget-status" :class="`budget-status--${getStatusClass(budget.spent, budget.limit)}`">
            {{ getUsage(budget.spent, budget.limit) >= 100 ? 'Melebihi' : getUsage(budget.spent, budget.limit) >= 80 ? 'Hampir Penuh' : ' Aman' }}
          </span>
        </div>

        <template v-if="editingId === budget.id">
          <div class="edit-form">
            <div class="edit-field">
              <label>Terpakai</label>
              <input v-model.number="editForm.spent" type="number" />
            </div>
            <div class="edit-field">
              <label>Batas</label>
              <input v-model.number="editForm.limit" type="number" />
            </div>
            <div class="edit-actions">
              <button class="button button--ghost" @click="cancelEdit">Batal</button>
              <button class="button button--primary" @click="saveEdit(budget)">Simpan</button>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="budget-card__amounts">
            <div>
              <span class="amount-label">Terpakai</span>
              <strong class="amount-value">{{ formatCurrency(budget.spent) }}</strong>
            </div>
            <div>
              <span class="amount-label">Batas</span>
              <strong class="amount-value">{{ formatCurrency(budget.limit) }}</strong>
            </div>
          </div>

          <div class="progress-track">
            <span 
              class="progress-bar" 
              :style="{ width: `${Math.min(getUsage(budget.spent, budget.limit), 100)}%` }"
              :class="{ 'progress-bar--warning': getUsage(budget.spent, budget.limit) >= 80, 'progress-bar--danger': getUsage(budget.spent, budget.limit) >= 100 }"
            />
          </div>

          <div class="budget-card__footer">
            <span class="remaining">{{ formatCurrency(budget.limit - budget.spent) }} tersisa</span>
            <button class="edit-button" @click="startEdit(budget)">Edit</button>
          </div>
        </template>
      </article>
    </div>
  </div>
</template>

<style scoped>
.view-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.page-header {
  margin-bottom: 0.5rem;
}

.page-header h1 {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  margin: 0.5rem 0;
}

.page-description {
  color: var(--text-soft);
  font-size: 1rem;
}

.overview-card {
  padding: 1.5rem;
}

.overview-card__content {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.overview-item {
  display: flex;
  flex-direction: column;
}

.overview-item--progress {
  grid-column: span 1;
}

.overview-label {
  color: var(--text-soft);
  font-size: 0.88rem;
  margin-bottom: 0.3rem;
}

.overview-value {
  font-size: 1.2rem;
}

.overview-value--expense {
  color: var(--danger);
}

.overview-value--success {
  color: var(--success);
}

.budget-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.budget-card {
  padding: 1.5rem;
  border-left: 4px solid var(--success);
}

.budget-card--warning {
  border-left-color: var(--warning);
}

.budget-card--danger {
  border-left-color: var(--danger);
}

.budget-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.budget-card__header h3 {
  font-size: 1.1rem;
}

.budget-status {
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}

.budget-status--good {
  background: rgba(42, 157, 143, 0.15);
  color: var(--success);
}

.budget-status--warning {
  background: rgba(244, 162, 97, 0.2);
  color: #b86a1c;
}

.budget-status--danger {
  background: rgba(209, 73, 91, 0.15);
  color: var(--danger);
}

.budget-card__amounts {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.amount-label {
  display: block;
  color: var(--text-soft);
  font-size: 0.82rem;
  margin-bottom: 0.25rem;
}

.amount-value {
  font-size: 1.05rem;
}

.budget-card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
}

.remaining {
  color: var(--text-soft);
  font-size: 0.9rem;
}

.edit-button {
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  background: rgba(20, 33, 61, 0.08);
  transition: background 0.2s;
}

.edit-button:hover {
  background: rgba(20, 33, 61, 0.15);
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.edit-field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.edit-field label {
  font-size: 0.85rem;
  color: var(--text-soft);
}

.edit-field input {
  padding: 0.6rem 0.8rem;
  border-radius: 0.6rem;
  border: 1px solid var(--line);
  font-size: 0.95rem;
}

.edit-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 0.5rem;
}

.button {
  padding: 0.6rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.85rem;
}

.button--primary {
  color: #fff;
  background: linear-gradient(135deg, #ef8354, #d1495b);
}

.button--ghost {
  background: rgba(20, 33, 61, 0.08);
}

.progress-bar--warning {
  background: linear-gradient(90deg, #f4a261, #e76f51);
}

.progress-bar--danger {
  background: linear-gradient(90deg, #d1495b, #c1121f);
}

@media (max-width: 1080px) {
  .overview-card__content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .budget-grid {
    grid-template-columns: 1fr;
  }
  
  .overview-card__content {
    grid-template-columns: 1fr;
  }
}
</style>
