<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  transaction: { type: Object, default: null },
})

const emit = defineEmits(['submit', 'cancel'])

const form = ref({
  title: '',
  category: '',
  date: '',
  amount: 0,
  type: 'expense',
})

const categories = {
  income: ['Pemasukan', 'Pemasukan tambahan', 'Bonus', 'Freelance', 'Investasi'],
  expense: ['Kebutuhan pokok', 'Transportasi', 'Hiburan', 'Tagihan rutin', 'Kesehatan', 'Edukasi', 'Lainnya'],
}

const filteredCategories = computed(() => categories[form.value.type] || [])

const categoryOptions = computed(() => {
  return form.value.type === 'income' ? categories.income : categories.expense
})

watch(() => form.value.type, () => {
  form.value.category = ''
})

const handleSubmit = () => {
  if (!form.value.title || !form.value.category || !form.value.date || !form.value.amount) {
    return
  }
  emit('submit', { ...form.value })
  resetForm()
}

const resetForm = () => {
  form.value = {
    title: '',
    category: '',
    date: '',
    amount: 0,
    type: 'expense',
  }
}

watch(() => props.transaction, (val) => {
  if (val) {
    form.value = { ...val }
  }
}, { immediate: true })
</script>

<template>
  <form class="transaction-form" @submit.prevent="handleSubmit">
    <div class="form-group">
      <label>Tipe Transaksi</label>
      <div class="type-toggle">
        <button 
          type="button"
          class="type-btn"
          :class="{ active: form.type === 'expense', expense: form.type === 'expense' }"
          @click="form.type = 'expense'"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Pengeluaran
        </button>
        <button 
          type="button"
          class="type-btn"
          :class="{ active: form.type === 'income', income: form.type === 'income' }"
          @click="form.type = 'income'"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
          Pemasukan
        </button>
      </div>
    </div>

    <div class="form-group">
      <label for="title">Judul Transaksi</label>
      <input 
        id="title"
        v-model="form.title"
        type="text"
        placeholder="Contoh: Belanja mingguan"
        required
      />
    </div>

    <div class="form-group">
      <label for="category">Kategori</label>
      <select id="category" v-model="form.category" required>
        <option value="" disabled>Pilih kategori</option>
        <option v-for="cat in categoryOptions" :key="cat" :value="cat">{{ cat }}</option>
      </select>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="amount">Jumlah (Rp)</label>
        <input 
          id="amount"
          v-model.number="form.amount"
          type="number"
          placeholder="0"
          min="0"
          required
        />
      </div>
      <div class="form-group">
        <label for="date">Tanggal</label>
        <input 
          id="date"
          v-model="form.date"
          type="text"
          placeholder="15 Apr 2026"
          required
        />
      </div>
    </div>

    <div class="form-preview" :class="form.type">
      <span class="preview-label">Preview:</span>
      <span class="preview-amount">
        {{ form.type === 'income' ? '+' : '-' }}{{ form.amount ? new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(form.amount) : 'Rp 0' }}
      </span>
    </div>

    <div class="form-actions">
      <button type="button" class="btn btn--secondary" @click="emit('cancel')">
        Batal
      </button>
      <button type="submit" class="btn btn--primary">
        Simpan Transaksi
      </button>
    </div>
  </form>
</template>

<style scoped>
.transaction-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-main);
}

.form-group input,
.form-group select {
  padding: 0.85rem 1rem;
  border-radius: 0.85rem;
  border: 1px solid var(--line);
  font-size: 0.95rem;
  background: var(--bg-page);
  color: var(--text-main);
  transition: all 0.2s ease;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(239, 131, 84, 0.15);
}

[data-theme="dark"] .form-group input,
[data-theme="dark"] .form-group select {
  background: rgba(15, 23, 42, 0.5);
  border-color: rgba(241, 245, 249, 0.1);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.type-toggle {
  display: flex;
  gap: 0.5rem;
  padding: 0.35rem;
  background: rgba(15, 23, 42, 0.06);
  border-radius: 1rem;
}

[data-theme="dark"] .type-toggle {
  background: rgba(255, 255, 255, 0.05);
}

.type-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-soft);
  background: transparent;
  transition: all 0.25s ease;
}

.type-btn:hover {
  color: var(--text-main);
}

.type-btn.active.expense {
  background: linear-gradient(135deg, #d1495b, #ef8354);
  color: white;
  box-shadow: 0 4px 12px rgba(209, 73, 91, 0.3);
}

.type-btn.active.income {
  background: linear-gradient(135deg, #2a9d8f, #8dd3c7);
  color: white;
  box-shadow: 0 4px 12px rgba(42, 157, 143, 0.3);
}

.form-preview {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-radius: 1rem;
  background: rgba(15, 23, 42, 0.04);
}

[data-theme="dark"] .form-preview {
  background: rgba(255, 255, 255, 0.03);
}

.form-preview.expense {
  background: rgba(209, 73, 91, 0.08);
}

.form-preview.income {
  background: rgba(42, 157, 143, 0.08);
}

.preview-label {
  font-size: 0.88rem;
  color: var(--text-soft);
}

.preview-amount {
  font-size: 1.25rem;
  font-weight: 700;
}

.form-preview.expense .preview-amount {
  color: var(--danger);
}

.form-preview.income .preview-amount {
  color: var(--success);
}

.form-actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.btn {
  flex: 1;
  padding: 0.9rem 1.25rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 700;
  transition: all 0.2s ease;
}

.btn--primary {
  color: white;
  background: linear-gradient(135deg, #ef8354, #d1495b);
  box-shadow: 0 4px 12px rgba(239, 131, 84, 0.25);
}

.btn--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(239, 131, 84, 0.35);
}

.btn--secondary {
  color: var(--text-main);
  background: rgba(15, 23, 42, 0.08);
}

[data-theme="dark"] .btn--secondary {
  background: rgba(255, 255, 255, 0.08);
  color: #f1f5f9;
}

.btn--secondary:hover {
  background: rgba(15, 23, 42, 0.12);
}

[data-theme="dark"] .btn--secondary:hover {
  background: rgba(255, 255, 255, 0.12);
}
</style>
