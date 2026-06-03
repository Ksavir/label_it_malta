/**
 * GrainLayer — fixed full-viewport grain texture (server component).
 * Two stacked layers: an SVG turbulence noise (multiply blend) and a
 * fixed halftone dot pattern at 3.5% opacity.
 *
 * Both are decorative, marked aria-hidden by their CSS.
 */
export default function GrainLayer() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="halftone" aria-hidden="true" />
    </>
  );
}
