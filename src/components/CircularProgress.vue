<template>
  <div
    class="circular-progress"
    :class="[
      `circular-progress--${status}`,
      { 'circular-progress--dashboard': type === 'dashboard', 'circular-progress--zero': displayValue === 0 }
    ]"
    :style="{ '--cp-size': `${size}px` }"
  >
    <canvas
      ref="canvasEl"
      class="circular-progress__canvas"
      :width="sizeNum"
      :height="sizeNum"
    />
    <div v-if="showLabel" class="circular-progress__label" :class="`circular-progress__label--${status}`">
      <slot name="default">
        <template v-if="status === 'in_progress'">{{ displayValue }}%</template>
        <span v-else-if="status === 'success'" class="circular-progress__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
        </span>
        <span v-else-if="status === 'warning'" class="circular-progress__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/></svg>
        </span>
        <span v-else-if="status === 'error'" class="circular-progress__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </span>
      </slot>
    </div>
  </div>
</template>

<script setup>
import { computed, watch, ref, onMounted } from 'vue'

const canvasEl = ref(null)

const props = defineProps({
  value: {
    type: Number,
    default: 0,
    validator: (v) => v >= 0 && v <= 100
  },
  status: {
    type: String,
    default: 'in_progress',
    validator: (v) => ['in_progress', 'success', 'warning', 'error'].includes(v)
  },
  type: {
    type: String,
    default: 'circle',
    validator: (v) => ['circle', 'dashboard'].includes(v)
  },
  size: {
    type: [Number, String],
    default: 120
  },
  strokeWidth: {
    type: [Number, String],
    default: 8
  },
  showLabel: {
    type: Boolean,
    default: true
  }
})

const animatedValue = ref(props.value)

watch(
  () => props.value,
  (newVal) => {
    animatedValue.value = newVal
  },
  { immediate: true }
)

const sizeNum = computed(() => Number(props.size))
const strokeNum = computed(() => Number(props.strokeWidth))
const radius = computed(() => (sizeNum.value - strokeNum.value) / 2)
const center = computed(() => sizeNum.value / 2)

const isDashboard = computed(() => props.type === 'dashboard')
const startAngle = computed(() => (isDashboard.value ? 180 : 270))
const endAngle = computed(() => (isDashboard.value ? 360 : 630))
const totalAngle = computed(() => (isDashboard.value ? 180 : 360))

const displayValue = computed(() => Math.round(animatedValue.value))

const canvasAnimatedValue = ref(props.value)
let canvasRaf = null

const statusColors = {
  in_progress: 'rgb(59, 130, 246)',
  success: 'rgb(34, 197, 94)',
  warning: 'rgb(234, 179, 8)',
  error: 'rgb(239, 68, 68)'
}

function drawCanvas(progressValue) {
  const canvas = canvasEl.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const size = sizeNum.value
  const stroke = strokeNum.value
  const r = radius.value
  const cx = center.value
  const cy = center.value
  const progress = Math.min(1, Math.max(0, progressValue / 100))
  const startRad = (startAngle.value * Math.PI) / 180
  const sweepRad = (totalAngle.value * Math.PI) / 180

  canvas.width = size
  canvas.height = size
  ctx.clearRect(0, 0, size, size)

  ctx.beginPath()
  ctx.arc(cx, cy, r, startRad, startRad + sweepRad)
  ctx.strokeStyle = '#e5e7eb'
  ctx.lineWidth = stroke
  ctx.lineCap = 'round'
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(cx, cy, r, startRad, startRad + sweepRad * progress)
  const fillStyle = statusColors[props.status]
  ctx.strokeStyle = fillStyle
  ctx.lineWidth = stroke
  ctx.lineCap = 'round'
  ctx.stroke()
}

function tickCanvas() {
  const target = animatedValue.value
  const current = canvasAnimatedValue.value
  const diff = target - current
  if (Math.abs(diff) < 0.3) {
    canvasAnimatedValue.value = target
    drawCanvas(target)
    return
  }
  canvasAnimatedValue.value = current + diff * 0.15
  drawCanvas(canvasAnimatedValue.value)
  canvasRaf = requestAnimationFrame(tickCanvas)
}

watch(
  [animatedValue, () => props.status, () => props.type, () => props.size, () => props.strokeWidth],
  () => {
    if (canvasRaf) cancelAnimationFrame(canvasRaf)
    drawCanvas(canvasAnimatedValue.value)
    if (Math.abs(canvasAnimatedValue.value - animatedValue.value) >= 0.3) {
      canvasRaf = requestAnimationFrame(tickCanvas)
    } else {
      canvasRaf = null
    }
  },
  { flush: 'post' }
)
onMounted(() => {
  canvasAnimatedValue.value = props.value
  drawCanvas(props.value)
})
</script>

<style scoped>
.circular-progress {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--cp-size, 120px);
  height: var(--cp-size, 120px);
}

.circular-progress__canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.circular-progress__label {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: calc(var(--cp-size, 120px) * 0.2);
  font-weight: 600;
  color: #6b7280;
  pointer-events: none;
}

.circular-progress__label--in_progress {
  color: #374151;
}

.circular-progress--zero .circular-progress__label--in_progress {
  color: #9ca3af;
}

.circular-progress__label--success {
  color: rgb(34, 197, 94);
}

.circular-progress__label--warning {
  color: rgb(234, 179, 8);
}

.circular-progress__label--error {
  color: rgb(239, 68, 68);
}

.circular-progress__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30%;
  height: 30%;
}

.circular-progress__icon svg {
  width: 100%;
  height: 100%;
}
</style>
