"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Sparkle } from "./Icons";

type RotatingBadgeProps = {
  text: string;
  className?: string;
  center?: ReactNode;
  speed?: number;
};

export default function RotatingBadge({ text, className, center, speed = 26 }: RotatingBadgeProps) {
  const pathId = `badge-${useId().replace(/:/g, "")}`;
  const label = text.replace(/✦/g, " ").replace(/\s+/g, " ").trim();

  return (
    <div
      className={cn("rotating-badge", className)}
      style={{ "--spin-duration": `${speed}s` } as CSSProperties}
      role="img"
      aria-label={label}
    >
      <svg className="rotating-badge__svg" viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <path id={pathId} d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
        </defs>
        <circle className="rotating-badge__ring" cx="70" cy="70" r="68" />
        <g className="rotating-badge__spin">
          <text className="rotating-badge__text">
            <textPath href={`#${pathId}`} startOffset="0">
              {text}
            </textPath>
          </text>
        </g>
      </svg>
      <span className="rotating-badge__center">{center ?? <Sparkle />}</span>
    </div>
  );
}
