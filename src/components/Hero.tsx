export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] max-h-[900px] w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/img/img1.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/video.mp4" type="video/mp4" />
        <source src="/videos/video1.mp4" type="video/mp4" />
        <source src="/videos/video2.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/30 to-stone-900/50" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-amber-200/90 text-sm sm:text-base font-medium tracking-[0.3em] uppercase mb-4">
            Bangladeshi Heritage Fashion
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Where Tradition
            <br />
            <span className="text-amber-300">Meets Elegance</span>
          </h1>
          <p className="text-stone-200 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Discover handcrafted attire that weaves the rich tapestry of Bengali culture into every thread.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#collection"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-amber-700 hover:bg-amber-800 text-white font-medium rounded-full transition-all duration-300 text-sm sm:text-base shadow-lg shadow-amber-900/20"
            >
              Explore Collection
            </a>
            <a
              href="#story"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white/30 hover:border-white/60 text-white font-medium rounded-full transition-all duration-300 text-sm sm:text-base"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
