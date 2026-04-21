import { Application, Container } from 'pixi.js'
import { BackgroundManager } from './backgroundManager'
import { CharacterLayer } from './characterLayer'
import type { CharacterId } from './flagManager'

const STAGE_W = 1280
const STAGE_H = 720

export interface DialogueLine {
  character?: CharacterId | null
  text: string
  expression?: 'smile' | 'sad' | 'blush' | 'neutral'
  background?: string
  onComplete?: () => void
}

class GameEngine {
  private app: Application | null = null
  private bgManager: BackgroundManager | null = null
  private characters: Map<CharacterId, CharacterLayer> = new Map()
  private uiContainer: Container | null = null

  private onDialogueUpdate: ((line: DialogueLine | null) => void) = () => {}
  private onChoiceRequest: ((choices: Choice[]) => void) = () => {}

  async init(canvas: HTMLCanvasElement) {
    this.app = new Application()
    await this.app.init({
      canvas,
      width: STAGE_W,
      height: STAGE_H,
      background: 0x000000,
      antialias: true,
      autoDensity: true,
      resolution: window.devicePixelRatio || 1,
    })

    this.bgManager = new BackgroundManager()
    this.app.stage.addChild(this.bgManager.container)

    this.uiContainer = new Container()
    this.app.stage.addChild(this.uiContainer)

    await this.initCharacters()
  }

  private async initCharacters() {
    const ids: CharacterId[] = ['haru', 'sei', 'rina']
    for (const id of ids) {
      const layer = new CharacterLayer(id)
      this.characters.set(id, layer)
      this.uiContainer!.addChild(layer.container)
    }
  }

  getCharacter(id: CharacterId): CharacterLayer {
    const char = this.characters.get(id)
    if (!char) throw new Error(`Character '${id}' not found`)
    return char
  }

  get background(): BackgroundManager {
    if (!this.bgManager) throw new Error('Engine not initialized')
    return this.bgManager
  }

  setDialogueHandler(cb: (line: DialogueLine | null) => void) {
    this.onDialogueUpdate = cb
  }

  setChoiceHandler(cb: (choices: Choice[]) => void) {
    this.onChoiceRequest = cb
  }

  showDialogue(line: DialogueLine) {
    this.onDialogueUpdate(line)
  }

  clearDialogue() {
    this.onDialogueUpdate(null)
  }

  showChoices(choices: Choice[]) {
    this.onChoiceRequest(choices)
  }

  destroy() {
    this.app?.destroy()
    this.app = null
  }
}

export interface Choice {
  text: string
  onSelect: () => void
}

export const engine = new GameEngine()
