import Image from "next/image";

const products = [
  { src: "/img/img1.jpg", alt: "Elegant ethnic wear" },
  { src: "/img/img2.jpg", alt: "Traditional panjabi" },
  { src: "/img/img3.jpg", alt: "Handcrafted saree" },
  { src: "/img/img4.jpg", alt: "Contemporary kurta" },
  { src: "/img/img5.jpg", alt: "Embroidered fabric" },
  { src: "/img/img6.jpg", alt: "Festival collection" },
  { src: "/img/img7.jpg", alt: "Designer wear" },
  { src: "/img/img8.jpg", alt: "Premium collection" },
];

export default function ProductGallery() {
  return (
    <section id="collection" className="py-20 sm:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-amber-700 text-sm font-medium tracking-[0.25em] uppercase mb-3">
            Our Collection
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-800">
            Curated for Every Occasion
          </h2>
          <p className="mt-4 text-stone-500 max-w-lg mx-auto text-sm sm:text-base">
            Each piece tells a story of craftsmanship, tradition, and timeless beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {products.map((product, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-stone-100 aspect-[3/4] cursor-pointer"
            >
              <Image
                src={product.src}
                alt={product.alt}
                fill
                className="object-cover transition-all duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white text-sm font-medium">{product.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
