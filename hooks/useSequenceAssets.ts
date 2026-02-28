"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { CRITICAL_UI_ASSETS } from "@/lib/constants/assets";
import type { FrameAsset, PreloadChapter, SequenceManifestResponse } from "@/lib/types/sequence";
import { getPerformanceMode } from "@/lib/utils/sequence";

type Status = "idle" | "loading" | "ready" | "error";

interface UseSequenceAssetsResult {
  status: Status;
  error: string | null;
  progress: number;
  chapter: PreloadChapter;
  loadedCount: number;
  totalCount: number;
  frameCount: number;
  frames: FrameAsset[];
  retry: () => void;
  performanceMode: boolean;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const disposeFrames = (assets: FrameAsset[]) => {
  assets.forEach((asset) => {
    if (typeof ImageBitmap !== "undefined" && asset.image instanceof ImageBitmap) {
      asset.image.close();
    }
  });
};

const loadImageElement = async (src: string): Promise<HTMLImageElement> => {
  const image = new Image();
  image.decoding = "async";
  image.src = src;

  if (image.decode) {
    try {
      await image.decode();
      return image;
    } catch {
      // Fall through to load event below.
    }
  }

  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error(`Failed to decode image: ${src}`));
  });

  return image;
};

const blobToFrame = async (src: string): Promise<FrameAsset> => {
  const response = await fetch(src, { cache: "force-cache" });
  if (!response.ok) {
    throw new Error(`Failed loading frame: ${src}`);
  }

  const blob = await response.blob();

  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(blob);
      return {
        src,
        image: bitmap,
        width: bitmap.width,
        height: bitmap.height,
      };
    } catch {
      // Fallback to HTMLImageElement.
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  try {
    const image = await loadImageElement(objectUrl);
    return {
      src,
      image,
      width: image.naturalWidth,
      height: image.naturalHeight,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
};

export const useSequenceAssets = (): UseSequenceAssetsResult => {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [chapter, setChapter] = useState<PreloadChapter>("Loading Frames");
  const [loadedCount, setLoadedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [frames, setFrames] = useState<FrameAsset[]>([]);
  const [retrySeed, setRetrySeed] = useState(0);

  const mountedRef = useRef(true);
  const framesRef = useRef<FrameAsset[]>([]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      disposeFrames(framesRef.current);
      framesRef.current = [];
    };
  }, []);

  const retry = useCallback(() => {
    setRetrySeed((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const abortController = new AbortController();
    const timeout = window.setTimeout(() => {
      if (!cancelled && mountedRef.current) {
        setStatus("error");
        setError("Sequence loading timed out. Please verify ezgif-frame-001.jpg ... ezgif-frame-240.jpg and retry.");
      }
    }, 90000);

    const run = async () => {
      setStatus("loading");
      setError(null);
      setProgress(0);
      setChapter("Loading Frames");
      setLoadedCount(0);
      disposeFrames(framesRef.current);
      framesRef.current = [];
      setFrames([]);

      try {
        const manifestResponse = await fetch("/api/sequence", {
          cache: "no-store",
          signal: abortController.signal,
        });

        if (!manifestResponse.ok) {
          throw new Error("Unable to read sequence manifest.");
        }

        const manifest = (await manifestResponse.json()) as SequenceManifestResponse;
        if (manifest.pattern !== "ezgif-240") {
          throw new Error("Unexpected sequence manifest format.");
        }

        if (manifest.availableCount === 0) {
          throw new Error(
            "No ezgif frames found. Add files in /public/sequence using ezgif-frame-001.jpg ... ezgif-frame-240.jpg.",
          );
        }

        if (!manifest.complete) {
          throw new Error(
            `Sequence incomplete: found ${manifest.availableCount}/${manifest.expectedCount} files (missing ${manifest.missingCount}).`,
          );
        }

        const sequenceUrls = manifest.files.map((file) => `/sequence/${file}`);
        const total = sequenceUrls.length + CRITICAL_UI_ASSETS.length;
        setTotalCount(total);

        let loaded = 0;
        const updateProgress = () => {
          loaded += 1;
          if (cancelled || !mountedRef.current) {
            return;
          }

          setLoadedCount(loaded);
          setProgress(Math.min(100, Math.round((loaded / total) * 100)));
        };

        const results: Array<FrameAsset | null> = new Array(sequenceUrls.length).fill(null);
        const failedSources: string[] = [];
        const lowPerf = getPerformanceMode();
        const concurrency = lowPerf ? 2 : 4;
        let queueIndex = 0;

        const workers = Array.from({ length: concurrency }).map(async () => {
          while (!cancelled) {
            const current = queueIndex;
            queueIndex += 1;

            if (current >= sequenceUrls.length) {
              break;
            }

            const src = sequenceUrls[current];
            try {
              const frame = await blobToFrame(src);
              results[current] = frame;
            } catch {
              results[current] = null;
              failedSources.push(src);
            } finally {
              updateProgress();
              await wait(0);
            }
          }
        });

        await Promise.all(workers);
        const nextFrames = results.filter((frame): frame is FrameAsset => Boolean(frame));

        if (nextFrames.length !== sequenceUrls.length) {
          throw new Error(
            `Failed to load ${sequenceUrls.length - nextFrames.length} sequence frame(s). Example: ${failedSources[0] ?? "unknown frame"}`,
          );
        }

        setChapter("Preparing Motion");
        await Promise.all(
          CRITICAL_UI_ASSETS.map(async (asset) => {
            try {
              await loadImageElement(asset);
            } catch {
              // Non-blocking; continue preload even if a decorative asset fails.
            } finally {
              updateProgress();
            }
          }),
        );

        setChapter("Optimizing Canvas");
        await wait(220);

        if (!cancelled && mountedRef.current) {
          framesRef.current = nextFrames;
          setFrames(nextFrames);
          setStatus("ready");
          setProgress(100);
        }
      } catch (loadError) {
        if (!cancelled && mountedRef.current) {
          setStatus("error");
          setError(loadError instanceof Error ? loadError.message : "Failed to load assets.");
        }
      } finally {
        window.clearTimeout(timeout);
      }
    };

    run();

    return () => {
      cancelled = true;
      abortController.abort();
      window.clearTimeout(timeout);
    };
  }, [retrySeed]);

  const performanceMode = useMemo(() => getPerformanceMode(), []);

  return {
    status,
    error,
    progress,
    chapter,
    loadedCount,
    totalCount,
    frameCount: frames.length,
    frames,
    retry,
    performanceMode,
  };
};

