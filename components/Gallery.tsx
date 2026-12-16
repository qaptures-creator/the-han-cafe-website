"use client";

import { motion } from "framer-motion";
import { StaggerHeading } from "@/components/StaggerHeading";
import { Photo } from "@/components/Photo";
import { VideoTile } from "@/components/VideoTile";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { business } from "@/lib/content";

function Tile({
  src,
  alt,
  objectPosition,
  sizes,
  className,
  delay = 0,
}: {
  src: string;
  alt: string;
  objectPosition?: string;
  sizes: string;
  className: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: "inset(12% 0 12% 0)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0 0% 0)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <div className="group relative h-full w-full overflow-hidden rounded-sm">
        <Photo
          src={src}
          alt={alt}
          sizes={sizes}
          objectPosition={objectPosition}
          className="transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.05]"
        />
      </div>
    </motion.div>
  );
}

const photos = [
  {
    video: "/videos/the-han-brunch-reel.mp4",
    src: "/images/brunch-reel-poster.webp",
    alt: `Short film of a brunch visit to ${business.name} in Slough`,
    caption: "A morning at The HAN",
    objectPosition: "center",
  },
  {
    src: "/images/people-kitchen-team.webp",
    alt: `${business.name}'s chefs behind the kitchen pass with a stacked pancake plate`,
    caption: "The kitchen",
    objectPosition: "center 50%",
  },
  {
    src: "/images/people-guest.webp",
    alt: `A guest tucking into a pancake stack and an iced drink at ${business.name}`,
    caption: "At the table",
    objectPosition: "center 40%",
  },
  {
    src: "/images/people-storefront.webp",
    alt: `Welcoming guests outside the ${business.name} storefront on Farnham Road`,
    caption: "On Farnham Road",
    objectPosition: "70% 30%",
  },
];

/**
 * The brunch reel plus three portraits of the people behind and in front of
 * the pass. Large screens: one row of four, every other tile dropped for
 * rhythm. Tablets: two by two. Phones: the reel and the storefront run full
 * width, with the kitchen and the table side by side between them.
 */
const fullWidthOnPhone = (i: number) => i === 0 || i === photos.length - 1;
export function Gallery() {
  return (
    <section id="gallery" className="bg-cream px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-center gap-4 md:mb-20">
          <span className="h-px w-10 bg-stone/50" />
          <p className="text-sm uppercase tracking-[0.28em] text-ink/60">The People</p>
        </div>

        <StaggerHeading
          text="The kitchen, the table, the welcome."
          className="mb-16 font-display text-4xl font-light leading-tight text-ink md:mb-20 md:text-5xl"
        />

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {photos.map((photo, i) => (
            <figure
              key={photo.src}
              className={`${fullWidthOnPhone(i) ? "col-span-2 md:col-span-1" : ""} ${i % 2 === 1 ? "lg:mt-20" : ""}`}
            >
              {"video" in photo && photo.video ? (
                <VideoTile
                  src={photo.video}
                  poster={photo.src}
                  label={photo.alt}
                  className="aspect-[4/5] md:aspect-[3/4]"
                  delay={i * 0.1}
                />
              ) : (
                <Tile
                  src={photo.src}
                  alt={photo.alt}
                  objectPosition={photo.objectPosition}
                  sizes={`(max-width: 768px) ${fullWidthOnPhone(i) ? "100vw" : "50vw"}, (max-width: 1024px) 50vw, 26vw`}
                  className={fullWidthOnPhone(i) ? "aspect-[4/5] md:aspect-[3/4]" : "aspect-[3/4]"}
                  delay={i * 0.1}
                />
              )}
              <figcaption className="mt-4 flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-ink/60">
                <span className="h-px w-6 bg-brass" />
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
