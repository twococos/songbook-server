import { buildHtml } from "./src/buildHtml.js"
import { renderPdf } from "./src/renderPdf.js"

const html = await buildHtml()
await renderPdf(html)

console.log("✔ Cançoner generat a dist/songbook.pdf")
