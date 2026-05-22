import { ref } from 'vue'
import type { NPC, Position } from '../types/game'
import { GRID_SIZE, NPC_SPEED } from '../types/game'

export function useNPC() {
  const npcs = ref<NPC[]>([])
  const npcIdCounter = ref(0)

  function spawnNPC(score: number): NPC {
    npcIdCounter.value++
    const id = npcIdCounter.value

    const side = Math.floor(Math.random() * 4)
    let x: number, y: number, dir: Position

    switch (side) {
      case 0:
        x = Math.floor(Math.random() * GRID_SIZE)
        y = 0
        dir = { x: 0, y: 1 }
        break
      case 1:
        x = GRID_SIZE - 1
        y = Math.floor(Math.random() * GRID_SIZE)
        dir = { x: -1, y: 0 }
        break
      case 2:
        x = Math.floor(Math.random() * GRID_SIZE)
        y = GRID_SIZE - 1
        dir = { x: 0, y: -1 }
        break
      default:
        x = 0
        y = Math.floor(Math.random() * GRID_SIZE)
        dir = { x: 1, y: 0 }
    }

    const baseLength = 3
    const bonusLength = Math.floor(score / 100)
    const initialLength = Math.min(baseLength + bonusLength, 12)

    return {
      id,
      body: Array.from({ length: initialLength }, (_, i) => ({
        x: x - dir.x * i,
        y: y - dir.y * i
      })),
      direction: dir,
      nextDirection: dir,
      turnTimer: 0,
      turnInterval: NPC_SPEED + Math.random() * NPC_SPEED,
      isDead: false,
      growTimer: 0,
      growInterval: 8000
    }
  }

  function updateNPCs(deltaTime: number, maxNPCs: number, currentScore: number) {
    if (npcs.value.length < maxNPCs) {
      const npc = spawnNPC(currentScore)
      npcs.value.push(npc)
    }

    npcs.value.forEach(npc => {
      if (npc.isDead) return

      npc.turnTimer += deltaTime
      npc.growTimer += deltaTime

      if (npc.turnTimer >= npc.turnInterval) {
        npc.turnTimer = 0
        npc.turnInterval = NPC_SPEED + Math.random() * NPC_SPEED * 2

        if (Math.random() < 0.25) {
          const directions = [
            { x: 0, y: -1 },
            { x: 0, y: 1 },
            { x: -1, y: 0 },
            { x: 1, y: 0 }
          ].filter(d => !(d.x === -npc.direction.x && d.y === -npc.direction.y))

          const newDir = directions[Math.floor(Math.random() * directions.length)]
          npc.nextDirection = newDir
        }
      }

      if (npc.growTimer >= npc.growInterval && npc.body.length < 12) {
        npc.growTimer = 0
        npc.growInterval = 5000 + Math.random() * 3000
        const tail = npc.body[npc.body.length - 1]
        npc.body.push({ ...tail })
      }

      npc.direction = npc.nextDirection

      const newHead: Position = {
        x: npc.body[0].x + npc.direction.x,
        y: npc.body[0].y + npc.direction.y
      }

      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        npc.isDead = true
        return
      }

      if (npc.body.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
        npc.isDead = true
        return
      }

      npc.body.unshift(newHead)
      npc.body.pop()
    })

    npcs.value = npcs.value.filter(npc => !npc.isDead)
  }

  function checkCollisionWith(head: Position): NPC | null {
    for (const npc of npcs.value) {
      if (npc.isDead) continue
      for (const seg of npc.body) {
        if (seg.x === head.x && seg.y === head.y) {
          return npc
        }
      }
    }
    return null
  }

  function getAllBodyPositions(): Position[] {
    return npcs.value.flatMap(npc => npc.body)
  }

  function reset() {
    npcs.value = []
    npcIdCounter.value = 0
  }

  return {
    npcs,
    updateNPCs,
    checkCollisionWith,
    getAllBodyPositions,
    reset
  }
}