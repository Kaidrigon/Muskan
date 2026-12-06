
export const DEFAULT_PRODUCT_PALETTE = [
  "#e4b9bc",
  "#efe8dc",
  "#b8975a",
];

type ColorBucket = {
  r: number;
  g: number;
  b: number;
  count: number;
};

function colorDistance(a: ColorBucket, b: ColorBucket) {
  return Math.sqrt(
    (a.r - b.r) ** 2 +
    (a.g - b.g) ** 2 +
    (a.b - b.b) ** 2
  );
}

function getSaturation(color: ColorBucket) {
  const max = Math.max(color.r, color.g, color.b) / 255;
  const min = Math.min(color.r, color.g, color.b) / 255;

  if (max === 0) return 0;

  return (max - min) / max;
}

function toHex(color: ColorBucket) {
  return (
    "#" +
    [color.r, color.g, color.b]
      .map((value) =>
        Math.round(value).toString(16).padStart(2, "0")
      )
      .join("")
  );
}

export function extractPaletteFromImageElement(
  image: HTMLImageElement
): string[] {
  if (!image.complete || !image.naturalWidth || !image.naturalHeight) {
    return [...DEFAULT_PRODUCT_PALETTE];
  }

  try {
    const size = 96;
    const canvas = document.createElement("canvas");

    canvas.width = size;
    canvas.height = size;

    const context = canvas.getContext("2d", {
      willReadFrequently: true,
    });

    if (!context) {
      return [...DEFAULT_PRODUCT_PALETTE];
    }

    // Preserve the original image proportions.
    const scale = Math.min(
      size / image.naturalWidth,
      size / image.naturalHeight
    );

    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;

    context.clearRect(0, 0, size, size);

    context.drawImage(
      image,
      (size - width) / 2,
      (size - height) / 2,
      width,
      height
    );

    const pixels = context.getImageData(
      0,
      0,
      size,
      size
    ).data;

    const buckets = new Map<string, ColorBucket>();

    // Sample every second pixel to keep this lightweight.
    for (let i = 0; i < pixels.length; i += 8) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      const alpha = pixels[i + 3];

      // Ignore transparent background pixels.
      if (alpha < 100) continue;

      // Group nearby colours into the same bucket.
      const qr = Math.min(255, Math.round(r / 24) * 24);
      const qg = Math.min(255, Math.round(g / 24) * 24);
      const qb = Math.min(255, Math.round(b / 24) * 24);

      const key = `${qr},${qg},${qb}`;

      const bucket = buckets.get(key) ?? {
        r: 0,
        g: 0,
        b: 0,
        count: 0,
      };

      bucket.r += r;
      bucket.g += g;
      bucket.b += b;
      bucket.count += 1;

      buckets.set(key, bucket);
    }

    // Calculate the average colour of each bucket.
    const colors = Array.from(buckets.values())
      .map((bucket) => ({
        r: bucket.r / bucket.count,
        g: bucket.g / bucket.count,
        b: bucket.b / bucket.count,
        count: bucket.count,
      }))
      .sort((a, b) => b.count - a.count);

    if (colors.length === 0) {
      return [...DEFAULT_PRODUCT_PALETTE];
    }

    // Most common colour becomes the base.
    const base = colors[0];

    // Find a noticeably different supporting colour.
    const support =
      colors.find(
        (color) => colorDistance(color, base) > 38
      ) ??
      colors[1] ??
      base;

    // Find a distinct, more MUSKANtic accent colour.
    const accentCandidates = colors
      .filter(
        (color) =>
          color.count >= 2 &&
          getSaturation(color) > 0.18 &&
          colorDistance(color, base) > 30 &&
          colorDistance(color, support) > 20
      )
      .sort(
        (a, b) =>
          getSaturation(b) * Math.log2(b.count + 1) -
          getSaturation(a) * Math.log2(a.count + 1)
      );

    const accent =
      accentCandidates[0] ??
      colors.find(
        (color) => color !== base && color !== support
      ) ??
      support;

    return [
      toHex(base),
      toHex(support),
      toHex(accent),
    ];
  } catch (error) {
    console.error("Could not extract product colours:", error);
    return [...DEFAULT_PRODUCT_PALETTE];
  }
}
