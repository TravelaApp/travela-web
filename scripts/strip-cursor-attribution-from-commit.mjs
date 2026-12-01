#!/usr/bin/env node
/**
 * commit-msg helper: remove Cursor agent attribution trailers.
 * Invoked from .githooks/commit-msg (see documentation in README).
 */
import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  process.exit(0);
}

const original = readFileSync(file, "utf8");
const filtered = original
  .split(/\r?\n/)
  .filter((line) => {
    const t = line.trim();
    if (/^Co-authored-by:\s*Cursor\s*</i.test(t)) return false;
    if (/^Made-with:\s*Cursor/i.test(t)) return false;
    return true;
  });

let out = filtered.join("\n");
if (original.endsWith("\n") && !out.endsWith("\n")) {
  out += "\n";
}

if (out !== original) {
  writeFileSync(file, out, "utf8");
}