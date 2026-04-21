const fs = require('fs')
const path = require('path')

const png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
)

const chars = ['haru', 'sei', 'rina']
const exps = ['neutral', 'smile', 'sad', 'blush']
const backgrounds = ['classroom_day', 'classroom_evening', 'hallway_day', 'rooftop_day', 'rooftop_sunset']

for (const c of chars) {
  const dir = path.join('public', 'assets', 'characters', c)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'body.png'), png)
  for (const e of exps) {
    fs.writeFileSync(path.join(dir, `eyes_${e}.png`), png)
    fs.writeFileSync(path.join(dir, `mouth_${e}.png`), png)
  }
  console.log(`✅ ${c} 완료`)
}

const bgDir = path.join('public', 'assets', 'backgrounds')
fs.mkdirSync(bgDir, { recursive: true })
for (const b of backgrounds) {
  fs.writeFileSync(path.join(bgDir, `${b}.png`), png)
}
console.log('✅ 배경 완료')
console.log('🎉 placeholder 생성 완료')
