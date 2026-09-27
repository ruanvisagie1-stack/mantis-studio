// Map a flat w x h element onto any four-cornered area of a photo (a
// screen, a sign), so live HTML can sit on it in the photo's perspective.
// Pure maths, no DOM: the projective transform from Heckbert's
// "Fundamentals of Texture Mapping" (square-to-quad), scaled to the
// element's size and written out as a CSS matrix3d.

export type Point = { x: number; y: number };

/** The area's corners, clockwise from the top left. */
export type Quad = { tl: Point; tr: Point; br: Point; bl: Point };

/**
 * CSS matrix3d that maps a `width` x `height` element (with
 * transform-origin 0 0) onto `quad`, all in the same pixel space.
 *
 * Args:
 *   width (number): The element's untransformed width, px.
 *   height (number): The element's untransformed height, px.
 *   quad (Quad): Target corners, px.
 *
 * Returns:
 *   string: A `matrix3d(...)` transform value.
 */
export function quadTransform(width: number, height: number, quad: Quad): string {
  const { tl, tr, br, bl } = quad;
  const dx1 = tr.x - br.x;
  const dx2 = bl.x - br.x;
  const dx3 = tl.x - tr.x + br.x - bl.x;
  const dy1 = tr.y - br.y;
  const dy2 = bl.y - br.y;
  const dy3 = tl.y - tr.y + br.y - bl.y;

  // Reason: when the quad is a parallelogram the projective terms vanish
  // (and the general formula would divide by the same zero-sized area).
  const det = dx1 * dy2 - dx2 * dy1;
  const g = det === 0 ? 0 : (dx3 * dy2 - dx2 * dy3) / det;
  const h = det === 0 ? 0 : (dx1 * dy3 - dx3 * dy1) / det;

  // Unit square (u, v) -> quad: X = (a u + b v + c) / (g u + h v + 1), etc.
  const a = tr.x - tl.x + g * tr.x;
  const b = bl.x - tl.x + h * bl.x;
  const c = tl.x;
  const d = tr.y - tl.y + g * tr.y;
  const e = bl.y - tl.y + h * bl.y;
  const f = tl.y;

  // Element px -> unit square is a plain scale; fold it in, column-major.
  const m = [a / width, d / width, 0, g / width, b / height, e / height, 0, h / height, 0, 0, 1, 0, c, f, 0, 1];
  return `matrix3d(${m.map((n) => +n.toFixed(10)).join(",")})`;
}
