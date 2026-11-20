import { marked } from "marked";

function isTableLine(line: string) {
  return line.trim().includes("|");
}

function isListLine(line: string) {
  return /^\s*(?:[-+*]|\d+[.)])\s+/.test(line);
}

function isBlockStart(line: string) {
  const trimmed = line.trimStart();
  return (
    /^#{1,6}\s/.test(trimmed) ||
    trimmed.startsWith(">") ||
    trimmed.startsWith("```") ||
    trimmed.startsWith("$$") ||
    trimmed.startsWith("\\[") ||
    /^---+$/.test(trimmed)
  );
}

function normalizeLineBreaks(markdown: string) {
  const lines = markdown.split("\n");
  const normalized: string[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const next = lines[index + 1];

    normalized.push(line);

    if (next === undefined || line.trim() === "" || next.trim() === "") continue;

    const currentIsList = isListLine(line);
    const nextIsList = isListLine(next);
    const currentIsTable = isTableLine(line);
    const nextIsTable = isTableLine(next);
    const currentIsQuote = line.trimStart().startsWith(">");
    const nextIsQuote = next.trimStart().startsWith(">");
    const currentIsBlock = isBlockStart(line);
    const nextIsBlock = isBlockStart(next);

    if (currentIsList && nextIsList) continue;
    if (currentIsTable && nextIsTable) continue;
    if (currentIsQuote && nextIsQuote) continue;

    if (
      (currentIsQuote && !nextIsQuote) ||
      (nextIsQuote && !currentIsQuote) ||
      currentIsBlock ||
      nextIsBlock ||
      (!currentIsTable && !nextIsTable)
    ) {
      normalized.push("");
    }
  }

  return normalized.join("\n");
}

export function renderMarkdown(markdown: string) {
  return marked.parse(normalizeLineBreaks(markdown), {
    async: false,
    breaks: false,
  });
}
