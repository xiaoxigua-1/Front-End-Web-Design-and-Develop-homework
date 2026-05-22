<script setup lang="ts">
import { useAudio } from '../composables/useAudio'
const { playStartSound, resumeContext } = useAudio()

const emit = defineEmits<{
  start: []
}>()

function handleStart() {
  resumeContext()
  playStartSound()
  emit('start')
}
</script>

<template>
  <div class="start-screen">
    <div class="title-container">
      <h1 class="game-title">
        <span class="title-char">貪</span>
        <span class="title-char">食</span>
        <span class="title-char">蛇</span>
        <span class="title-separator">-</span>
        <span class="title-char">終</span>
        <span class="title-char">極</span>
        <span class="title-char">挑</span>
        <span class="title-char">戰</span>
      </h1>
      <div class="subtitle">SNAKE - ULTIMATE CHALLENGE</div>
    </div>

    <div class="instructions">
      <h2>遊戲說明</h2>
      <div class="instruction-grid">
        <div class="instruction-item">
          <div class="icon snake-icon"></div>
          <div class="text">
            <strong>操控</strong><br>
            方向鍵 / WASD
          </div>
        </div>
        <div class="instruction-item">
          <div class="icon food-icon moving"></div>
          <div class="text">
            <strong>逃跑食物</strong><br>
            食物會自己移動！
          </div>
        </div>
        <div class="instruction-item">
          <div class="icon npc-icon"></div>
          <div class="text">
            <strong>躲避 NPC</strong><br>
            笨笨的敵人會亂撞
          </div>
        </div>
        <div class="instruction-item">
          <div class="icon score-icon"></div>
          <div class="text">
            <strong>得分</strong><br>
            食物 +10 | 時間 +1
          </div>
        </div>
      </div>
    </div>

    <button class="start-button" @click="handleStart">
      <span class="button-text">開始遊戲</span>
      <span class="button-glow"></span>
    </button>

    <div class="tips">
      <p>💡 小提示：NPC 只會直走或隨機轉向，很笨的！</p>
    </div>
  </div>
</template>

<style scoped>
.start-screen {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 100%);
}

.title-container {
  text-align: center;
  margin-bottom: 40px;
}

.game-title {
  font-size: 4rem;
  margin: 0;
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
}

.title-char {
  display: inline-block;
  animation: titleBounce 0.5s ease-out forwards;
  opacity: 0;
  text-shadow:
    0 0 10px #00ff00,
    0 0 20px #00ff00,
    0 0 30px #00ff00;
  color: #00ff00;
  font-family: 'Press Start 2P', monospace;
}

.title-char:nth-child(1) { animation-delay: 0.1s; }
.title-char:nth-child(2) { animation-delay: 0.15s; }
.title-char:nth-child(3) { animation-delay: 0.2s; }
.title-char:nth-child(4) { animation-delay: 0.25s; }
.title-char:nth-child(5) { animation-delay: 0.3s; }
.title-char:nth-child(6) { animation-delay: 0.35s; }
.title-char:nth-child(7) { animation-delay: 0.4s; }
.title-char:nth-child(8) { animation-delay: 0.45s; }

.title-separator {
  color: #ff6b6b;
  animation: titleBounce 0.5s ease-out forwards;
  opacity: 0;
  animation-delay: 0.25s;
  text-shadow: 0 0 10px #ff6b6b;
}

@keyframes titleBounce {
  0% {
    opacity: 0;
    transform: translateY(-50px) scale(0.5);
  }
  60% {
    transform: translateY(10px) scale(1.1);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.subtitle {
  margin-top: 15px;
  font-size: 1rem;
  color: #888;
  letter-spacing: 4px;
  font-family: monospace;
}

.instructions {
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid #00ff00;
  border-radius: 8px;
  padding: 25px 35px;
  margin-bottom: 35px;
  max-width: 500px;
  width: 100%;
  box-shadow:
    0 0 20px rgba(0, 255, 0, 0.2),
    inset 0 0 30px rgba(0, 0, 0, 0.5);
}

.instructions h2 {
  text-align: center;
  color: #00ff00;
  margin: 0 0 20px 0;
  font-size: 1.3rem;
  font-family: 'Press Start 2P', monospace;
  text-shadow: 0 0 10px #00ff00;
}

.instruction-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.instruction-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  background: rgba(0, 255, 0, 0.05);
  border-radius: 4px;
}

.icon {
  width: 30px;
  height: 30px;
  border-radius: 4px;
  flex-shrink: 0;
}

.snake-icon {
  background: linear-gradient(135deg, #00ff00 0%, #00aa00 100%);
  box-shadow: 0 0 10px #00ff00;
}

.food-icon {
  background: linear-gradient(135deg, #ff6b6b 0%, #ff0000 100%);
  box-shadow: 0 0 10px #ff6b6b;
  position: relative;
}

.food-icon.moving::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: shimmer 1s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.npc-icon {
  background: linear-gradient(135deg, #ff00ff 0%, #aa00aa 100%);
  box-shadow: 0 0 10px #ff00ff;
}

.score-icon {
  background: linear-gradient(135deg, #ffdd00 0%, #ffaa00 100%);
  box-shadow: 0 0 10px #ffdd00;
}

.instruction-item .text {
  color: #ccc;
  font-size: 0.85rem;
  line-height: 1.5;
  font-family: monospace;
}

.instruction-item .text strong {
  color: #fff;
}

.start-button {
  position: relative;
  padding: 18px 50px;
  font-size: 1.3rem;
  font-family: 'Press Start 2P', monospace;
  background: linear-gradient(180deg, #00ff00 0%, #00aa00 100%);
  border: none;
  border-radius: 8px;
  color: #000;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.1s, box-shadow 0.1s;
  box-shadow:
    0 6px 0 #006600,
    0 0 30px rgba(0, 255, 0, 0.5);
}

.start-button:hover {
  transform: translateY(-2px);
  box-shadow:
    0 8px 0 #006600,
    0 0 50px rgba(0, 255, 0, 0.7);
}

.start-button:active {
  transform: translateY(4px);
  box-shadow:
    0 2px 0 #006600,
    0 0 20px rgba(0, 255, 0, 0.5);
}

.button-text {
  position: relative;
  z-index: 1;
}

.button-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: buttonGlow 2s infinite;
}

@keyframes buttonGlow {
  0% { left: -100%; }
  50%, 100% { left: 100%; }
}

.tips {
  margin-top: 30px;
  text-align: center;
}

.tips p {
  color: #888;
  font-size: 0.9rem;
  font-family: monospace;
  margin: 0;
}
</style>