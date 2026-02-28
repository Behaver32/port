export type PreloadChapter = "Loading Frames" | "Preparing Motion" | "Optimizing Canvas";

export interface SequenceManifestResponse {
  pattern: "ezgif-240";
  complete: boolean;
  expectedCount: number;
  availableCount: number;
  missingCount: number;
  files: string[];
}

export interface FrameAsset {
  src: string;
  image: HTMLImageElement | ImageBitmap;
  width: number;
  height: number;
}

