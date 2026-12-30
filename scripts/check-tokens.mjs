// 문서가 이름으로 가리키는 토큰이 프론트 design/tokens.json에 아직 있는지 확인한다.
// 프론트에서 토큰을 지우거나 이름을 바꾸면 빌드는 통과해도 해당 페이지가 열리지 않기 때문에, 빌드 전에 막는다.
// 확인하는 곳: src/pages 안에서 size(...) 또는 get(...)이 들어간 줄의 따옴표 문자열
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const tokens = JSON.parse(readFileSync('.frontend/design/tokens.json', 'utf8'))
const names = {
  size: new Set(tokens.size.tokens.map((t) => t.name)),
  color: new Set(tokens.color.tokens.map((t) => t.name)),
}

const missing = []
for (const f of readdirSync('src/pages').filter((f) => f.endsWith('.tsx'))) {
  readFileSync(join('src/pages', f), 'utf8')
    .split('\n')
    .forEach((line, i) => {
      const kind = /\bsize\(/.test(line) ? 'size' : /\bget\(/.test(line) ? 'color' : null
      if (!kind) return
      for (const m of line.matchAll(/'([a-z0-9]+(?:-[a-z0-9]+)+)'/g)) {
        if (!names[kind].has(m[1])) missing.push(`${f}:${i + 1}  ${m[1]}`)
      }
    })
}

if (missing.length) {
  console.error('프론트에 없는 토큰을 문서가 가리키고 있어요. src/pages에서 해당 이름을 고치세요.')
  for (const m of missing) console.error('  ' + m)
  process.exit(1)
}
console.log('문서가 가리키는 토큰 확인 완료')
