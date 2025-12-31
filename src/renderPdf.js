import puppeteer from "puppeteer"
import fs from "fs"

export async function renderPdf(html) {
  const browser = await puppeteer.launch()
  const page = await browser.newPage()

  await page.setContent(html, { waitUntil: "networkidle0" })

  await page.pdf({
    path: "dist/songbook.pdf",
    format: "A4",
    printBackground: true,

    displayHeaderFooter: true,

    margin: {
      top: "25mm",
      bottom: "20mm",
      left: "15mm",
      right: "15mm",
    },

    headerTemplate: headerHtml,
    footerTemplate: footerHtml,
  })
  await browser.close()
}

const logoBase64 = fs.readFileSync("data/logo.png").toString("base64")

const headerHtml = `
  <div style="
    width: 100%;
    box-sizing: border-box;
    margin-top: 12mm;
    padding: 0 15mm;
    font-size: 12px;
    font-family: Arial;
  ">
    <div style="
      position: relative;
      display: flex;
      align-items: baseline;
      justify-content: space-between;
    ">
      <div style="margin-bottom: 1mm;">
        Cançoner de Cadència Industrial
      </div>

      <img
        src="data:image/png;base64,${logoBase64}"
        style="height: 60px; 
        position:absolute; 
        bottom: -2mm;
        right: 0;"
      />
    </div>

    <div style="
      border-bottom: 2px solid #1eb8ff;
      margin-top: 4px;
    "></div>
  </div>
`

const footerHtml = `
  <div style="
    width: 100%;
    margin-bottom: 8mm;
    box-sizing: border-box;
    padding: 0 15mm;
    font-size: 12px;
    font-family: Arial;
    text-align: center;
  ">
    <div style="
      border-top: 2px solid #1eb8ff;
      margin-bottom: 4px;
    "></div>

    <span class="pageNumber"></span>
  </div>
`
