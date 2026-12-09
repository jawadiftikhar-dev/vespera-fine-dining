import fs from 'node:fs/promises'

await fs.copyFile('dist/index.html', 'dist/404.html')
await fs.writeFile('dist/.nojekyll', '')
console.log('GitHub Pages extras written: dist/404.html, dist/.nojekyll')
