// A dog's Yelp review of its human, served as a tiny deterministic
// program. The review itself lives in entry.txt beside this file;
// this script only guards the 1-199 character, single-line gate and
// copies the line to the output folder the grader mounts
// (MAKEFUN_OUTPUT_DIR wins when set, otherwise /output).
// Node.js 22 standard library only: no network, no clock, no dice,
// so two runs produce byte-identical output — two stars, both times.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 199;
const folderOfThisFile = dirname(fileURLToPath(import.meta.url));
const review = readFileSync(join(folderOfThisFile, "entry.txt"), "utf8").trim();

function refuse(reason: string): never {
  console.error(`gate refused the review: ${reason}`);
  process.exit(1);
}

if (!review) refuse("nothing but whitespace");
if (review.length > LIMIT) refuse(`${review.length} chars, limit is ${LIMIT}`);
if (review.includes("\n") || review.includes("\r")) refuse("more than one line");

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), review, "utf8");
console.log(`delivered ${review.length} characters of review to ${destination}`);
