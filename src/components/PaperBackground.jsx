export default function PaperBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle warm radial vignette around the edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(244, 239, 230, 0) 42%, rgba(234, 226, 211, 0.85) 100%)',
        }}
      />

      {/* Organic pressed-cotton / handmade paper grain via SVG feTurbulence + feDiffuseLighting */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.05]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="pspace-handmade-paper">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="4"
            stitchTiles="stitch"
            result="noise"
          />
          <feDiffuseLighting
            in="noise"
            lightingColor="#FFFDF8"
            surfaceScale="1.6"
            diffuseConstant="0.95"
          >
            <feDistantLight azimuth="45" elevation="58" />
          </feDiffuseLighting>
        </filter>
        <rect width="100%" height="100%" filter="url(#pspace-handmade-paper)" />
      </svg>
    </div>
  )
}
