
import Hero from "./components/Hero/Hero";
import HomeSlider from "./components/HomeSlider/HomeSlider";
import ShadeCarousel from "./components/ShadeCarousel/ShadeCarousel";
import ScrollReveal from "./components/ScrollReveal";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <ScrollReveal delay={0.08}>
        <HomeSlider />
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <ShadeCarousel />
      </ScrollReveal>
    </main>
  );
}
