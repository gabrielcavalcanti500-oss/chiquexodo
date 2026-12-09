import Hero from "@/components/Hero";
import CategoryRow from "@/components/CategoryRow";
import ProductCarousel from "@/components/ProductCarousel";
import PromoBanner from "@/components/PromoBanner";
import Benefits from "@/components/Benefits";
import { PRODUTOS } from "@/data/produtos";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryRow />
      <ProductCarousel titulo="Descubra o seu favorito" produtos={PRODUTOS} />
      <PromoBanner />
      <Benefits />
    </>
  );
}