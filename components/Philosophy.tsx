import { Reveal } from "@/components/Reveal";
import { StaggerHeading } from "@/components/StaggerHeading";
import { SignWall } from "@/components/SignWall";
import { Photo } from "@/components/Photo";
import { business, philosophy } from "@/lib/content";

const pillars = ["Halal", "Specialty coffee", "Turkish breakfast"];

/**
 * The café's backlit sign on its arched plaster wall is the backdrop, with
 * the ring of icons around the name turning very slowly. From xl up the photo
 * sits to the right and the copy on the plain plaster to its left; below xl
 * the sign becomes a band above the copy that fades into the same tone.
 */
export function Philosophy() {
  return (
    <section id="philosophy" className="relative overflow-hidden bg-plaster">
      {/* Fixed-width photo pinned right: its left half is plain plaster that
          matches bg-plaster exactly, so the sign sits clear of the copy at any
          height, and the cut-off base of the arch fades out at the bottom. */}
      <div
        aria-hidden
        className="absolute right-0 top-1/2 hidden aspect-[1672/941] w-[74vw] -translate-y-1/2 xl:block"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 30%), linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, #000 30%), linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      >
        <SignWall sizes="74vw" />
      </div>

      <div className="relative aspect-square w-full sm:aspect-[4/3] md:aspect-[16/9] xl:hidden">
        <SignWall sizes="100vw" positionX={100} positionY={60} />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-b from-plaster/0 to-plaster"
        />
      </div>

      {/* Blend the hero's cream above and the cream section below into the plaster. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-1 z-10 h-28 bg-gradient-to-b from-cream to-cream/0"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-b from-cream/0 to-cream"
      />

      <div className="relative z-20 mx-auto flex max-w-6xl items-center px-6 pb-32 pt-6 md:px-10 xl:min-h-[44vw] xl:py-36">
        <div className="max-w-xl xl:max-w-[44%]">
          <Reveal>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-stone/50" />
              <p className="text-sm uppercase tracking-[0.28em] text-ink/60">
                {philosophy.eyebrow}
              </p>
            </div>
          </Reveal>

          <StaggerHeading
            text={philosophy.heading}
            className="font-display text-4xl font-light italic leading-[1.1] text-ink md:text-5xl xl:text-[3.4rem]"
          />

          <Reveal delay={0.15}>
            <p className="mt-8 text-base leading-[1.85] text-ink/70 md:text-lg">
              {philosophy.body}
            </p>
            <p className="mt-5 text-base leading-[1.85] text-ink/70 md:text-lg">
              {philosophy.bodySecondary}
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 flex items-center gap-6 sm:gap-8">
              {/* Arched frame echoes the niches in the dining room wall. */}
              <figure className="shrink-0">
                <div className="relative aspect-[3/4] w-32 overflow-hidden rounded-t-full shadow-[0_18px_40px_-18px_rgba(23,20,15,0.45)] ring-1 ring-ink/10 sm:w-40 xl:w-44">
                  <Photo
                    src="/images/about-portrait.webp"
                    alt={`${philosophy.founder.name}, ${philosophy.founder.role.toLowerCase()} of ${business.name}, at a marble table inside the café`}
                    sizes="(max-width: 640px) 128px, 176px"
                    objectPosition="center 22%"
                  />
                </div>
                <figcaption className="mt-4 text-center">
                  <span className="block font-display text-xl italic leading-none text-ink">
                    {philosophy.founder.name}
                  </span>
                  <span className="mt-2 block text-[0.65rem] uppercase tracking-[0.28em] text-bronze">
                    {philosophy.founder.role}
                  </span>
                </figcaption>
              </figure>

              <div className="min-w-0 flex-1">
                <ul className="flex flex-col gap-2.5 text-xs uppercase tracking-[0.2em] text-ink/70">
                  {pillars.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-brass" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-ink/10 pt-5">
                  <span className="font-display text-2xl italic text-bronze">
                    {business.rating.toFixed(1)}
                  </span>
                  <span className="text-sm tracking-[0.05em] text-ink/70">
                    on Google · {business.reviewCount} reviews
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
