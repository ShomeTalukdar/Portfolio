import { useEffect, useState } from 'react';

/**
 * Generates a smooth 512x512 convex fisheye / barrel-distortion displacement map:
 *   u_src = u * (1 - centerZoom + k * r^2)
 *   v_src = v * (1 - centerZoom + k * r^2)
 * Generated once on mount (zero runtime loop overhead) with smooth sub-texel gradients
 * to prevent stair-step cuts along curved borders.
 */
function generateFisheyeDisplacementDataUrl(): string {
  if (typeof document === 'undefined') return '';

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const imageData = ctx.createImageData(size, size);
  const data = imageData.data;

  // Stronger yet controlled vintage TV convex fisheye curve (corner max = 0.29*2 - 0.09 = 0.49 < 0.5)
  const k = 0.29;
  const c = 0.09;

  for (let y = 0; y < size; y++) {
    const v = (y / (size - 1)) * 2 - 1;
    const v2 = v * v;
    for (let x = 0; x < size; x++) {
      const u = (x / (size - 1)) * 2 - 1;
      const r2 = u * u + v2;

      const radial = k * r2 - c;
      const dx = Math.max(-0.5, Math.min(0.5, u * radial));
      const dy = Math.max(-0.5, Math.min(0.5, v * radial));

      const rByte = Math.max(0, Math.min(255, Math.round((0.5 + dx) * 255)));
      const gByte = Math.max(0, Math.min(255, Math.round((0.5 + dy) * 255)));

      const idx = (y * size + x) * 4;
      data[idx] = rByte;
      data[idx + 1] = gByte;
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL('image/png');
}

function computeFisheyeScale(): number {
  if (typeof window === 'undefined') return 112;
  const minDim = Math.min(window.innerWidth, window.innerHeight);
  return Math.max(48, Math.min(124, Math.round(minDim * 0.13)));
}

/**
 * Single-pass GPU SVG optical fisheye filter (#crt-barrel).
 * Preserves silky 60fps scrolling while curving the entire viewport smoothly like an old CRT tube.
 */
export function CrtBarrelFilterDefs() {
  const [mapUrl] = useState<string>(() => generateFisheyeDisplacementDataUrl());
  const [scale, setScale] = useState<number>(() => computeFisheyeScale());

  useEffect(() => {
    const onResize = () => setScale(computeFisheyeScale());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!mapUrl) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      width="0"
      height="0"
    >
      <defs>
        <filter
          id="crt-barrel"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={mapUrl}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="fisheyeMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="fisheyeMap"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Static zero-overhead curved CRT glass surface:
 *  - Slight curved-glass specular reflections near outer upper/lower rims
 *  - Barely-perceptible dark CRT phosphor micro-texture (zero haze, zero heavy scanlines)
 *  - Clean slight corner vignetting
 */
export function CrtGlassOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div className="crt-micro-raster absolute inset-0" />
      <div className="crt-glass-reflection absolute inset-0" />
      <div className="crt-tube-vignette absolute inset-0" />
    </div>
  );
}
