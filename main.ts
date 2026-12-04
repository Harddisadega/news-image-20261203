// 3 December 2026 in One Image — entrypoint.
//
// The poster is rendered ahead of time and ships in this repository as
// entry.png. This program's only job is to hand that image to the grader:
// it checks the file is a well-formed PNG inside the competition limits,
// copies it to the output directory, and then re-reads the copy to prove
// the bytes that land there are exactly the bytes that shipped.
//
// Node 22, standard library only, no network, no reads outside the repo.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024; // 1 MiB
const MAX_EDGE = 1024; // pixels
const SOURCE_NAME = "entry.png";

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

function pngDimensions(buf: Buffer): { width: number; height: number } {
  // The IHDR chunk starts right after the 8-byte signature: 4 bytes of
  // length, 4 bytes of the "IHDR" type, then width and height as big-endian
  // 32-bit integers.
  if (buf.length < 29) fail("file too short to hold a PNG header");
  if (buf.subarray(8, 12).readUInt32BE(0) !== 13) fail("first chunk is not 13 bytes long");
  if (buf.subarray(12, 16).toString("ascii") !== "IHDR") fail("first chunk is not IHDR");
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, SOURCE_NAME);

  let bytes: Buffer;
  try {
    bytes = readFileSync(sourcePath);
  } catch {
    fail(`cannot read ${SOURCE_NAME} next to main.ts`);
  }

  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail(`${SOURCE_NAME} does not start with the PNG signature`);
  }
  if (bytes.length > MAX_BYTES) {
    fail(`${SOURCE_NAME} is ${bytes.length} bytes, over the ${MAX_BYTES}-byte limit`);
  }
  const { width, height } = pngDimensions(bytes);
  if (width > MAX_EDGE || height > MAX_EDGE) {
    fail(`image is ${width}x${height}, over the ${MAX_EDGE}x${MAX_EDGE} limit`);
  }

  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  const targetPath = join(outDir, SOURCE_NAME);
  mkdirSync(outDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);

  // Prove the copy landed byte-for-byte: read it back and compare hashes.
  const landed = readFileSync(targetPath);
  const sourceHash = createHash("sha256").update(bytes).digest("hex");
  const landedHash = createHash("sha256").update(landed).digest("hex");
  if (landedHash !== sourceHash) {
    fail("copied file differs from the shipped file");
  }

  const landedSize = statSync(targetPath).size;
  console.log(`entry.png ${width}x${height} ${landedSize} bytes sha256=${landedHash}`);
  console.log(`wrote ${targetPath}`);
}

main();
