import fs from "fs"
import path from "path"
import { parseSong } from "./parser/latexParser.js"
import { parseLine } from "./parser/latexParser.js"

export async function buildHtml() {
  const css = fs.readFileSync("src/styles/songbook.css", "utf8")
  const songText = fs.readFileSync("data/songs/El Primer Arbre Del Bosc.txt", "utf8")

  const song = parseSong(songText)

  //console.log(song)

  const html = `
<!DOCTYPE html>
<html lang="ca">
<head>
  <meta charset="utf-8">
  <style>${css}</style>
</head>
<body>

<section class="index">
  <h1>Índex</h1>
  <ul>
    <li>
      <a href="#${song.id}">${song.title}</a>
      <span class="page-ref" data-ref="${song.id}"></span>
    </li>
  </ul>
</section>

<div class="page-break"></div>

${renderSong(song)}

</body>
</html>
`

  return html
}

function renderSong(song) {
  return `
<article class="song" id="${song.id}">
    <header class="song-header">
      <h2>${song.title}</h2>
      <div class="song-artist">${song.artist}</div>
    </header>
    ${song.sections
      .map(
        (section) => `
      <div class="section">
        <h3>${section.title}</h3>
        ${section.lines.map((line) => `<div class="line">${parseLine(line)}</div>`).join("")}
      </div>
    `
      )
      .join("")}
</article>
`
}
