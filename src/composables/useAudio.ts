import { ref } from 'vue'

const audioContext = ref<AudioContext | null>(null)
const isMuted = ref(false)

function getContext(): AudioContext {
  if (!audioContext.value) {
    audioContext.value = new AudioContext()
  }
  return audioContext.value
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'square', volume = 0.3) {
  if (isMuted.value) return

  const ctx = getContext()
  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

  gainNode.gain.setValueAtTime(volume, ctx.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)

  oscillator.start(ctx.currentTime)
  oscillator.stop(ctx.currentTime + duration)
}

export function useAudio() {
  function playEatSound() {
    playTone(440, 0.1)
    setTimeout(() => playTone(880, 0.15), 50)
  }

  function playDeathSound() {
    playTone(200, 0.15, 'sawtooth', 0.4)
    setTimeout(() => playTone(150, 0.15, 'sawtooth', 0.3), 100)
    setTimeout(() => playTone(100, 0.3, 'sawtooth', 0.2), 200)
  }

  function playNpcDefeatSound() {
    playTone(523, 0.1)
    setTimeout(() => playTone(659, 0.1), 80)
    setTimeout(() => playTone(784, 0.15), 160)
  }

  function playStartSound() {
    playTone(262, 0.1)
    setTimeout(() => playTone(330, 0.1), 80)
    setTimeout(() => playTone(392, 0.15), 160)
  }

  function toggleMute() {
    isMuted.value = !isMuted.value
  }

  function resumeContext() {
    if (audioContext.value?.state === 'suspended') {
      audioContext.value.resume()
    }
  }

  return {
    isMuted,
    playEatSound,
    playDeathSound,
    playNpcDefeatSound,
    playStartSound,
    toggleMute,
    resumeContext
  }
}