<template>
  <div class="container">
    <h1 class="page-title">Круговой прогресс-бар</h1>

    <section class="section">
      <h2 class="section__title">Состояния (как в макете)</h2>
      <div class="progress-grid progress-grid--five">
        <div class="progress-cell">
          <CircularProgress
            :value="0"
            status="in_progress"
            type="circle"
            :size="100"
            :stroke-width="8"
          />
          <p class="progress-cell__label">0% — начальное</p>
        </div>
        <div class="progress-cell">
          <CircularProgress
            :value="25"
            status="in_progress"
            type="circle"
            :size="100"
            :stroke-width="8"
          />
          <p class="progress-cell__label">25% — in progress</p>
        </div>
        <div class="progress-cell">
          <CircularProgress
            :value="100"
            status="success"
            type="circle"
            :size="100"
            :stroke-width="8"
          />
          <p class="progress-cell__label">Success</p>
        </div>
        <div class="progress-cell">
          <CircularProgress
            :value="75"
            status="warning"
            type="circle"
            :size="100"
            :stroke-width="8"
          />
          <p class="progress-cell__label">Warning</p>
        </div>
        <div class="progress-cell">
          <CircularProgress
            :value="75"
            status="error"
            type="circle"
            :size="100"
            :stroke-width="8"
          />
          <p class="progress-cell__label">Error</p>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section__title">In progress (синий → зелёный при 100%)</h2>
      <div class="progress-grid">
        <div class="progress-cell">
          <CircularProgress
            :value="value1"
            :status="value1 === 100 ? 'success' : 'in_progress'"
            type="circle"
            :size="140"
            :stroke-width="10"
          />
          <p class="progress-cell__label">In progress, {{ value1 }}%</p>
        </div>
        <div class="progress-cell">
          <CircularProgress
            :value="value2"
            status="success"
            type="circle"
            :size="140"
          />
          <p class="progress-cell__label">Success</p>
        </div>
        <div class="progress-cell">
          <CircularProgress
            :value="value3"
            status="warning"
            type="circle"
            :size="140"
          />
          <p class="progress-cell__label">Warning</p>
        </div>
        <div class="progress-cell">
          <CircularProgress
            :value="value4"
            status="error"
            type="circle"
            :size="140"
          />
          <p class="progress-cell__label">Error</p>
        </div>
      </div>
    </section>

    <section class="section section--controls">
      <h2 class="section__title">Управление (плавная анимация и смена статуса)</h2>
      <div class="controls-row">
        <div class="control-group">
          <label>Значение (0–100):</label>
          <input
            v-model.number="sliderValue"
            type="range"
            min="0"
            max="100"
            step="1"
            class="slider"
          />
          <span class="control-value">{{ sliderValue }}%</span>
        </div>
        <div class="control-group">
          <label>Статус:</label>
          <select v-model="sliderStatus" class="select">
            <option value="in_progress">In progress</option>
            <option value="success">Success (complete)</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
          </select>
        </div>
      </div>
      <div class="demo-preview">
        <CircularProgress
          :value="sliderValue"
          :status="sliderStatus"
          type="circle"
          :size="180"
          :stroke-width="14"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import CircularProgress from '../components/CircularProgress.vue'

const value1 = ref(45)
const value2 = ref(100)
const value3 = ref(70)
const value4 = ref(30)

const sliderValue = ref(50)
const sliderStatus = ref('in_progress')

onMounted(() => {
  const step = () => {
    value1.value = (value1.value + 1) % 101
    setTimeout(step, 120)
  }
  setTimeout(step, 500)
})
</script>

<style scoped>
.section {
  margin-bottom: 2.5rem;
}

.section__title {
  font-size: 1.15rem;
  margin-bottom: 1rem;
  font-weight: 600;
  color: #374151;
}

.progress-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1.5rem;
}

.progress-grid--five {
  grid-template-columns: repeat(5, 1fr);
}

@media (max-width: 640px) {
  .progress-grid--five {
    grid-template-columns: repeat(2, 1fr);
  }
}

.progress-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.progress-cell__label {
  margin-top: 0.75rem;
  font-size: 0.875rem;
  color: #6b7280;
}

.section--controls .controls-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  align-items: flex-end;
  margin-bottom: 1.5rem;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.control-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.slider {
  width: 180px;
  height: 8px;
  border-radius: 4px;
  accent-color: #3b82f6;
}

.select {
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.9375rem;
  min-width: 140px;
}

.control-value {
  font-size: 0.875rem;
  color: #6b7280;
}

.demo-preview {
  display: flex;
  justify-content: center;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
</style>
