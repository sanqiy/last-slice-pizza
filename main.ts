import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, in the voice of the last slice of pizza
// left in the box that nobody took. Cap: 140 characters.
const LINE =
  "Everyone fought over me when I was hot. Now the box lid is half-closed, I'm cold, and the fridge light is the only one who looks at me.";

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("Line must not be empty.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no line breaks.");
  }
  if (line.length > 140) {
    throw new Error(
      `Line is ${line.length} characters, over the 140-character cap.`
    );
  }
}

function main(): void {
  validate(LINE);
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(`Wrote ${LINE.length}-character line to ${outPath}`);
}

main();
