<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import type { Snake, Food, NPC, GameScore, Position } from '../types/game'
import { GRID_SIZE, CELL_SIZE } from '../types/game'
import { useAudio } from '../composables/useAudio'

const props = defineProps<{
  snake: Snake
  food: Food
  npcs: NPC[]
  score: GameScore
  droppedFoods: Position[]
}>()

const emit = defineEmits<{
  toggleMute: []
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const { isMuted, toggleMute } = useAudio()

let ctx: CanvasRenderingContext2D | null = null

const canvasSize = computed(() => GRID_SIZE * CELL_SIZE)

function render() {
  if (!ctx || !canvasRef.value) return

  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, canvasSize.value, canvasSize.value)

  drawGrid()
  drawDroppedFoods()
  drawFood()
  drawSnake()
  drawNPCs()
  drawUI()
}

function drawGrid() {
  if (!ctx) return
  ctx.strokeStyle = 'rgba(0, 255, 0, 0.1)'
  ctx.lineWidth = 0.5

  for (let i = 0; i <= GRID_SIZE; i++) {
    const pos = i * CELL_SIZE
    ctx.beginPath()
    ctx.moveTo(pos, 0)
    ctx.lineTo(pos, canvasSize.value)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(0, pos)
    ctx.lineTo(canvasSize.value, pos)
    ctx.stroke()
  }
}

function drawSnake() {
  if (!ctx) return

  props.snake.body.forEach((seg, i) => {
    const x = seg.x * CELL_SIZE
    const y = seg.y * CELL_SIZE

    const gradient = ctx!.createRadialGradient(
      x + CELL_SIZE / 2, y + CELL_SIZE / 2, 0,
      x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE / 2
    )

    if (i === 0) {
      gradient.addColorStop(0, '#00ff00')
      gradient.addColorStop(1, '#00aa00')
    } else {
      const alpha = Math.max(0.3, 1 - i * 0.02)
      gradient.addColorStop(0, `rgba(0, 255, 0, ${alpha})`)
      gradient.addColorStop(1, `rgba(0, 170, 0, ${alpha})`)
    }

    ctx!.fillStyle = gradient
    ctx!.fillRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2)

    if (i === 0) {
      ctx!.fillStyle = '#000'
      const eyeSize = 2
      const dir = props.snake.direction

      if (dir.x === 1) {
        ctx!.fillRect(x + CELL_SIZE - 4, y + 2, eyeSize, eyeSize)
        ctx!.fillRect(x + CELL_SIZE - 4, y + CELL_SIZE - 4, eyeSize, eyeSize)
      } else if (dir.x === -1) {
        ctx!.fillRect(x + 2, y + 2, eyeSize, eyeSize)
        ctx!.fillRect(x + 2, y + CELL_SIZE - 4, eyeSize, eyeSize)
      } else if (dir.y === 1) {
        ctx!.fillRect(x + 2, y + CELL_SIZE - 4, eyeSize, eyeSize)
        ctx!.fillRect(x + CELL_SIZE - 4, y + CELL_SIZE - 4, eyeSize, eyeSize)
      } else {
        ctx!.fillRect(x + 2, y + 2, eyeSize, eyeSize)
        ctx!.fillRect(x + CELL_SIZE - 4, y + 2, eyeSize, eyeSize)
      }
    }
  })
}

function drawFood() {
  if (!ctx) return

  const x = props.food.x * CELL_SIZE
  const y = props.food.y * CELL_SIZE

  const gradient = ctx.createRadialGradient(
    x + CELL_SIZE / 2, y + CELL_SIZE / 2, 0,
    x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE
  )
  gradient.addColorStop(0, '#ff6b6b')
  gradient.addColorStop(1, '#ff0000')

  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE / 2 - 1, 0, Math.PI * 2)
  ctx.fill()

  if (props.food.isMoving) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE / 2 + 2, 0, Math.PI * 2)
    ctx.stroke()
  }
}

function drawDroppedFoods() {
  if (!ctx) return

  props.droppedFoods.forEach(df => {
    const x = df.x * CELL_SIZE
    const y = df.y * CELL_SIZE

    const gradient = ctx!.createRadialGradient(
      x + CELL_SIZE / 2, y + CELL_SIZE / 2, 0,
      x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE / 2
    )
    gradient.addColorStop(0, '#ffdd00')
    gradient.addColorStop(1, '#ff8800')

    ctx!.fillStyle = gradient
    ctx!.beginPath()
    ctx!.arc(x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE / 2 - 2, 0, Math.PI * 2)
    ctx!.fill()
  })
}

function drawNPCs() {
  if (!ctx) return

  props.npcs.forEach(npc => {
    npc.body.forEach((seg, i) => {
      const x = seg.x * CELL_SIZE
      const y = seg.y * CELL_SIZE

      const gradient = ctx!.createRadialGradient(
        x + CELL_SIZE / 2, y + CELL_SIZE / 2, 0,
        x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE / 2
      )

      if (i === 0) {
        gradient.addColorStop(0, '#ff00ff')
        gradient.addColorStop(1, '#aa00aa')
      } else {
        const alpha = Math.max(0.3, 1 - i * 0.02)
        gradient.addColorStop(0, `rgba(255, 0, 255, ${alpha})`)
        gradient.addColorStop(1, `rgba(170, 0, 170, ${alpha})`)
      }

      ctx!.fillStyle = gradient
      ctx!.fillRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2)

      if (i === 0) {
        ctx!.fillStyle = '#fff'
        const eyeSize = 2
        const dir = npc.direction

        if (dir.x === 1) {
          ctx!.fillRect(x + CELL_SIZE - 4, y + 2, eyeSize, eyeSize)
          ctx!.fillRect(x + CELL_SIZE - 4, y + CELL_SIZE - 4, eyeSize, eyeSize)
        } else if (dir.x === -1) {
          ctx!.fillRect(x + 2, y + 2, eyeSize, eyeSize)
          ctx!.fillRect(x + 2, y + CELL_SIZE - 4, eyeSize, eyeSize)
        } else if (dir.y === 1) {
          ctx!.fillRect(x + 2, y + CELL_SIZE - 4, eyeSize, eyeSize)
          ctx!.fillRect(x + CELL_SIZE - 4, y + CELL_SIZE - 4, eyeSize, eyeSize)
        } else {
          ctx!.fillRect(x + 2, y + 2, eyeSize, eyeSize)
          ctx!.fillRect(x + CELL_SIZE - 4, y + 2, eyeSize, eyeSize)
        }
      }
    })
  })
}

function drawUI() {
  if (!ctx) return

  ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
  ctx.fillRect(5, 5, 150, 70)

  ctx.strokeStyle = '#00ff00'
  ctx.lineWidth = 1
  ctx.strokeRect(5, 5, 150, 70)

  ctx.fillStyle = '#00ff00'
  ctx.font = '10px "Press Start 2P", monospace'
  ctx.fillText(`SCORE: ${props.score.total}`, 15, 25)
  ctx.fillText(`FOOD: ${props.score.foodEaten}`, 15, 42)
  ctx.fillText(`NPC: ${props.score.npcDefeated}`, 15, 59)

  ctx.fillStyle = '#888'
  ctx.font = '8px monospace'
  ctx.fillText(`TIME: ${props.score.timeElapsed}s`, 90, 25)
}

function handleToggleMute() {
  toggleMute()
}

defineExpose({ render })

onMounted(() => {
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d')
    render()
  }
})

watch([() => props.snake, () => props.food, () => props.npcs, () => props.score], () => {
  render()
}, { deep: true })
</script>

<template>
  <div class="game-container">
    <canvas
      ref="canvasRef"
      :width="canvasSize"
      :height="canvasSize"
      class="game-canvas"
    ></canvas>
    <button class="mute-button" @click="handleToggleMute">
      {{ isMuted ? '🔇' : '🔊' }}
    </button>
  </div>
</template>

<style scoped>
.game-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #000;
  border: 4px solid #00ff00;
  border-radius: 8px;
  box-shadow:
    0 0 30px rgba(0, 255, 0, 0.3),
    inset 0 0 50px rgba(0, 0, 0, 0.8);
}

.game-canvas {
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.mute-button {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.8);
  border: 2px solid #00ff00;
  border-radius: 4px;
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.1s, box-shadow 0.1s;
}

.mute-button:hover {
  transform: scale(1.1);
  box-shadow: 0 0 15px rgba(0, 255, 0, 0.5);
}
</style>