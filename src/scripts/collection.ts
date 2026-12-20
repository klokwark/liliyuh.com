// Three tiny synthesized foley sounds. Create audio only after an explicit click.
let audio: AudioContext | undefined
let master: GainNode | undefined
const volume = document.querySelector<HTMLInputElement>('.volume input')!
const output = document.querySelector<HTMLElement>('.reaction')!
const reactions = {
  microwave: 'dinner’s ready. you’re welcome.',
  drawer: 'oh, that’s a lovely little thud.',
  kettle: 'she’s a soprano.'
}
type Sound = keyof typeof reactions

volume.addEventListener('input', () => {
  if (master && audio) master.gain.setTargetAtTime(volume.valueAsNumber / 100, audio.currentTime, .01)
})

function play(context: AudioContext, destination: GainNode, name: Sound) {
  const now = context.currentTime
  function tone(start: number, end: number, volume: number, length: number, delay = 0) {
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    const at = now + delay
    oscillator.frequency.setValueAtTime(start, at)
    oscillator.frequency.exponentialRampToValueAtTime(end, at + length)
    envelope.gain.setValueAtTime(0, at)
    envelope.gain.linearRampToValueAtTime(volume, at + Math.min(.035, length * .09))
    envelope.gain.setValueAtTime(volume * .85, at + length * .65)
    envelope.gain.exponentialRampToValueAtTime(.0001, at + length)
    oscillator.connect(envelope).connect(destination)
    oscillator.start(at)
    oscillator.stop(at + length + .01)
  }

  if (name === 'microwave') {
    for (const delay of [0, .23, .46]) {
      tone(1046, 1046, .042, .16, delay)
      tone(2092, 2092, .009, .15, delay)
    }
  } else if (name === 'drawer') {
    tone(340, 70, .18, .09)
    tone(146, 54, .12, .18, .04)
    tone(625, 205, .026, .06, .12)
  } else {
    tone(515, 1190, .035, .74)
    tone(521, 1210, .018, .76)
    tone(1030, 2380, .006, .72)
  }
}

document.querySelectorAll<HTMLButtonElement>('[data-sound]').forEach(key => {
  key.addEventListener('click', async () => {
    const name = key.dataset.sound as Sound
    try {
      audio ??= new AudioContext()
      if (audio.state !== 'running') await audio.resume()
      if (!master) {
        master = audio.createGain()
        master.gain.value = volume.valueAsNumber / 100
        master.connect(audio.destination)
      }
      play(audio, master, name)
      output.textContent = reactions[name]
    } catch {
      output.textContent = 'sound is unavailable in this browser.'
    }
  })
})
