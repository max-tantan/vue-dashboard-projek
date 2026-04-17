<script setup>
import AppHeader from '../components/AppHeader.vue'
import BudgetCategoryList from '../components/BudgetCategoryList.vue'
import FlowChart from '../components/FlowChart.vue'
import GoalsPanel from '../components/GoalsPanel.vue'
import SummaryCard from '../components/SummaryCard.vue'
import TransactionList from '../components/TransactionList.vue'
import {
  budgetCategories,
  dashboardSummary,
  financialGoals,
  recentTransactions,
  summaryCards,
} from '../data/dashboard'
</script>

<template>
  <div class="dashboard-view">
    <AppHeader
      :title="`Halo, ${dashboardSummary.owner}`"
      :description="`Pantau arus kas pribadi, anggaran, dan progres target tabungan untuk ${dashboardSummary.monthLabel}.`"
    />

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
      <TransactionList :items="recentTransactions" />
    </section>
  </div>
</template>
