"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const VERTEX_SHADER = `
precision mediump float;

attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix0;
uniform float uTime;
uniform float uHover;

varying vec2 vTextureCoord;

void main() {
  vec3 vertexPosition = aVertexPosition;
  float wave = sin(vertexPosition.y * 3.4 + uTime * 1.3) * cos(vertexPosition.x * 2.6 + uTime * 0.9);
  vertexPosition.z += wave * 0.05 * uHover;
  vertexPosition.xy *= 1.0 + 0.012 * uHover;
  gl_Position = uPMatrix * uMVMatrix * vec4(vertexPosition, 1.0);
  vTextureCoord = (uTextureMatrix0 * vec4(aTextureCoord, 0.0, 1.0)).xy;
}
`;

const FRAGMENT_SHADER = `
precision mediump float;

uniform sampler2D uSampler0;
uniform float uTime;
uniform float uHover;
uniform vec2 uMouse;

varying vec2 vTextureCoord;

void main() {
  vec2 uv = vTextureCoord;
  float dist = distance(uv, uMouse);
  vec2 dir = normalize(uv - uMouse + vec2(0.0001));
  float ripple = sin(dist * 30.0 - uTime * 4.0) * 0.008 * uHover * smoothstep(0.85, 0.0, dist);
  vec2 displaced = clamp(uv + dir * ripple, vec2(0.002), vec2(0.998));

  float red = texture2D(uSampler0, clamp(displaced + dir * ripple * 0.55, vec2(0.002), vec2(0.998))).r;
  float green = texture2D(uSampler0, displaced).g;
  float blue = texture2D(uSampler0, clamp(displaced - dir * ripple * 0.55, vec2(0.002), vec2(0.998))).b;

  vec3 color = vec3(red, green, blue);
  color += vec3(0.035, 0.022, 0.0) * uHover * smoothstep(0.9, 0.1, dist);
  gl_FragColor = vec4(color, 1.0);
}
`;

type CurtainsImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
};

type Status = "idle" | "ready" | "failed";

/**
 * curtains.js WebGL image plane: a warm ripple + chromatic shimmer follows the cursor.
 * A plain next/image sits underneath as a safe fallback (no WebGL, reduced motion, errors).
 */
export default function CurtainsImage({ src, alt, sizes, className }: CurtainsImageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const root = rootRef.current;
    const host = hostRef.current;
    const planeEl = planeRef.current;
    const img = imgRef.current;
    if (!root || !host || !planeEl || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let readyFlag = false;
    let curtains: import("curtainsjs").Curtains | null = null;
    const hover = { value: 0, target: 0 };
    const mouse = { x: 0.5, y: 0.5 };

    const onEnter = () => {
      hover.target = 1;
    };
    const onLeave = () => {
      hover.target = 0;
    };
    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      mouse.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      mouse.y = Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height));
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointermove", onMove, { passive: true });

    const init = async () => {
      try {
        const { Curtains, Plane } = await import("curtainsjs");
        if (cancelled) return;

        host.replaceChildren();
        curtains = new Curtains({
          container: host,
          pixelRatio: Math.min(window.devicePixelRatio || 1, 1.75),
          watchScroll: false,
          autoResize: true,
          antialias: true,
          alpha: false,
          production: true,
        });

        curtains.onError(() => {
          if (cancelled) return;
          setStatus("failed");
          try {
            curtains?.dispose();
          } catch {
            /* noop */
          }
        });

        const plane = new Plane(curtains, planeEl, {
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          widthSegments: 26,
          heightSegments: 26,
          uniforms: {
            uTime: { name: "uTime", type: "1f", value: 0 },
            uHover: { name: "uHover", type: "1f", value: 0 },
            uMouse: { name: "uMouse", type: "2f", value: new Float32Array([0.5, 0.5]) },
          },
        });

        plane.onRender(() => {
          if (cancelled) return;
          const timeUniform = plane.uniforms.uTime;
          const hoverUniform = plane.uniforms.uHover;
          const mouseUniform = plane.uniforms.uMouse;
          if (timeUniform) timeUniform.value = performance.now() / 1000;
          if (hoverUniform) {
            const value = typeof hoverUniform.value === "number" ? hoverUniform.value : 0;
            hover.value = value + (hover.target - value) * 0.085;
            hoverUniform.value = hover.value;
          }
          if (mouseUniform && mouseUniform.value instanceof Float32Array) {
            mouseUniform.value[0] = mouse.x;
            mouseUniform.value[1] = mouse.y;
          }
          if (!readyFlag) {
            readyFlag = true;
            setStatus("ready");
          }
        });
      } catch {
        if (!cancelled) setStatus("failed");
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      void init();
    } else {
      img.addEventListener("load", init, { once: true });
    }

    return () => {
      cancelled = true;
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointermove", onMove);
      img.removeEventListener("load", init);
      try {
        curtains?.dispose();
      } catch {
        /* noop */
      }
      host.replaceChildren();
    };
  }, [src]);

  return (
    <div
      ref={rootRef}
      className={cn("curtains", status === "ready" && "is-ready", status === "failed" && "is-failed", className)}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="curtains__fallback" />
      <div ref={hostRef} className="curtains__host" aria-hidden="true" />
      <div ref={planeRef} className="curtains__plane" aria-hidden="true">
        {/* Plain img is used as the WebGL texture source. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={imgRef} src={src} alt="" />
      </div>
    </div>
  );
}
