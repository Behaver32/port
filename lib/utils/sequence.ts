import type { FrameAsset } from "@/lib/types/sequence";

const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".bmp", ".svg"];

export const isImageSequenceFile = (file: string) =>
  imageExtensions.some((ext) => file.toLowerCase().endsWith(ext));

export const sortSequenceFiles = (files: string[]) => {
  return [...files].sort((a, b) => {
    const aNum = Number((a.match(/(\d+)(?=\.[a-z]+$)/i) ?? ["-1"])[0]);
    const bNum = Number((b.match(/(\d+)(?=\.[a-z]+$)/i) ?? ["-1"])[0]);

    if (!Number.isNaN(aNum) && !Number.isNaN(bNum) && aNum !== bNum) {
      return aNum - bNum;
    }

    return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
  });
};

export const getPerformanceMode = () => {
  if (typeof navigator === "undefined" || typeof window === "undefined") {
    return false;
  }

  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const tinyViewport = Math.min(window.innerWidth, window.innerHeight) < 700;

  return cores <= 4 || memory <= 4 || (mobile && tinyViewport);
};

export const getCanvasDpr = (performanceMode: boolean) => {
  if (typeof window === "undefined") {
    return 1;
  }

  const raw = window.devicePixelRatio || 1;
  const cap = performanceMode ? 1.25 : 2;
  return Math.min(raw, cap);
};

export const drawCoverToContext = ({
  ctx,
  canvasWidth,
  canvasHeight,
  frame,
}: {
  ctx: CanvasRenderingContext2D;
  canvasWidth: number;
  canvasHeight: number;
  frame: FrameAsset;
}) => {
  const scale = Math.max(canvasWidth / frame.width, canvasHeight / frame.height);
  const drawWidth = frame.width * scale;
  const drawHeight = frame.height * scale;
  const x = (canvasWidth - drawWidth) / 2;
  const y = (canvasHeight - drawHeight) / 2;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(frame.image, x, y, drawWidth, drawHeight);
};

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

