// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261129-2300). Node 22, standard library only.
//
// What this program does is deliberately tiny: it takes the POSTS.json
// that sits at the repository root and places an identical copy at
// /output/POSTS.json, then exits 0. The posts themselves are the entry
// — up to four of the entrant's own posts on X, each quoting or directly
// replying to a different one of @makefunai's newest posts, each carrying
// make.fun (or @makefunai) and the account's play code in its own words.
// The house reads POSTS.json from the repository and the posts' likes,
// reposts and quotes from X; nothing this program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

if (!existsSync(source)) {
  console.error(`No POSTS.json found at ${source}; nothing to hand in.`);
  process.exit(1);
}

// Fail loudly on malformed JSON instead of handing in a broken list.
try {
  const parsed = JSON.parse(readFileSync(source, 'utf8'));
  if (!parsed || !Array.isArray(parsed.posts)) {
    throw new Error('POSTS.json must be an object with a "posts" array');
  }
} catch (err) {
  console.error(`POSTS.json at ${source} is not usable: ${(err as Error).message}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`Could not copy POSTS.json to ${target}: ${(err as Error).message}`);
  process.exit(1);
}
