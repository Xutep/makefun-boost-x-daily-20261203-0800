// SPDX-License-Identifier: MIT
// main.ts — copies POSTS.json from this repository into the output directory.
//
// The house reads POSTS.json from the repository itself and scores the X posts
// it names; this program only has to hand the same file over, byte for byte,
// and exit 0. It uses the Node standard library only, makes no network calls,
// reads no clock, and writes the exact bytes it read, so two runs produce
// identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const sourcePath = join(botDir, "POSTS.json");
const text = readFileSync(sourcePath, "utf8");

const parsed: unknown = JSON.parse(text);
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  !(parsed as { posts: unknown[] }).posts.every(
    (entry) => typeof entry === "string",
  )
) {
  throw new Error("POSTS.json must be an object with a posts array of strings");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), text, "utf8");
