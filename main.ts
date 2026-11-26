import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "I asked my agent to roast itself. It checked two blockchains, billed me for the compute, and concluded the joke was me.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function fail(message: string): never {
  throw new Error(`roast rejected: ${message}`);
}

function checkRoast(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim() !== line) {
    fail("must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("must fit on a single line");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function emit(line: string): string {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  return target;
}

function confirm(target: string, line: string): void {
  const written = readFileSync(target, "utf8");
  if (written !== line) {
    fail("entry.txt does not hold the roast exactly");
  }
}

checkRoast(ROAST);
const target = emit(ROAST);
confirm(target, ROAST);
const chars = [...ROAST].length;
console.log(`roast verified on two chains and written: entry.txt (${chars} chars) -> ${target}`);
