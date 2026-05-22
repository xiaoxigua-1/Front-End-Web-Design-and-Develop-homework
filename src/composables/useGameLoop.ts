import { ref, onUnmounted } from 'vue'
import { useSnake } from './useSnake'
import { useFood } from './useFood'
import { useNPC } from './useNPC'
import { useAudio } from './useAudio'
import type { GameScore, Position } from '../types/game'
import { GAME_SPEED, NPC_COUNT, GRID_SIZE } from '../types/game'

export function useGameLoop(
  onGameOver: (score: GameScore) => void
) {
  const { snake, head, body, setDirection, move, grow, reset: resetSnake, checkWallCollision, checkSelfCollision, getHead } = useSnake()
  const { food, spawn: spawnFood, updateFood, getPosition } = useFood()
  const { npcs, updateNPCs, checkCollisionWith: checkNPCCollision, getAllBodyPositions, reset: resetNPC } = useNPC()
  const { playEatSound, playDeathSound, playNpcDefeatSound, resumeContext } = useAudio()

  const droppedFoods = ref<Position[]>([])

  const gameState = ref<'menu' | 'playing' | 'gameover'>('menu')
  const score = ref<GameScore>({
    foodEaten: 0,
    timeElapsed: 0,
    npcDefeated: 0,
    total: 0
  })

  let animationId: number | null = null
  let lastTime = 0
  let moveAccumulator = 0
  let foodAccumulator = 0
  let npcAccumulator = 0
  let scoreAccumulator = 0

  function spawnDroppedFoods(positions: Position[]) {
    const currentOccupied = [
      ...body.value,
      ...getAllBodyPositions(),
      getPosition(),
      ...droppedFoods.value
    ]

    positions.forEach(pos => {
      const numFoods = 3 + Math.floor(Math.random() * 3)
      for (let i = 0; i < numFoods; i++) {
        let offsetX = Math.floor(Math.random() * 5) - 2
        let offsetY = Math.floor(Math.random() * 5) - 2
        let newX = pos.x + offsetX
        let newY = pos.y + offsetY

        newX = Math.max(0, Math.min(GRID_SIZE - 1, newX))
        newY = Math.max(0, Math.min(GRID_SIZE - 1, newY))

        const isOccupied = currentOccupied.some(
          seg => seg.x === newX && seg.y === newY
        )

        if (!isOccupied) {
          droppedFoods.value.push({ x: newX, y: newY })
          currentOccupied.push({ x: newX, y: newY })
        }
      }
    })
  }

  function startGame() {
    resumeContext()
    resetSnake()
    resetNPC()
    droppedFoods.value = []
    spawnFood(body.value, [])

    score.value = {
      foodEaten: 0,
      timeElapsed: 0,
      npcDefeated: 0,
      total: 0
    }

    gameState.value = 'playing'
    lastTime = performance.now()
    moveAccumulator = 0
    foodAccumulator = 0
    npcAccumulator = 0
    scoreAccumulator = 0
    gameLoop(lastTime)
  }

  function gameLoop(currentTime: number) {
    const deltaTime = currentTime - lastTime
    lastTime = currentTime

    if (gameState.value !== 'playing') {
      animationId = null
      return
    }

    moveAccumulator += deltaTime
    foodAccumulator += deltaTime
    npcAccumulator += deltaTime
    scoreAccumulator += deltaTime

    if (scoreAccumulator >= 1000) {
      scoreAccumulator -= 1000
      score.value.timeElapsed++
      score.value.total++
    }

    if (foodAccumulator >= 100) {
      foodAccumulator -= 100
      updateFood(100)
    }

    if (npcAccumulator >= 500) {
      npcAccumulator -= 500
      updateNPCs(500, NPC_COUNT, score.value.total)
    }

    if (moveAccumulator >= GAME_SPEED) {
      moveAccumulator -= GAME_SPEED

      move()
      const snakeHead = getHead()
      const snakeBody = body.value

      if (checkWallCollision(snakeHead) || checkSelfCollision()) {
        gameState.value = 'gameover'
        if (animationId) {
          cancelAnimationFrame(animationId)
          animationId = null
        }
        playDeathSound()
        onGameOver({ ...score.value })
        return
      }

      const hitNPC = checkNPCCollision(snakeHead)
      if (hitNPC) {
        gameState.value = 'gameover'
        if (animationId) {
          cancelAnimationFrame(animationId)
          animationId = null
        }
        playDeathSound()
        onGameOver({ ...score.value })
        return
      }

      const deadNPCs: Position[] = []

      for (const npc of npcs.value) {
        if (npc.body[0].x < 0 || npc.body[0].x >= GRID_SIZE ||
          npc.body[0].y < 0 || npc.body[0].y >= GRID_SIZE) {
          npc.isDead = true
          deadNPCs.push({ x: npc.body[0].x, y: npc.body[0].y })
          score.value.npcDefeated++
          score.value.total += 50
          playNpcDefeatSound()
          continue
        }

        if (npc.body.slice(1).some(seg => seg.x === npc.body[0].x && seg.y === npc.body[0].y)) {
          npc.isDead = true
          deadNPCs.push({ x: npc.body[0].x, y: npc.body[0].y })
          score.value.npcDefeated++
          score.value.total += 50
          playNpcDefeatSound()
          continue
        }

        if (snakeBody.slice(1).some(seg => seg.x === npc.body[0].x && seg.y === npc.body[0].y)) {
          npc.isDead = true
          deadNPCs.push({ x: npc.body[0].x, y: npc.body[0].y })
          score.value.npcDefeated++
          score.value.total += 100
          playNpcDefeatSound()
        }
      }

      if (deadNPCs.length > 0) {
        spawnDroppedFoods(deadNPCs)
      }

      const foodPos = getPosition()
      if (snakeHead.x === foodPos.x && snakeHead.y === foodPos.y) {
        grow()
        score.value.foodEaten++
        score.value.total += 10
        playEatSound()
        spawnFood(body.value, getAllBodyPositions())
      }

      const droppedIdx = droppedFoods.value.findIndex(
        df => df.x === snakeHead.x && df.y === snakeHead.y
      )
      if (droppedIdx !== -1) {
        droppedFoods.value.splice(droppedIdx, 1)
        grow()
        score.value.foodEaten++
        score.value.total += 10
        playEatSound()
      }
    }

    animationId = requestAnimationFrame(gameLoop)
  }

  function setGameState(state: 'menu' | 'playing' | 'gameover') {
    gameState.value = state
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (gameState.value !== 'playing') return

    const keyMap: Record<string, string> = {
      ArrowUp: 'UP',
      ArrowDown: 'DOWN',
      ArrowLeft: 'LEFT',
      ArrowRight: 'RIGHT',
      w: 'UP',
      s: 'DOWN',
      a: 'LEFT',
      d: 'RIGHT',
      W: 'UP',
      S: 'DOWN',
      A: 'LEFT',
      D: 'RIGHT'
    }

    const direction = keyMap[e.key]
    if (direction) {
      e.preventDefault()
      setDirection(direction)
    }
  }

  function cleanup() {
    if (animationId) {
      cancelAnimationFrame(animationId)
      animationId = null
    }
  }

  onUnmounted(cleanup)

  return {
    gameState,
    score,
    snake,
    head,
    body,
    food,
    npcs,
    droppedFoods,
    startGame,
    setGameState,
    handleKeyDown,
    cleanup
  }
}