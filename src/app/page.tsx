import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGallery from "@/components/ProductGallery";
import BrandStory from "@/components/BrandStory";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductGallery />
        <BrandStory />
        <Features />
      </main>
      <Footer />
    </>
  );
}
