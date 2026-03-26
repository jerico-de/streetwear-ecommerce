import Hero from '../components/sections/Hero';
import Marquee from '../components/sections/Marquee';
import FeaturedProducts from '../components/sections/FeaturedProducts';
import CategoryBanners from '../components/sections/CategoryBanners';
import BrandStatement from '../components/sections/BrandStatement';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <CategoryBanners />
      <BrandStatement />
    </main>
  );
}
