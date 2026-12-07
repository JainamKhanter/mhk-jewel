import ImagePlaceholder from "./ImagePlaceholder";


export default function BrandStory() {
  return (
    <section
      id="story"
      className="px-6 py-28 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        {/* Story Image Placeholder */}
        <ImagePlaceholder
          label="MHK"
          className="aspect-4/5"
        />

        {/* Story Content */}
        <div className="max-w-lg">
          <p className="text-xs uppercase tracking-[0.3em] text-black/50">
            The MHK Story
          </p>

          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
            Jewellery with a story of its own.
          </h2>

          <p className="mt-7 text-base leading-8 text-black/60">
            At MHK, we believe jewellery is more than an accessory.
            It is a reflection of personality, memories and the
            moments that matter.
          </p>

          <p className="mt-5 text-base leading-8 text-black/60">
            From everyday silver pieces to timeless gold ornaments,
            each piece is selected with an appreciation for simplicity,
            craftsmanship and enduring beauty.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-block border-b border-black pb-1 text-sm tracking-wide"
          >
            Discover MHK
          </a>
        </div>
      </div>
    </section>
  );
}
