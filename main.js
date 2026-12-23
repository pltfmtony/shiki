import { transformerNotationFold } from '@shikijs/transformers'
import { codeToHtml } from 'shiki'
import '@shikijs/transformers/style-fold.css'

const code = `before()

// [!code fold:start] Variables
const a = 1
const b = 2
// [!code fold:end]
after()`

document.querySelector('#code').innerHTML = await codeToHtml(code, {
  lang: 'ts',
  theme: 'github-light',
  transformers: [transformerNotationFold()],
})

document.querySelector('#actual').textContent = document.querySelector('#code pre').textContent
document.querySelector('#expected').textContent = code.split('\n').filter(line => !line.includes('[!code')).join('\n')
