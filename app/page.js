import CoverHero from '@/components/sections/CoverHero';
import Exhibits from '@/components/sections/Exhibits';
import HowPath from '@/components/sections/HowPath';
import Shop from '@/components/sections/Shop';
import Configurator from '@/components/sections/Configurator';
import PerfectFor from '@/components/sections/PerfectFor';
import Letters from '@/components/sections/Letters';
import FAQ from '@/components/sections/FAQ';
import Outro from '@/components/sections/Outro';

/**
 * Home page — composes the eight marketing sections in order.
 * Each section is its own component so the page stays flat and easy
 * to scan. Server components by default; only sections that need
 * interactivity (Masthead, HowPath, Configurator, FAQ) are client.
 */
export default function HomePage() {
  return (
    <>
      <CoverHero />
      <Exhibits />
      <HowPath />
      <Shop />
      <Configurator />
      <PerfectFor />
      <Letters />
      <FAQ />
      <Outro />
    </>
  );
}
