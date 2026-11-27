/** A full-width still after The Approach (docs/hero-three-screens-prompt.md):
 *  three lightbox screens on a tiled wall. The whole 21:9 image shows at
 *  every width, so no screen is cropped. Below the fold, so it loads lazily
 *  and stays out of the hero film's way. */
export function ThreeScreensBand() {
  return (
    <section className="bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/home/three-screens-1440.jpg"
        srcSet="/home/three-screens-900.jpg 900w, /home/three-screens-1440.jpg 1440w, /home/three-screens-2560.jpg 2560w"
        sizes="100vw"
        width={2560}
        height={1086}
        alt="Three lit poster screens on a dark tiled wall. The first shows the Mantis Studio logo and the line Design and development studio in Johannesburg. The second shows a green praying mantis behind a grid of frosted circles. The third reads: Technology changes fast. Human behaviour doesn't. The best products aren't built around technology. They're built around people."
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
    </section>
  );
}
