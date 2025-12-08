import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { IntroVideoSection } from "@/components/home/IntroVideoSection";
import { Services } from "@/components/home/Services";
import { BlogSection } from "@/components/home/BlogSection";
import { Reviews } from "@/components/home/Reviews";
import { Partners } from "@/components/home/Partners";
import { FAQ } from "@/components/home/FAQ";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* <Header /> */}
      <main className="flex-1">
        <Hero />
        <IntroVideoSection />
        <Services />
        <BlogSection />
        <Reviews />
        <Partners />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
