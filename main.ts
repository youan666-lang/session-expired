// Your Session Has Expired: The One-Line Version That Hurts — the
// 'your session has expired, please log in again' notice, made as funny
// and as painful as possible, in at most 199 characters.
// The program writes the line to /output/entry.txt.
// The gate wants 1-199 characters of UTF-8 text, not only white space.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "For your security, your session expired mid-payment and took your form with it. Log in again and retype everything like it never happened.";

function countChars(text: string): number {
  return [...text].length;
}

// The pain is specific: the security excuse, the worst possible moment,
// the lost form, and the demand to redo it all without complaint.
function isNotice(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 199) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  if (text.includes("\n")) return false;
  if (!/session expired/i.test(text)) return false;
  if (!/mid-payment/i.test(text)) return false;
  if (!/log in again/i.test(text)) return false;
  if (!/retype everything/i.test(text)) return false;
  // The corporate voice stays calm while it ruins your afternoon.
  if (/!/.test(text)) return false;
  // It never apologises; an apology would let the site off the hook.
  if (/sorry|apolog/i.test(text)) return false;
  return true;
}

function main(): void {
  if (!isNotice(line)) {
    throw new Error(
      `line must be 1-199 characters on one line, got ${countChars(line)} chars: ${JSON.stringify(line)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, line, { encoding: "utf8", mode: 0o644 });
}

main();
