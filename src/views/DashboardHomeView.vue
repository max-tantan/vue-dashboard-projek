<script setup>
import { ref, computed } from 'vue'
import AppHeader from '../components/AppHeader.vue'
import AppHeaderAction from '../components/AppHeaderAction.vue'
import BudgetCategoryList from '../components/BudgetCategoryList.vue'
import FlowChart from '../components/FlowChart.vue'
import GoalsPanel from '../components/GoalsPanel.vue'
import Modal from '../components/Modal.vue'
import SummaryCard from '../components/SummaryCard.vue'
import TransactionForm from '../components/TransactionForm.vue'
import TransactionList from '../components/TransactionList.vue'
import {
  budgetCategories,
  dashboardSummary,
  financialGoals,
  recentTransactions,
  summaryCards,
} from '../data/dashboard'

const transactions = ref([...recentTransactions])
const showModal = ref(false)

const handleAddTransaction = (formData) => {
  const newTransaction = {
    id: Date.now(),
    ...formData,
  }
  transactions.value = [newTransaction, ...transactions.value]
  showModal.value = false
}
</script>

<template>
  <div class="dashboard-view">
    <AppHeader
      :title="`Halo, ${dashboardSummary.owner}`"
      :description="`Pantau arus kas pribadi, anggaran, dan progres target tabungan untuk ${dashboardSummary.monthLabel}.`"
    >
      <template #actions>
        <AppHeaderAction @click="showModal = true" />
      </template>
    </AppHeader>

    <section class="summary-grid">
      <SummaryCard
        v-for="card in summaryCards"
        :key="card.title"
        :title="card.title"
        :value="card.value"
        :note="card.note"
        :tone="card.tone"
      />
    </section>

    <section class="highlight-grid">
      <article class="panel panel--accent">
        <FlowChart
          :income="dashboardSummary.monthlyIncome"
          :expense="dashboardSummary.monthlyExpense"
          :savings-percent="dashboardSummary.savingProgress"
        />
      </article>

      <GoalsPanel :goals="financialGoals" />
    </section>

    <section class="content-grid">
      <BudgetCategoryList :items="budgetCategories" />
      <TransactionList :items="transactions" />
    </section>

    <Modal :show="showModal" title="Tambah Transaksi" @close="showModal = false">
      <TransactionForm @submit="handleAddTransaction" @cancel="showModal = false" />
    </Modal>
  </div>
</template>
