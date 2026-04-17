<script setup>
import { ref, computed } from 'vue'
import { formatCurrency, formatPercent } from '../utils/currency'
import { financialGoals } from '../data/dashboard'

const goals = ref(financialGoals.map(g => ({
  ...g,
  id: g.title.toLowerCase().replace(/\s+/g, '-')
})))

const showAddForm = ref(false)
const newGoal = ref({ title: '', target: 0, deadline: '', saved: 0 })
const deletingId = ref(null)

const totalTarget = computed(() => goals.value.reduce((sum, g) => sum + g.target, 0))
const totalSaved = computed(() => goals.value.reduce((sum, g) => sum + g.saved, 0))
const totalRemaining = computed(() => totalTarget.value - totalSaved.value)
const overallProgress = computed(() => Math.round((totalSaved.value / totalTarget.value) * 100))

const getProgress = (saved, target) => Math.round((saved / target) * 100)

const addGoal = () => {
  if (newGoal.value.title && newGoal.value.target > 0) {
    goals.value.push({
      ...newGoal.value,
      id: newGoal.value.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now()
    })
    newGoal.value = { title: '', target: 0, deadline: '', saved: 0 }
    showAddForm.value = false
  }
}

const confirmDelete = (id) => {
  deletingId.value = id
}

const cancelDelete = () => {
  deletingId.value = null
}

const executeDelete = (id) => {
  goals.value = goals.value.filter(g => g.id !== id)
  deletingId.value = null
}

const getDaysRemaining = (deadline) => {
  if (!deadline) return null
  const deadlineDate = new Date(deadline)
  const today = new Date()
  const diffTime = deadlineDate - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays > 0 ? diffDays : 0
}

const getUrgencyClass = (deadline, progress) => {
  const days = getDaysRemaining(deadline)
  if (!days) return ''
  if (days <= 30 && progress < 100) return 'urgent'
  if (days <= 60 && progress < 50) return 'warning'
  return ''
}
</script>

<template>
  <div class="view-container">
    <div class="page-header">
      <div>
        <p class="eyebrow">Manajemen Keuangan</p>
        <h1>Target Keuangan</h1>
        <p class="page-description">Capai tujuan finansial Anda dengan perencanaan yang tepat</p>
      </div>
      <button class="add-button" @click="showAddForm = !showAddForm">
        <span v-if="!showAddForm">+ Tambah Target</span>
        <span v-else>Tutup</span>
      </button>
    </div>

    <Transition name="form">
      <div v-if="showAddForm" class="add-form panel">
        <h3>Tambah Target Baru</h3>
        <div class="form-grid">
          <div class="form-field">
            <label>Nama Target</label>
            <input v-model="newGoal.title" type="text" placeholder="Contoh: Dana Darurat" />
          </div>
          <div class="form-field">
            <label>Target Nominal</label>
            <input v-model.number="newGoal.target" type="number" placeholder="10000000" />
          </div>
          <div class="form-field">
            <label>Sudah Terkumpul</label>
            <input v-model.number="newGoal.saved" type="number" placeholder="0" />
          </div>
          <div class="form-field">
            <label>Target Selesai</label>
            <input v-model="newGoal.deadline" type="text" placeholder="Desember 2026" />
          </div>
        </div>
        <div class="form-actions">
          <button class="button button--ghost" @click="showAddForm = false">Batal</button>
          <button class="button button--primary" @click="addGoal">Simpan</button>
        </div>
      </div>
    </Transition>

    <div class="overview-card panel">
      <div class="overview-card__content">
        <div class="overview-stat">
          <span class="overview-label">Total Target</span>
          <strong class="overview-value">{{ formatCurrency(totalTarget) }}</strong>
        </div>
        <div class="overview-stat">
          <span class="overview-label">Total Terkumpul</span>
          <strong class="overview-value overview-value--success">{{ formatCurrency(totalSaved) }}</strong>
        </div>
        <div class="overview-stat">
          <span class="overview-label">Sisa Dana</span>
          <strong class="overview-value overview-value--warning">{{ formatCurrency(totalRemaining) }}</strong>
        </div>
        <div class="overview-stat overview-stat--progress">
          <span class="overview-label">Progress Keseluruhan</span>
          <strong class="overview-value">{{ formatPercent(overallProgress) }}</strong>
          <div class="progress-track">
            <span class="progress-bar progress-bar--soft" :style="{ width: `${overallProgress}%` }" />
          </div>
        </div>
      </div>
    </div>

    <TransitionGroup name="card" tag="div" class="goals-grid">
      <article 
        v-for="goal in goals" 
        :key="goal.id" 
        class="goal-card panel"
        :class="getUrgencyClass(goal.deadline, getProgress(goal.saved, goal.target))"
      >
        <div class="goal-card__header">
          <div class="goal-title-section">
            <h3>{{ goal.title }}</h3>
            <span class="goal-deadline" v-if="goal.deadline">
              Target {{ goal.deadline }}
              <span v-if="getDaysRemaining(goal.deadline) > 0" class="days-remaining">
                ({{ getDaysRemaining(goal.deadline) }} hari lagi)
              </span>
              <span v-else-if="getDaysRemaining(goal.deadline) === 0" class="days-remaining days-remaining--urgent">
                (Hari ini!)
              </span>
              <span v-else class="days-remaining days-remaining--passed">
                (Terlewat)
              </span>
            </span>
          </div>
          <button class="delete-button" @click="confirmDelete(goal.id)">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z"/>
            </svg>
          </button>
        </div>

        <Transition name="progress">
          <div class="progress-track">
            <span 
              class="progress-bar progress-bar--soft" 
              :style="{ width: `${Math.min(getProgress(goal.saved, goal.target), 100)}%` }"
            />
          </div>
        </Transition>

        <div class="goal-card__meta">
          <div class="meta-item">
            <span class="meta-label">Tersimpan</span>
            <strong class="meta-value meta-value--saved">{{ formatCurrency(goal.saved) }}</strong>
          </div>
          <div class="meta-item meta-item--center">
            <span class="meta-label">Progress</span>
            <strong class="meta-value">{{ getProgress(goal.saved, goal.target) }}%</strong>
          </div>
          <div class="meta-item meta-item--right">
            <span class="meta-label">Target</span>
            <strong class="meta-value">{{ formatCurrency(goal.target) }}</strong>
          </div>
        </div>

        <div class="goal-card__remaining">
          <span>Masih butuh</span>
          <strong>{{ formatCurrency(goal.target - goal.saved) }}</strong>
        </div>

        <Transition name="fade">
          <div v-if="deletingId === goal.id" class="delete-confirm">
            <p>Hapus target ini?</p>
            <div class="delete-actions">
              <button class="button button--ghost button--small" @click="cancelDelete">Batal</button>
              <button class="button button--danger button--small" @click="executeDelete(goal.id)">Hapus</button>
            </div>
          </div>
        </Transition>
      </article>
    </TransitionGroup>

    <div v-if="goals.length === 0" class="empty-state panel">
      <div class="empty-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      </div>
      <h3>Belum Ada Target</h3>
      <p>Mulai tambahkan target keuangan Anda untuk melacak progress menabung.</p>
      <button class="button button--primary" @click="showAddForm = true">Tambah Target Pertama</button>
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
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.page-header h1 {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  margin: 0.5rem 0;
}

.page-description {
  color: var(--text-soft);
  font-size: 1rem;
}

.add-button {
  padding: 0.85rem 1.5rem;
  border-radius: 999px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #ef8354, #d1495b);
  white-space: nowrap;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.add-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(239, 131, 84, 0.3);
}

.add-form {
  padding: 1.5rem;
}

.add-form h3 {
  margin-bottom: 1.25rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-field label {
  font-size: 0.88rem;
  color: var(--text-soft);
}

.form-field input {
  padding: 0.75rem 1rem;
  border-radius: 0.8rem;
  border: 1px solid var(--line);
  font-size: 0.95rem;
  background: var(--bg-page);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-field input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(239, 131, 84, 0.15);
}

.form-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
}

.button {
  padding: 0.75rem 1.25rem;
  border-radius: 999px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.button--primary {
  color: #fff;
  background: linear-gradient(135deg, #ef8354, #d1495b);
}

.button--primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(239, 131, 84, 0.3);
}

.button--ghost {
  background: rgba(20, 33, 61, 0.08);
}

.button--ghost:hover {
  background: rgba(20, 33, 61, 0.12);
}

.button--danger {
  color: #fff;
  background: var(--danger);
}

.button--danger:hover {
  background: #b83a4a;
}

.button--small {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
}

.overview-card {
  padding: 1.5rem;
}

.overview-card__content {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.overview-stat {
  display: flex;
  flex-direction: column;
}

.overview-label {
  color: var(--text-soft);
  font-size: 0.88rem;
  margin-bottom: 0.3rem;
}

.overview-value {
  font-size: 1.2rem;
}

.overview-value--success {
  color: var(--success);
}

.overview-value--warning {
  color: var(--warning);
}

.overview-stat--progress .progress-track {
  margin-top: 0.5rem;
}

.goals-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.goal-card {
  padding: 1.5rem;
  border-left: 4px solid var(--success);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  overflow: hidden;
}

.goal-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(71, 85, 105, 0.15);
}

.goal-card.warning {
  border-left-color: var(--warning);
}

.goal-card.urgent {
  border-left-color: var(--danger);
}

.goal-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.25rem;
}

.goal-title-section h3 {
  font-size: 1.15rem;
  margin-bottom: 0.35rem;
}

.goal-deadline {
  font-size: 0.85rem;
  color: var(--text-soft);
}

.days-remaining {
  color: var(--text-soft);
}

.days-remaining--urgent {
  color: var(--danger);
  font-weight: 600;
}

.days-remaining--passed {
  color: var(--danger);
}

.delete-button {
  padding: 0.4rem;
  border-radius: 0.5rem;
  color: var(--text-soft);
  background: transparent;
  transition: all 0.2s ease;
}

.delete-button:hover {
  background: rgba(209, 73, 91, 0.1);
  color: var(--danger);
}

.goal-card__meta {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 1rem;
  margin-top: 1.25rem;
}

.meta-item {
  display: flex;
  flex-direction: column;
}

.meta-item--center {
  text-align: center;
}

.meta-item--right {
  text-align: right;
}

.meta-label {
  color: var(--text-soft);
  font-size: 0.78rem;
  margin-bottom: 0.2rem;
}

.meta-value {
  font-size: 1rem;
}

.meta-value--saved {
  color: var(--success);
}

.goal-card__remaining {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px dashed var(--line);
  font-size: 0.9rem;
}

.goal-card__remaining strong {
  color: var(--accent);
}

.delete-confirm {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(4px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  border-radius: inherit;
}

.delete-confirm p {
  font-weight: 600;
  font-size: 1rem;
}

.delete-actions {
  display: flex;
  gap: 0.5rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 3rem;
}

.empty-icon {
  color: var(--text-soft);
  margin-bottom: 1rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.empty-state h3 {
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: var(--text-soft);
  margin-bottom: 1.5rem;
  max-width: 300px;
}

.form-enter-active,
.form-leave-active {
  transition: all 0.3s ease;
}

.form-enter-from,
.form-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.card-enter-active {
  transition: all 0.4s ease;
}

.card-leave-active {
  transition: all 0.3s ease;
}

.card-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.card-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.card-move {
  transition: transform 0.4s ease;
}

.progress-enter-active {
  transition: width 0.8s ease-out;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 1080px) {
  .overview-card__content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 1rem;
  }
  
  .goals-grid,
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .overview-card__content {
    grid-template-columns: 1fr;
  }
}
</style>
