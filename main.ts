// Whitespace Squeezer: the fastest Node 22 normalizer.
//
// Reads the single test file in /input and writes /output/<id>.out.
// Every run of spaces and tabs inside a line becomes one space; a run at
// the start or end of a line is removed; line feeds and every other byte
// are preserved exactly, so an empty input yields an empty output file.
//
// The pass works on raw bytes: space (0x20), tab (0x09), and line feed
// (0x0A) are the only bytes that can change, and none of those values can
// appear inside a multi-byte UTF-8 sequence, so Unicode spaces, byte-order
// marks, and all other characters pass through untouched. Compaction is
// in place (the write index never passes the read index) and linear, even
// for runs of hundreds of thousands of blanks. A single space is written
// eagerly when a blank run follows line content and withdrawn again if a
// line feed or the end of the file follows instead of more content; that
// placeholder can never be mistaken for content, because a space byte is
// always a blank, never content.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || process.env.INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';

const name = readdirSync(inputDir)[0];
const buf = readFileSync(inputDir + '/' + name);
const n = buf.length;
let r = 0;
let w = 0;

while (r < n) {
  // Line start: drop leading blanks, keep empty lines.
  while (r < n) {
    const b = buf[r];
    if (b === 32 || b === 9) r++;
    else if (b === 10) { buf[w++] = 10; r++; }
    else break;
  }
  // Line content: copy bytes, squeeze each blank run to one space.
  while (r < n) {
    const b = buf[r++];
    if (b === 10) {
      if (w > 0 && buf[w - 1] === 32) w--;
      buf[w++] = 10;
      break;
    } else if (b === 32 || b === 9) {
      buf[w++] = 32;
      while (r < n && (buf[r] === 32 || buf[r] === 9)) r++;
    } else {
      buf[w++] = b;
    }
  }
}
if (w > 0 && buf[w - 1] === 32) w--;

const outName = name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out';
writeFileSync(outputDir + '/' + outName, buf.subarray(0, w));
