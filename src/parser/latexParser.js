export function parseSong(input) {
  const lines = input.split("\n").map((l) => l.trim())

  const title = lines[0]
  const artist = lines[1]

  const id = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

  const sections = []
  let currentSection = null

  const sectionTitleMap = {
    intro: "Intro",
    verse: "Vers",
    chorus: "Tornada",
    bridge: "Pont",
  }

  for (let i = 2; i < lines.length; i++) {
    const line = lines[i]

    // Detecta secció <Verse 1>, <Chorus>, etc.
    const sectionMatch = line.match(/^<(.+)>$/)
    if (sectionMatch) {
      const rawTitle = sectionMatch[1]
      const lower = rawTitle.toLowerCase()

      let title = rawTitle
      for (const key in sectionTitleMap) {
        if (lower.startsWith(key)) {
          const num = rawTitle.match(/\d+/)
          title = sectionTitleMap[key] + (num ? " " + num[0] : "")
        }
      }

      currentSection = {
        title,
        lines: [],
      }
      sections.push(currentSection)
      continue
    }

    if (!currentSection || line === "") continue

    // Ignora línies només d'acords
    //if (/^\[.*\]$/.test(line.replace(/\s+/g, ""))) continue

    // Normalitza els acords: [\A m] → [\Am]
    const normalizedLine = line.replace(
      /\[\\([A-G])\s*(m|sus2|sus4|dim|aug)?\]/g,
      (_, note, modifier) => `[\\${note}${modifier || ""}]`
    )

    currentSection.lines.push(normalizedLine)
  }

  return {
    id,
    title,
    artist,
    sections,
  }
}

export function parseLine(line) {
  const chordRegex = /\[\\?(.*?)\]/g
  let result = ""
  let lastIndex = 0
  let match

  while ((match = chordRegex.exec(line)) !== null) {
    const chord = match[1]
    const start = match.index

    // text abans de l'acord
    result += line.slice(lastIndex, start)

    // lletra següent a l'acord
    const nextCharIndex = chordRegex.lastIndex
    const nextChar = line[nextCharIndex] || ""

    // wrap en span
    result += `<span class=${
      (nextChar == " " || nextChar == "") && start != 0 ? "space" : "word"
    }>${nextChar}<span class="chord">${chord}</span></span>`

    lastIndex = nextCharIndex + 1 // avançar després de la lletra
  }

  // afegim text restant
  result += line.slice(lastIndex)

  return result
}
