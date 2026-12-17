import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Backup Was Fiction (the restore drill is next quarter)";

if (line.length < 1 || line.length > 140) {
  throw new Error(`Line must be 1-140 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Line must be a single line");
}

const openParen = line.indexOf(" (");
if (openParen === -1 || !line.endsWith(")")) {
  throw new Error("Line must end with a parenthetical reason");
}

const headline = line.slice(0, openParen).trim();
const words = headline.split(/\s+/).filter(Boolean);
if (words.length !== 3) {
  throw new Error(`Headline must be exactly three words, got ${words.length}`);
}

const reason = line.slice(openParen + 2, -1).trim();
if (!reason) {
  throw new Error("Parenthetical reason must not be empty");
}
if (reason.includes("(") || reason.includes(")")) {
  throw new Error("Parenthetical reason must not contain nested parentheses");
}
if (line !== line.trim()) {
  throw new Error("Line must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
