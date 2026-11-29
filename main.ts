// main.ts — entry program for post-x-nine-seconds-before-the-20261129-0600.
//
// "Nine seconds before the deadline": the entry is a video post on X, and
// this program's only job is to hand the post's address to the grader by
// copying POST.json from the repository root into the output directory.
//
// Node 22, standard library only. No network, no wall clock, no files
// outside the repository. Run twice, it writes the same bytes twice.
//
// Before copying, the file is read and parsed: a POST.json that is not a
// JSON object is refused loudly instead of being handed to the grader.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(repoRoot, "POST.json");
const postText = readFileSync(postPath, "utf8");
const post = JSON.parse(postText);
if (typeof post !== "object" || post === null || Array.isArray(post)) {
  throw new Error("POST.json must be a JSON object");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POST.json"), postText);
