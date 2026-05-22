<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import StartScreen from './components/StartScreen.vue'
import GameCanvas from './components/GameCanvas.vue'
import GameOver from './components/GameOver.vue'
import { useGameLoop } from './composables/useGameLoop'
import type { GameScore } from './types/game'

const currentScreen = ref<'start' | 'game' | 'gameover'>('start')
const finalScore = ref<GameScore>({
  foodEaten: 0,
  timeElapsed: 0,
  npcDefeated: 0,
  total: 0
})

const {
  score,
  snake,
  food,
  npcs,
  droppedFoods,
  startGame,
  setGameState,
  handleKeyDown,
  cleanup
} = useGameLoop((gameScore) => {
  finalScore.value = gameScore
  currentScreen.value = 'gameover'
})

function handleStart() {
  currentScreen.value = 'game'
  startGame()
}

function handleRestart() {
  currentScreen.value = 'game'
  startGame()
}

function handleMenu() {
  currentScreen.value = 'start'
  setGameState('menu')
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  cleanup()
})
</script>

<template>
  <div class="app">
    <StartScreen
      v-if="currentScreen === 'start'"
      @start="handleStart"
    />

    <div v-else-if="currentScreen === 'game'" class="game-wrapper">
      <GameCanvas
        :snake="snake"
        :food="food"
        :npcs="npcs"
        :score="score"
        :dropped-foods="droppedFoods"
      />
      <div class="game-hint">
        <p>方向鍵 / WASD 操控 | ESC 暫停</p>
      </div>
    </div>

    <GameOver
      v-else-if="currentScreen === 'gameover'"
      :score="finalScore"
      @restart="handleRestart"
      @menu="handleMenu"
    />
  </div>
</template>

<style scoped>
.app {
  width: 100%;
  min-height: 100vh;
}

.game-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #0a0a0a 0%, #0a1a0a 100%);
}

.game-hint {
  margin-top: 15px;
  text-align: center;
}

.game-hint p {
  color: #555;
  font-family: monospace;
  font-size: 0.85rem;
  margin: 0;
}
</style>