declare module "curtainsjs" {
  export interface CurtainsOptions {
    container?: HTMLElement | string;
    production?: boolean;
    pixelRatio?: number;
    watchScroll?: boolean;
    autoResize?: boolean;
    antialias?: boolean;
    alpha?: boolean;
  }

  export interface UniformValue {
    name: string;
    type: "1f" | "2f" | "3f" | "1i" | "2i" | "3i" | "1iv" | "2iv" | "3iv" | "4f" | "4fv" | "mat4";
    value: number | number[] | Float32Array;
  }

  export interface PlaneOptions {
    vertexShader?: string;
    fragmentShader?: string;
    widthSegments?: number;
    heightSegments?: number;
    uniforms?: Record<string, UniformValue>;
  }

  export class Plane {
    constructor(curtains: Curtains, element: HTMLElement, options?: PlaneOptions);
    uniforms: Record<string, { name: string; type: string; value: number | number[] | Float32Array }>;
    onRender(callback: () => void): Plane;
    remove(): void;
  }

  export class Curtains {
    constructor(options?: CurtainsOptions);
    onError(callback: (error?: unknown) => void): Curtains;
    dispose(): void;
  }
}
