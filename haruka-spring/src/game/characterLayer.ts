import { Assets, Container, Sprite, Texture } from 'pixi.js'
import type { Expression, CharacterId } from './flagManager'

type Position = 'left' | 'center' | 'right'

const POSITIONS: Record<Position, number> = {
  left: 0.2,
  center: 0.5,
  right: 0.8,
}

const STAGE_W = 1280
const STAGE_H = 720

export class CharacterLayer {
  readonly container: Container
  private body: Sprite
  private eyes: Sprite
  private mouth: Sprite
  private charId: CharacterId
  private currentExpression: Expression = 'neutral'

  constructor(charId: CharacterId) {
    this.charId = charId
    this.container = new Container()
    this.container.alpha = 0

    this.body = new Sprite()
    this.eyes = new Sprite()
    this.mouth = new Sprite()

    this.container.addChild(this.body, this.eyes, this.mouth)
  }

  async load() {
    const base = `/assets/characters/${this.charId}`
    const [bodyTex, eyesTex, mouthTex] = await Promise.all([
      Assets.load(`${base}/body.png`),
      Assets.load(`${base}/eyes_neutral.png`),
      Assets.load(`${base}/mouth_neutral.png`),
    ])
    this.body.texture = bodyTex as Texture
    this.eyes.texture = eyesTex as Texture
    this.mouth.texture = mouthTex as Texture

    for (const sprite of [this.body, this.eyes, this.mouth]) {
      sprite.anchor.set(0.5, 1)
    }
  }

  async setExpression(expression: Expression, duration = 0.3) {
    if (expression === this.currentExpression) return
    this.currentExpression = expression

    const base = `/assets/characters/${this.charId}`
    const [eyesTex, mouthTex] = await Promise.all([
      Assets.load(`${base}/eyes_${expression}.png`),
      Assets.load(`${base}/mouth_${expression}.png`),
    ])

    await this.crossFade(this.eyes, eyesTex as Texture, duration)
    await this.crossFade(this.mouth, mouthTex as Texture, duration)
  }

  private crossFade(sprite: Sprite, newTexture: Texture, duration: number): Promise<void> {
    return new Promise((resolve) => {
      const startTime = performance.now()
      const durationMs = duration * 1000
      const oldTexture = sprite.texture

      const tick = () => {
        const elapsed = performance.now() - startTime
        const progress = Math.min(elapsed / durationMs, 1)

        if (progress < 0.5) {
          sprite.alpha = 1 - progress * 2
        } else {
          if (sprite.texture !== newTexture) {
            sprite.texture = newTexture
            sprite.alpha = 0
          }
          sprite.alpha = (progress - 0.5) * 2
        }

        if (progress < 1) {
          requestAnimationFrame(tick)
        } else {
          sprite.texture = newTexture
          sprite.alpha = 1
          void oldTexture
          resolve()
        }
      }

      requestAnimationFrame(tick)
    })
  }

  slideIn(position: Position, duration = 0.5): Promise<void> {
    const targetX = STAGE_W * POSITIONS[position]
    const targetY = STAGE_H

    this.container.x = position === 'left' ? targetX - 100 : targetX + 100
    this.container.y = targetY
    this.container.alpha = 0

    return this.animate(duration, (progress) => {
      const ease = 1 - Math.pow(1 - progress, 3)
      this.container.x = this.container.x + (targetX - this.container.x) * ease
      this.container.alpha = progress
    })
  }

  fadeOut(duration = 0.4): Promise<void> {
    return this.animate(duration, (progress) => {
      this.container.alpha = 1 - progress
    })
  }

  private animate(duration: number, onTick: (progress: number) => void): Promise<void> {
    return new Promise((resolve) => {
      const startTime = performance.now()
      const durationMs = duration * 1000

      const tick = () => {
        const progress = Math.min((performance.now() - startTime) / durationMs, 1)
        onTick(progress)
        if (progress < 1) {
          requestAnimationFrame(tick)
        } else {
          resolve()
        }
      }

      requestAnimationFrame(tick)
    })
  }
}
