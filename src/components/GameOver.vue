<script setup lang="ts">
import type { GameScore } from '../types/game'
import { useAudio } from '../composables/useAudio'

const props = defineProps<{
  score: GameScore
}>()

const emit = defineEmits<{
  restart: []
  menu: []
}>()

const { playStartSound, resumeContext } = useAudio()

function handleRestart() {
  resumeContext()
  playStartSound()
  emit('restart')
}

function handleMenu() {
  emit('menu')
}
</script>

<template>
  <div class="game-over">
    <div class="game-over-box">
      <h1 class="title">遊戲結束</h1>
      <div class="title-glow"></div>

      <div class="stats">
        <div class="stat-row">
          <span class="stat-label">最終分數</span>
          <span class="stat-value score">{{ score.total }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">吃到食物</span>
          <span class="stat-value">{{ score.foodEaten }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">存活時間</span>
          <span class="stat-value">{{ score.timeElapsed }} 秒</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">擊敗 NPC</span>
          <span class="stat-value npc">{{ score.npcDefeated }}</span>
        </div>
      </div>

      <div class="rating">
        <span class="rating-label">評級</span>
        <span class="rating-value" :class="score.total >= 500 ? 'SSS' : score.total >= 300 ? 'SS' : score.total >= 150 ? 'S' : score.total >= 50 ? 'A' : 'B'">
          {{ score.total >= 500 ? 'SSS' : score.total >= 300 ? 'SS' : score.total >= 150 ? 'S' : score.total >= 50 ? 'A' : 'B' }}
        </span>
      </div>

      <div class="buttons">
        <button class="btn restart" @click="handleRestart">
          <span>再玩一次</span>
        </button>
        <button class="btn menu" @click="handleMenu">
          <span>返回主選單</span>
        </button>
      </div>
    </div>

    <div class="decoration">
      <div class="pixel-snake"></div>
    </div>
  </div>
</template>

<style scoped>
.game-over {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #0a0a0a 0%, #1a0a1a 100%);
  position: relative;
  overflow: hidden;
}

.game-over-box {
  background: rgba(0, 0, 0, 0.9);
  border: 4px solid #ff00ff;
  border-radius: 12px;
  padding: 40px 50px;
  text-align: center;
  position: relative;
  z-index: 1;
  box-shadow:
    0 0 40px rgba(255, 0, 255, 0.4),
    inset 0 0 40px rgba(0, 0, 0, 0.8);
  animation: boxAppear 0.5s ease-out;
}

@keyframes boxAppear {
  0% {
    opacity: 0;
    transform: scale(0.8) translateY(-30px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.title {
  font-size: 2.5rem;
  font-family: 'Press Start 2P', monospace;
  color: #ff00ff;
  margin: 0 0 10px 0;
  text-shadow:
    0 0 10px #ff00ff,
    0 0 20px #ff00ff,
    0 0 30px #ff00ff;
  animation: titlePulse 1.5s ease-in-out infinite;
}

@keyframes titlePulse {
  0%, 100% { text-shadow: 0 0 10px #ff00ff, 0 0 20px #ff00ff; }
  50% { text-shadow: 0 0 20px #ff00ff, 0 0 40px #ff00ff, 0 0 60px #ff00ff; }
}

.title-glow {
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, transparent, #ff00ff, transparent);
  margin-bottom: 25px;
}

.stats {
  background: rgba(255, 0, 255, 0.1);
  border: 2px solid rgba(255, 0, 255, 0.3);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 0, 255, 0.2);
}

.stat-row:last-child {
  border-bottom: none;
}

.stat-label {
  color: #aaa;
  font-family: monospace;
  font-size: 0.9rem;
}

.stat-value {
  color: #fff;
  font-family: 'Press Start 2P', monospace;
  font-size: 1rem;
}

.stat-value.score {
  color: #ffdd00;
  text-shadow: 0 0 10px #ffdd00;
}

.stat-value.npc {
  color: #ff00ff;
}

.rating {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 25px;
}

.rating-label {
  color: #888;
  font-family: monospace;
  font-size: 0.9rem;
}

.rating-value {
  font-family: 'Press Start 2P', monospace;
  font-size: 2.5rem;
  padding: 10px 25px;
  border-radius: 8px;
  animation: ratingGlow 1s ease-in-out infinite alternate;
}

.rating-value.SSS { color: #ffdd00; text-shadow: 0 0 30px #ffdd00; }
.rating-value.SS { color: #ff6b6b; text-shadow: 0 0 30px #ff6b6b; }
.rating-value.S { color: #00ff00; text-shadow: 0 0 30px #00ff00; }
.rating-value.A { color: #00ff00; }
.rating-value.B { color: #888; }

@keyframes ratingGlow {
  0% { transform: scale(1); }
  100% { transform: scale(1.05); }
}

.buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn {
  padding: 15px 40px;
  font-size: 0.9rem;
  font-family: 'Press Start 2P', monospace;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: transform 0.1s, box-shadow 0.1s;
}

.btn span {
  position: relative;
  z-index: 1;
}

.btn.restart {
  background: linear-gradient(180deg, #00ff00 0%, #00aa00 100%);
  color: #000;
  box-shadow: 0 4px 0 #006600, 0 0 20px rgba(0, 255, 0, 0.3);
}

.btn.restart:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #006600, 0 0 30px rgba(0, 255, 0, 0.5);
}

.btn.menu {
  background: linear-gradient(180deg, #666 0%, #444 100%);
  color: #fff;
  box-shadow: 0 4px 0 #222, 0 0 20px rgba(255, 255, 255, 0.1);
}

.btn.menu:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #222, 0 0 30px rgba(255, 255, 255, 0.2);
}

.btn:active {
  transform: translateY(2px);
}

.decoration {
  position: absolute;
  bottom: 20px;
  right: 20px;
  opacity: 0.1;
}

.pixel-snake {
  width: 100px;
  height: 20px;
  background: linear-gradient(90deg, #ff00ff 0%, #00ff00 50%, #ffdd00 100%);
  animation: snakeWalk 2s linear infinite;
}

@keyframes snakeWalk {
  0% { transform: translateX(-200px); }
  100% { transform: translateX(calc(100vw + 200px)); }
}
</style>