import { ref, computed } from 'vue'
import type { Food, Position } from '../types/game'
import { GRID_SIZE, FOOD_MOVE_CHANCE, FOOD_MOVE_INTERVAL } from '../types/game'

export function useFood() {
  const food = ref<Food>({
    x: 10,
    y: 10,
    isMoving: false,
    moveTimer: 0,
    moveInterval: FOOD_MOVE_INTERVAL
  })

  const position = computed(() => ({ x: food.value.x, y: food.value.y }))

  function spawn(snakeBody: Position[], occupiedPositions: Position[]) {
    let newPos: Position
    let attempts = 0
    const maxAttempts = 100

    do {
      newPos = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      }
      attempts++
    } while (
      attempts < maxAttempts &&
      (snakeBody.some(seg => seg.x === newPos.x && seg.y === newPos.y) ||
        occupiedPositions.some(seg => seg.x === newPos.x && seg.y === newPos.y))
    )

    food.value = {
      ...newPos,
      isMoving: false,
      moveTimer: 0,
      moveInterval: FOOD_MOVE_INTERVAL + Math.random() * 500
    }
  }

  function updateFood(deltaTime: number) {
    food.value.moveTimer += deltaTime

    if (food.value.moveTimer >= food.value.moveInterval) {
      food.value.moveTimer = 0
      food.value.moveInterval = FOOD_MOVE_INTERVAL + Math.random() * 500

      if (Math.random() < FOOD_MOVE_CHANCE) {
        const directions = [
          { x: 0, y: -1 },
          { x: 0, y: 1 },
          { x: -1, y: 0 },
          { x: 1, y: 0 }
        ]

        const validDirections = directions.filter(dir => {
          const newX = food.value.x + dir.x
          const newY = food.value.y + dir.y
          return newX >= 0 && newX < GRID_SIZE && newY >= 0 && newY < GRID_SIZE
        })

        if (validDirections.length > 0) {
          const dir = validDirections[Math.floor(Math.random() * validDirections.length)]
          food.value.x += dir.x
          food.value.y += dir.y
          food.value.isMoving = true
        }
      } else {
        food.value.isMoving = false
      }
    }
  }

  function getPosition(): Position {
    return { x: food.value.x, y: food.value.y }
  }

  return {
    food,
    position,
    spawn,
    updateFood,
    getPosition
  }
}