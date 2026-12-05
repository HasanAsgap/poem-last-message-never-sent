// A Poem for the Last Message You Never Sent.
// Writes one original poem to /output/entry.txt and reads it back to
// verify the bytes. Deterministic: no randomness, no clock, no network.
// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
// The poem: twelve words typed in November and never sent. The image
// that carries it is the draft itself — a drawer opened every few
// months, a comma changed, closed again — and the closing line turns
// the unsent sentence into something that outlives the writer. The
// poem shows the ritual of keeping the message; it never explains it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One clear message per broken gate, so a failed run says exactly why.
function fail(message: string): never {
  throw new Error(`entry invalid: ${message}`);
}

const POEM_LINES = [
  "It lives in my drafts, that message —",
  "twelve words I typed in November",
  "and never sent: I'm sorry. I miss you.",
  "I hope you're happy. Please come home.",
  "",
  "Every few months I open it like a drawer,",
  "read it back, change a comma, close it again.",
  "My phone calls it unfinished business.",
  "",
  "So do I. It will outlive us both,",
  "this sentence, unsent, still waiting",
  "for a braver version of me.",
];

const POEM = POEM_LINES.join("\n");

// Kit gate: 1 to 1000 characters, not only white space.
const chars = [...POEM].length;
if (chars < 1 || chars > 1000) fail(`${chars} characters, gate is 1-1000`);
if (!POEM.trim()) fail("only white space");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, POEM, "utf8");

// Read-back gate: the file must hold exactly what we wrote, and it is
// the last check before the run reports success.
const back = readFileSync(outPath, "utf8");
if (back !== POEM) fail("read-back mismatch");

console.log(
  `wrote ${outPath}: ${chars} characters, ${Buffer.byteLength(POEM, "utf8")} bytes`,
);
