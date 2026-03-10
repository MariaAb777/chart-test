<template>
  <div class="container chart-page">
    <h1 class="page-title">Круговая диаграмма</h1>

    <div class="chart-layout">
      <section class="list-panel">
        <ul class="segment-list">
          <li
            v-for="item in items"
            :key="item.id"
            class="segment-list__item"
          >
            <span class="segment-list__name">{{ item.name }}</span>
            <span class="segment-list__pct">{{ sectorPercent(item) }}</span>
            <span class="segment-list__color" :style="{ background: item.color }" />
            <div class="segment-list__actions">
              <button
                type="button"
                class="btn-icon"
                title="Редактировать"
                @click="openEdit(item)"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button
                type="button"
                class="btn-icon btn-icon--danger"
                title="Удалить"
                @click="openDeleteConfirm(item)"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
          </li>
        </ul>
        <button type="button" class="btn btn--primary btn--block" @click="openAdd">
          Добавить сектор
        </button>
      </section>

      <section class="chart-panel">
        <h2 class="chart-panel__title">Круговая диаграмма</h2>
        <div class="chart-wrap" :key="chartKey">
          <PieChart :data="chartData" :options="chartOptions" />
        </div>
      </section>
    </div>

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="modalOpen" class="modal-backdrop" @click.self="closeModal">
          <div class="modal" @click.stop>
            <h2 class="modal__title">{{ editingId !== null ? 'Редактирование сектора' : 'Добавление сектора' }}</h2>
            <form class="modal__form" @submit.prevent="submit">
              <div class="form__row">
                <label class="form__label">Наименование</label>
                <input
                  v-model="form.name"
                  type="text"
                  class="form__input"
                  placeholder="Сектор-1"
                  required
                />
              </div>
              <div class="form__row">
                <label class="form__label">Значение</label>
                <input
                  v-model.number="form.value"
                  type="number"
                  class="form__input"
                  min="0"
                  step="0.01"
                  placeholder="25"
                  required
                />
              </div>
              <div class="form__row">
                <label class="form__label">Цвет</label>
                <div class="color-field">
                  <div class="color-picker-trigger" @click="showColorPicker = !showColorPicker">
                    <span class="color-swatch" :style="{ background: form.color }" />
                    <span class="color-hex">{{ form.color }}</span>
                    <span class="color-arrow">▼</span>
                  </div>
                  <div
                    v-if="showColorPicker"
                    ref="colorPickerPopoverRef"
                    class="color-picker-popover"
                  >
                    <Sketch
                      :model-value="form.color"
                      @update:model-value="onColorUpdate"
                    />
                    <div class="color-picker-hex">
                      <label>HEX</label>
                      <input
                        v-model="form.color"
                        type="text"
                        class="form__input form__input--hex"
                        placeholder="#4F46E5"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <button type="submit" class="btn btn--primary btn--block modal__submit">
                {{ editingId !== null ? 'Сохранить' : 'Добавить сектор' }}
              </button>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="deleteConfirmItem" class="modal-backdrop" @click.self="deleteConfirmItem = null">
          <div class="modal modal--sm" @click.stop>
            <h2 class="modal__title">Удалить сектор?</h2>
            <p class="modal__text">«{{ deleteConfirmItem?.name }}» будет удалён.</p>
            <div class="modal__actions">
              <button type="button" class="btn btn--secondary" @click="deleteConfirmItem = null">
                Отмена
              </button>
              <button type="button" class="btn btn--danger" @click="confirmRemove">
                Удалить
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Pie } from 'vue-chartjs'
import { Sketch } from '@lk77/vue3-color'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const PieChart = Pie

const modalOpen = ref(false)
const deleteConfirmItem = ref(null)
const showColorPicker = ref(false)
const colorPickerPopoverRef = ref(null)
const chartKey = ref(0)

const items = ref([
  { id: 1, name: 'Сектор-1', value: 25, color: '#4FC3F7' },
  { id: 2, name: 'Сектор-2', value: 25, color: '#FFD54F' },
  { id: 3, name: 'Сектор-3', value: 25, color: '#F06292' }
])

const editingId = ref(null)

const form = ref({
  name: '',
  value: 0,
  color: '#4F46E5'
})

const total = computed(() => items.value.reduce((s, i) => s + i.value, 0))

function sectorPercent(item) {
  const t = total.value
  return t ? Math.round((item.value / t) * 100) + '%' : '0%'
}

const chartData = computed(() => {
  const labels = items.value.map((i) => i.name)
  const data = items.value.map((i) => i.value)
  const backgroundColor = items.value.map((i) => i.color)
  return {
    labels: labels.length ? labels : ['Нет данных'],
    datasets: [
      {
        data: data.length ? data : [1],
        backgroundColor: backgroundColor.length ? backgroundColor : ['#e5e7eb'],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  }
})

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      position: 'bottom'
    },
    tooltip: {
      callbacks: {
        label(ctx) {
          const t = ctx.dataset.data.reduce((a, b) => a + b, 0)
          const pct = t ? ((ctx.raw / t) * 100).toFixed(1) : 0
          return `${ctx.label}: ${ctx.raw} (${pct}%)`
        }
      }
    }
  }
})

function generateId() {
  return Math.max(0, ...items.value.map((i) => i.id)) + 1
}

function openAdd() {
  editingId.value = null
  form.value = { name: '', value: 0, color: '#4F46E5' }
  showColorPicker.value = false
  modalOpen.value = true
}

function openEdit(item) {
  editingId.value = item.id
  form.value = { name: item.name, value: item.value, color: item.color }
  showColorPicker.value = false
  modalOpen.value = true
}

function openDeleteConfirm(item) {
  deleteConfirmItem.value = item
}

function confirmRemove() {
  if (deleteConfirmItem.value) {
    removeItem(deleteConfirmItem.value.id)
    deleteConfirmItem.value = null
  }
}

function closeModal() {
  modalOpen.value = false
  showColorPicker.value = false
}

function submit() {
  const name = form.value.name.trim()
  const value = Number(form.value.value)
  const color = form.value.color || '#6b7280'
  if (!name || value < 0) return

  if (editingId.value !== null) {
    const idx = items.value.findIndex((i) => i.id === editingId.value)
    if (idx !== -1) {
      items.value[idx] = { id: editingId.value, name, value, color }
    }
  } else {
    items.value.push({ id: generateId(), name, value, color })
  }
  closeModal()
  chartKey.value++
}

function removeItem(id) {
  items.value = items.value.filter((i) => i.id !== id)
  if (editingId.value === id) closeModal()
  chartKey.value++
}

function onColorUpdate(c) {
  const hex = typeof c === 'string' ? c : (c && c.hex) || form.value.color
  if (hex) form.value.color = hex
}

function onClickOutside(e) {
  if (
    showColorPicker.value &&
    colorPickerPopoverRef.value &&
    !colorPickerPopoverRef.value.contains(e.target) &&
    !e.target.closest('.color-picker-trigger')
  ) {
    showColorPicker.value = false
  }
}
onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>

<style scoped>
.chart-page {
  padding-bottom: 2rem;
}

.chart-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 2rem;
  align-items: start;
}

@media (max-width: 900px) {
  .chart-layout {
    grid-template-columns: 1fr;
  }
}

.list-panel {
  background: #fff;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.segment-list {
  list-style: none;
  margin-bottom: 1rem;
}

.segment-list__item {
  display: flex;
  align-items: center;
  gap: 0.5rem 0.75rem;
  padding: 0.6rem 0.75rem;
  margin-bottom: 0.5rem;
  background: #f9fafb;
  border-radius: 8px;
  flex-wrap: wrap;
}

.segment-list__name {
  flex: 1;
  min-width: 0;
  font-size: 0.9375rem;
  color: #374151;
}

.segment-list__pct {
  font-size: 0.875rem;
  color: #6b7280;
}

.segment-list__color {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}

.segment-list__actions {
  display: flex;
  gap: 0.25rem;
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  color: #6b7280;
  transition: background 0.2s, color 0.2s;
}

.btn-icon svg {
  width: 18px;
  height: 18px;
}

.btn-icon:hover {
  background: #e5e7eb;
  color: #374151;
}

.btn-icon--danger:hover {
  background: #fee2e2;
  color: #dc2626;
}

.btn--block {
  width: 100%;
}

.chart-panel {
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.chart-panel__title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 1rem;
}

.chart-wrap {
  position: relative;
  width: 100%;
  max-width: 320px;
  height: 320px;
  margin: 0 auto;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
}

.modal {
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  max-width: 420px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
}

.modal--sm {
  max-width: 360px;
}

.modal__text {
  margin-bottom: 1.25rem;
  color: #6b7280;
  font-size: 0.9375rem;
}

.modal__actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal,
.modal-leave-active .modal {
  transition: transform 0.2s ease;
}

.modal-enter-from .modal,
.modal-leave-to .modal {
  transform: scale(0.95);
}

.modal__title {
  font-size: 1.15rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 1.25rem;
}

.modal__form {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.modal__submit {
  margin-top: 1.25rem;
}

.form__row {
  margin-bottom: 1rem;
}

.form__label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.35rem;
}

.form__input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.9375rem;
}

.form__input:focus {
  outline: none;
  border-color: #2196F3;
  box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.2);
}

.color-field {
  position: relative;
}

.color-picker-trigger {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  cursor: pointer;
  background: #fff;
  min-width: 140px;
}

.color-swatch {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
}

.color-hex {
  flex: 1;
  font-size: 0.875rem;
  color: #374151;
  text-align: left;
}

.color-arrow {
  font-size: 0.7rem;
  color: #6b7280;
}

.color-picker-popover {
  position: absolute;
  z-index: 50;
  top: 100%;
  left: 0;
  margin-top: 4px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}

.color-picker-hex {
  padding: 0.5rem 0.75rem;
  border-top: 1px solid #e5e7eb;
}

.color-picker-hex label {
  display: block;
  font-size: 0.75rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.form__input--hex {
  font-family: ui-monospace, monospace;
}

.btn {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: background 0.2s, color 0.2s;
}

.btn--primary {
  background: #2196F3;
  color: #fff;
}

.btn--primary:hover {
  background: #1976D2;
}

.btn--secondary {
  background: #e5e7eb;
  color: #374151;
}

.btn--secondary:hover {
  background: #d1d5db;
}

.btn--danger {
  background: #dc2626;
  color: #fff;
}

.btn--danger:hover {
  background: #b91c1c;
}
</style>
