import 'dotenv/config'
import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const config = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../../assets.config.json'), 'utf-8')
) as typeof import('../../assets.config.json')

// ── ComfyUI 설정 ──────────────────────────────────────────
const COMFY_URL = 'http://127.0.0.1:8188'
const MODEL_NAME = config.comfyui.model          // ex) "anythingV5_PrtRE.safetensors"
const NEGATIVE    = config.comfyui.negative_prompt
const STEPS       = config.comfyui.steps
const CFG         = config.comfyui.cfg
const SAMPLER     = config.comfyui.sampler

// ── 워크플로 빌더 ─────────────────────────────────────────
function buildWorkflow(
  positive: string,
  width: number,
  height: number,
  seed?: number
) {
  const s = seed ?? Math.floor(Math.random() * 2 ** 32)
  return {
    '1': { class_type: 'CheckpointLoaderSimple', inputs: { ckpt_name: MODEL_NAME } },
    '2': { class_type: 'CLIPTextEncode',         inputs: { text: positive,  clip: ['1', 1] } },
    '3': { class_type: 'CLIPTextEncode',         inputs: { text: NEGATIVE,  clip: ['1', 1] } },
    '4': { class_type: 'EmptyLatentImage',       inputs: { width, height, batch_size: 1 } },
    '5': {
      class_type: 'KSampler',
      inputs: {
        model: ['1', 0], positive: ['2', 0], negative: ['3', 0],
        latent_image: ['4', 0],
        seed: s, steps: STEPS, cfg: CFG,
        sampler_name: SAMPLER, scheduler: 'karras', denoise: 1,
      },
    },
    '6': { class_type: 'VAEDecode',   inputs: { samples: ['5', 0], vae: ['1', 2] } },
    '7': { class_type: 'SaveImage',   inputs: { filename_prefix: 'vn_gen', images: ['6', 0] } },
  }
}

// ── ComfyUI API 호출 ──────────────────────────────────────
async function queuePrompt(workflow: object): Promise<string> {
  const res = await fetch(`${COMFY_URL}/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: workflow }),
  })
  if (!res.ok) throw new Error(`Queue failed: ${res.status} ${await res.text()}`)
  const { prompt_id } = (await res.json()) as { prompt_id: string }
  return prompt_id
}

async function waitForResult(promptId: string): Promise<{ filename: string; subfolder: string }> {
  for (let i = 0; i < 300; i++) {
    await new Promise((r) => setTimeout(r, 1000))
    const res  = await fetch(`${COMFY_URL}/history/${promptId}`)
    const data = (await res.json()) as Record<string, {
      outputs?: Record<string, { images?: Array<{ filename: string; subfolder: string; type: string }> }>
    }>
    const entry = data[promptId]
    if (!entry?.outputs) continue
    for (const node of Object.values(entry.outputs)) {
      if (node.images?.length) return node.images[0]
    }
  }
  throw new Error(`Timeout waiting for prompt ${promptId}`)
}

async function downloadOutput(filename: string, subfolder: string, outputPath: string) {
  const url = `${COMFY_URL}/view?filename=${encodeURIComponent(filename)}&subfolder=${encodeURIComponent(subfolder)}&type=output`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Download failed: ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  fs.mkdirSync(path.dirname(outputPath), { recursive: true })
  fs.writeFileSync(outputPath, buf)
}

async function generateImage(positive: string, outputPath: string, w = 512, h = 768) {
  console.log(`  생성 중: ${path.basename(outputPath)}`)
  try {
    const workflow = buildWorkflow(`${config.style.base}, ${positive}`, w, h)
    const id       = await queuePrompt(workflow)
    const { filename, subfolder } = await waitForResult(id)
    await downloadOutput(filename, subfolder, outputPath)
    console.log(`  ✅ 완료: ${outputPath}`)
  } catch (err) {
    console.error(`  ❌ 실패: ${outputPath}`, err)
  }
}

// ── 메인 ──────────────────────────────────────────────────
async function generateAllAssets() {
  // ComfyUI 연결 확인
  try {
    await fetch(`${COMFY_URL}/system_stats`)
  } catch {
    console.error('❌ ComfyUI에 연결할 수 없어요. http://127.0.0.1:8188 에서 실행 중인지 확인하세요.')
    process.exit(1)
  }

  const outBase = path.resolve('public/assets')

  // 캐릭터
  for (const char of config.characters) {
    console.log(`\n[캐릭터] ${char.name} (${char.id})`)
    const dir = path.join(outBase, 'characters', char.id)

    await generateImage(`${char.base_prompt}, ${char.layers.body}`, path.join(dir, 'body.png'), 512, 768)

    for (const [exp, prompt] of Object.entries(char.layers.eyes)) {
      await generateImage(
        `${char.base_prompt}, face close-up, ${prompt}, transparent background`,
        path.join(dir, `eyes_${exp}.png`), 512, 512
      )
    }

    for (const [exp, prompt] of Object.entries(char.layers.mouth)) {
      await generateImage(
        `${char.base_prompt}, mouth close-up, ${prompt}, transparent background`,
        path.join(dir, `mouth_${exp}.png`), 512, 512
      )
    }
  }

  // 배경
  console.log('\n[배경]')
  const bgDir = path.join(outBase, 'backgrounds')
  for (const bg of config.backgrounds) {
    for (const variant of bg.variants) {
      const lighting =
        variant === 'evening' ? 'warm evening light, golden hour indoors' :
        variant === 'sunset'  ? 'sunset sky, orange pink clouds' :
        'bright daytime natural light'
      await generateImage(`${bg.prompt}, ${lighting}`, path.join(bgDir, `${bg.id}_${variant}.png`), 1024, 576)
    }
  }

  console.log('\n🎉 완료!')
}

generateAllAssets().catch(console.error)
