// WebGL plumbing for LiquidImage (components/liquid-image.tsx). Pure GL, no
// React. Behaviour matched to the user's reference,
// liquidimage.framer.website (its component read 2026-09-27; this is our
// own implementation of the same behaviour, tuned to the live page's
// settings: strength 0.03, speed 0.14):
// - the photo is greyscale;
// - hovering floods it with colour in a circle that grows from the
//   pointer until it covers the whole image, and shrinks back on leave
//   (the radius is animated by the caller);
// - the pointer bends the photo with ripple rings, and its last few
//   positions leave fading ripples behind (the "wake").
// Distances are in the image's own 0-1 coordinates, like the reference,
// so on a wide hero the reveal is a wide ellipse rather than a circle.

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

/** Most wake points passed to the shader. */
export const MAX_WAKE = 8;

const FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uSize;
uniform vec2 uImageSize;
uniform vec2 uPosition;
uniform vec2 uMouse;
uniform float uActive;
uniform float uTime;
uniform float uStrength;
uniform float uSpeed;
uniform float uRadius;
uniform int uWakeCount;
uniform vec3 uWake[${MAX_WAKE}];

vec2 ripple(vec2 uv, vec2 centre, float amp) {
  float d = distance(uv, centre);
  float wave = sin(32.0 * d - uTime * 8.0 * uSpeed) * 0.04;
  return normalize(uv - centre + 1e-6) * wave * uStrength * amp * 2.0;
}

// The photo's own object-fit: cover crop and object-position.
vec2 cover(vec2 uv) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float s = max(uSize.x / uImageSize.x, uSize.y / uImageSize.y);
  vec2 drawn = uImageSize * s;
  return (p - (uSize - drawn) * uPosition) / drawn;
}

void main() {
  vec2 uv = vUv;
  for (int i = 0; i < ${MAX_WAKE}; i++) {
    if (i >= uWakeCount) break;
    float age = uTime - uWake[i].z;
    uv += ripple(uv, uWake[i].xy, exp(-distance(uv, uWake[i].xy) * 16.0) * exp(-age * 1.2));
  }
  if (uActive > 0.5) uv += ripple(uv, uMouse, exp(-distance(uv, uMouse) * 12.0));
  uv = clamp(uv, 0.0, 1.0);

  vec3 colour = texture2D(uImage, cover(uv)).rgb;
  // Same weights as CSS grayscale(), so the handover from the greyed <img>
  // underneath is invisible.
  vec3 grey = vec3(dot(colour, vec3(0.2126, 0.7152, 0.0722)));

  // Soft-edged disc: full colour inside 80% of the radius, grey outside it.
  // Reason: written as 1 - smoothstep(inner, outer, d) because smoothstep
  // with its edges reversed is undefined in GLSL and returns 0 on some GPUs.
  float mask = 0.0;
  if (uRadius > 0.0) {
    if (uActive > 0.5) mask = 1.0 - smoothstep(uRadius * 0.8, uRadius, distance(uv, uMouse));
    for (int i = 0; i < ${MAX_WAKE}; i++) {
      if (i >= uWakeCount) break;
      mask = max(mask, 1.0 - smoothstep(uRadius * 0.8, uRadius, distance(uv, uWake[i].xy)));
    }
  }
  gl_FragColor = vec4(mix(grey, colour, mask), 1.0);
}`;

export type LiquidPoint = { x: number; y: number };
export type WakePoint = LiquidPoint & { t: number };

export type LiquidFrame = {
  /** Canvas size, CSS px. */
  width: number;
  height: number;
  /** Pointer in the canvas's 0-1 coordinates (y up), or null when away. */
  mouse: LiquidPoint | null;
  /** Recent pointer positions, 0-1 (y up), with their time in seconds. */
  wake: WakePoint[];
  /** Colour reveal radius, 0-1.5 of the image's own coordinates. */
  radius: number;
  /** Seconds since start. */
  time: number;
};

export type LiquidRenderer = {
  resize: (width: number, height: number, dpr: number) => void;
  setImage: (image: HTMLImageElement, position: LiquidPoint) => void;
  render: (frame: LiquidFrame) => void;
  dispose: () => void;
};

/** The reference page's settings, and its component's 2.5x strength scale. */
const STRENGTH = 0.03 * 2.5;
const SPEED = 0.14;

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "Shader error");
  return shader;
}

/**
 * Set up the liquid effect on a canvas.
 *
 * Args:
 *   canvas (HTMLCanvasElement): The canvas laid over the photo.
 *
 * Returns:
 *   LiquidRenderer | null: The renderer, or null when WebGL is unavailable
 *   (the caller then falls back to the plain photo).
 */
export function createLiquidRenderer(canvas: HTMLCanvasElement): LiquidRenderer | null {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
  if (!gl) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.bindAttribLocation(program, 0, "aPos");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "Link error");
  gl.useProgram(program);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  for (const [key, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  }

  const u = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform1i(u("uImage"), 0);
  gl.uniform1f(u("uStrength"), STRENGTH);
  gl.uniform1f(u("uSpeed"), SPEED);
  const wakeData = new Float32Array(MAX_WAKE * 3);

  return {
    resize(width, height, dpr) {
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
    },

    setImage(image, position) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.uniform2f(u("uImageSize"), image.naturalWidth, image.naturalHeight);
      gl.uniform2f(u("uPosition"), position.x, position.y);
    },

    render({ width, height, mouse, wake, radius, time }) {
      const points = wake.slice(-MAX_WAKE);
      wakeData.fill(0);
      points.forEach((p, i) => wakeData.set([p.x, p.y, p.t], i * 3));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u("uSize"), width, height);
      gl.uniform2f(u("uMouse"), mouse?.x ?? -10, mouse?.y ?? -10);
      gl.uniform1f(u("uActive"), mouse ? 1 : 0);
      gl.uniform1f(u("uTime"), time);
      gl.uniform1f(u("uRadius"), radius);
      gl.uniform1i(u("uWakeCount"), points.length);
      gl.uniform3fv(u("uWake"), wakeData);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },

    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
      gl.deleteProgram(program);
    },
  };
}
