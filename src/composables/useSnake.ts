import { ref, computed } from 'vue'
import type { Position, Snake } from '../types/game'
import { GRID_SIZE } from '../types/game'

const DIRECTIONS: Record<string, Position> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 }
}

export function useSnake() {
  const snake = ref<Snake>({
    body: [
      { x: 32, y: 32 },
      { x: 31, y: 32 },
      { x: 30, y: 32 }
    ],
    direction: { x: 1, y: 0 },
    nextDirection: { x: 1, y: 0 }
  })

  const head = computed(() => snake.value.body[0])
  const body = computed(() => snake.value.body)

  function setDirection(newDir: string) {
    const dir = DIRECTIONS[newDir]
    if (!dir) return

    const current = snake.value.direction
    if (dir.x !== -current.x || dir.y !== -current.y) {
      snake.value.nextDirection = dir
    }
  }

  function move(): Position {
    snake.value.direction = snake.value.nextDirection

    const newHead: Position = {
      x: snake.value.body[0].x + snake.value.direction.x,
      y: snake.value.body[0].y + snake.value.direction.y
    }

    snake.value.body.unshift(newHead)
    return snake.value.body.pop() as Position
  }

  function grow() {
    const tail = snake.value.body[snake.value.body.length - 1]
    snake.value.body.push({ ...tail })
  }

  function reset() {
    snake.value = {
      body: [
        { x: 32, y: 32 },
        { x: 31, y: 32 },
        { x: 30, y: 32 }
      ],
      direction: { x: 1, y: 0 },
      nextDirection: { x: 1, y: 0 }
    }
  }

  function checkWallCollision(pos: Position): boolean {
    return pos.x < 0 || pos.x >= GRID_SIZE || pos.y < 0 || pos.y >= GRID_SIZE
  }

  function checkSelfCollision(): boolean {
    const body = snake.value.body
    const head = body[0]
    return body.slice(1).some(seg => seg.x === head.x && seg.y === head.y)
  }

  function checkCollisionWith(other: Position): boolean {
    return snake.value.body.some(seg => seg.x === other.x && seg.y === other.y)
  }

  function getHead(): Position {
    return { ...snake.value.body[0] }
  }

  return {
    snake,
    head,
    body,
    setDirection,
    move,
    grow,
    reset,
    checkWallCollision,
    checkSelfCollision,
    checkCollisionWith,
    getHead
  }
}