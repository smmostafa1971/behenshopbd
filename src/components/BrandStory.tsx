import Image from "next/image";

export default function BrandStory() {
  return (
    <section id="story" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
            <Image
              src="/img/img4.jpg"
              alt="BehenShopBD craftmanship"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/20 to-transparent" />
          </div>

          <div className="max-w-lg">
            <p className="text-amber-700 text-sm font-medium tracking-[0.25em] uppercase mb-3">
              Our Story
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-800 mb-6">
              Rooted in Tradition,
              <br />
              Crafted for Today
            </h2>
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                BehenShopBD was born from a deep love for Bangladesh's rich textile heritage. We
                work directly with skilled artisans across the country to bring you clothing that
                honors traditional techniques while embracing contemporary design.
              </p>
              <p>
                Every fabric is carefully selected, every stitch thoughtfully placed. From the
                intricate nakshi kantha of rural villages to the elegant jamdani weaves of
                Dhaka, our collections celebrate the diversity of Bengali craftsmanship.
              </p>
              <p>
                We believe that what you wear should tell a story — one of heritage, of
                artistry, and of the hands that made it.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <p className="text-3xl font-bold text-amber-700">50+</p>
                <p className="text-sm text-stone-500 mt-1">Artisans</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-700">6</p>
                <p className="text-sm text-stone-500 mt-1">Districts</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-700">100%</p>
                <p className="text-sm text-stone-500 mt-1">Handcrafted</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
