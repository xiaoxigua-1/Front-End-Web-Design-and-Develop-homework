export interface Position {
  x: number
  y: number
}

export interface Snake {
  body: Position[]
  direction: Position
  nextDirection: Position
}

export interface Food extends Position {
  isMoving: boolean
  moveTimer: number
  moveInterval: number
}

export interface NPC extends Snake {
  id: number
  turnTimer: number
  turnInterval: number
  isDead: boolean
  growTimer: number
  growInterval: number
}

export type GameState = 'menu' | 'playing' | 'paused' | 'gameover'

export interface GameScore {
  foodEaten: number
  timeElapsed: number
  npcDefeated: number
  total: number
}

export const GRID_SIZE = 64
export const CELL_SIZE = 10
export const GAME_SPEED = 120
export const NPC_COUNT = 5
export const NPC_SPAWN_INTERVAL = 8000
export const NPC_SPEED = 200
export const FOOD_MOVE_CHANCE = 0.4
export const FOOD_MOVE_INTERVAL = 1500