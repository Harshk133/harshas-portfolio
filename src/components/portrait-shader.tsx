"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Circle, Dither, Duotone, ImageTexture, Shader } from "shaders/react";

type Tones = { low: string; high: string; lensLow: string; lensHigh: string };

function readTones(): Tones | null {
  if (typeof window === "undefined") return null;
  const css = getComputedStyle(document.documentElement);
  const read = (name: string) => css.getPropertyValue(name).trim();
  const tones = {
    low: read("--shader-low"),
    high: read("--shader-high"),
    lensLow: read("--shader-lens-low"),
    lensHigh: read("--shader-lens-high"),
  };
  return tones.low && tones.high ? tones : null;
}

/**
 * The portrait as a machine would read it: an ordered dither in the
 * page's two tones. A lens follows the pointer and shows the photograph
 * itself, in black and white. Without WebGPU the canvas stays empty and
 * the plain photograph underneath is what people see.
 */
export function PortraitShader({ src, alt }: { src: string; alt: string }) {
  const { resolvedTheme } = useTheme();
  const [tones, setTones] = useState<Tones | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // wait one frame so next-themes has written the class on <html>
    const frame = requestAnimationFrame(() => setTones(readTones()));
    return () => cancelAnimationFrame(frame);
  }, [resolvedTheme]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-paper-3">
      <img
        src={src}
        alt={alt}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.05] transition-opacity duration-(--dur-short)"
        style={{ opacity: ready ? 0 : 1 }}
      />
      {tones && (
        <Shader
          key={resolvedTheme}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          disableTelemetry
          onReady={() => setReady(true)}
          onUnavailable={() => setReady(false)}
        >
          <Dither
            pattern="bayer8"
            pixelSize={3}
            threshold={0.5}
            spread={0.9}
            colorA={tones.low}
            colorB={tones.high}
          >
            <ImageTexture url={src} objectFit="cover" />
          </Dither>
          <Circle
            id="lens"
            visible={false}
            radius={0.34}
            softness={0.04}
            center={{ type: "mouse-position", smoothing: 0.14, momentum: 0.1 }}
          />
          <Duotone
            colorA={tones.lensLow}
            colorB={tones.lensHigh}
            blend={0.5}
            maskSource="lens"
          >
            <ImageTexture url={src} objectFit="cover" />
          </Duotone>
        </Shader>
      )}
    </div>
  );
}
