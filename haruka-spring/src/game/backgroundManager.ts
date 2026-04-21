import { Assets, Container, Sprite, Texture } from 'pixi.js'

export type BackgroundId =
  | 'classroom_day'
  | 'classroom_evening'
  | 'hallway_day'
  | 'rooftop_day'
  | 'rooftop_sunset'

const STAGE_W = 1280
const STAGE_H = 720

export class BackgroundManager {
  readonly container: Container
  private current: Sprite
  private next: Sprite
  currentId: BackgroundId | null = null

  constructor() {
    this.container = new Container()
    this.current = new Sprite()
    this.next = new Sprite()
    this.next.alpha = 0
    this.container.addChild(this.current, this.next)
  }

  async preload(ids: BackgroundId[]) {
    await Promise.all(
      ids.map((id) => Assets.load(`/assets/backgrounds/${id}.png`))
    )
  }

  async crossFade(newId: BackgroundId, duration = 0.8): Promise<void> {
    if (newId === this.currentId) return

    const texture = (await Assets.load(
      `/assets/backgrounds/${newId}.png`
    )) as Texture

    this.next.texture = texture
    this.fitToStage(this.next)
    this.next.alpha = 0
    this.currentId = newId

    return new Promise((resolve) => {
      const startTime = performance.now()
      const durationMs = duration * 1000

      const tick = () => {
        const progress = Math.min((performance.now() - startTime) / durationMs, 1)
        const ease = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2

        this.current.alpha = 1 - ease
        this.next.alpha = ease

        if (progress < 1) {
          requestAnimationFrame(tick)
        } else {
          // 전환 완료: next → current 로 교체
          this.current.texture = this.next.texture
          this.fitToStage(this.current)
          this.current.alpha = 1
          this.next.alpha = 0
          resolve()
        }
      }

      requestAnimationFrame(tick)
    })
  }

  async show(id: BackgroundId) {
    const texture = (await Assets.load(
      `/assets/backgrounds/${id}.png`
    )) as Texture
    this.current.texture = texture
    this.fitToStage(this.current)
    this.current.alpha = 1
    this.currentId = id
  }

  private fitToStage(sprite: Sprite) {
    if (!sprite.texture || sprite.texture.width === 0) return
    sprite.width = STAGE_W
    sprite.height = STAGE_H
    sprite.x = 0
    sprite.y = 0
  }
}
