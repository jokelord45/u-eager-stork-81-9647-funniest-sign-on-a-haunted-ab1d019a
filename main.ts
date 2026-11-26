// Funniest Sign on a Haunted Server Room Door — make.fun bounty entry.
// Writes one funny sign line to /output/entry.txt (or $MAKEFUN_OUTPUT for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "WARNING: THE GHOST IN RACK 7 EATS BACKUPS. DO NOT FEED HIM — HE ALREADY KNOWS YOUR PASSWORD.";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`Wrote ${line.length} chars to ${out}`);
