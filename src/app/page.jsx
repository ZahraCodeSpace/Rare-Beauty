
import Hero from "./components/Hero/Hero";
import HomeSlider from "./components/HomeSlider/HomeSlider";
import ShadeCarousel from "./components/ShadeCarousel/ShadeCarousel";
import LipButterCarousel from "./components/LipButterCarousel/LipButterCarousel";
import CategoryShowcase from "./components/CategoryShowcase/CategoryShowcase";
import EverydayMoisturizers from "./components/EverydayMoisturizers/EverydayMoisturizers";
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

      <ScrollReveal delay={0.08}>
        <CategoryShowcase />
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <LipButterCarousel />
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <EverydayMoisturizers />
      </ScrollReveal>
    </main>
  );
}
