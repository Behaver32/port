import { promises as fs } from "node:fs";
import path from "node:path";

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const PREFERRED_SEQUENCE_COUNT = 240;

const buildExpectedEzgifSequence = () =>
  Array.from({ length: PREFERRED_SEQUENCE_COUNT }, (_, index) => {
    const frame = String(index + 1).padStart(3, "0");
    return `ezgif-frame-${frame}.jpg`;
  });

const getAvailableEzgifSequence = (files: string[]) => {
  const expected = buildExpectedEzgifSequence();
  const fileSet = new Set(files.map((file) => file.toLowerCase()));
  return expected.filter((file) => fileSet.has(file.toLowerCase()));
};

export async function GET() {
  const sequenceDir = path.join(process.cwd(), "public", "sequence");
  const expectedSequence = buildExpectedEzgifSequence();

  try {
    const files = await fs.readdir(sequenceDir);
    const preferredSequence = getAvailableEzgifSequence(files);
    const complete = preferredSequence.length === PREFERRED_SEQUENCE_COUNT;

    return NextResponse.json({
      pattern: "ezgif-240",
      complete,
      expectedCount: PREFERRED_SEQUENCE_COUNT,
      availableCount: preferredSequence.length,
      missingCount: PREFERRED_SEQUENCE_COUNT - preferredSequence.length,
      files: complete ? expectedSequence : preferredSequence,
    });
  } catch {
    return NextResponse.json({
      pattern: "ezgif-240",
      complete: false,
      expectedCount: PREFERRED_SEQUENCE_COUNT,
      availableCount: 0,
      missingCount: PREFERRED_SEQUENCE_COUNT,
      files: [],
    });
  }
}

