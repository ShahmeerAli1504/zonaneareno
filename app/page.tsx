import { AgeGate } from "@/components/AgeGate";
import { Events, FloatCta } from "@/components/ClientBits";
import { Gallery } from "@/components/Gallery";
import { Modals } from "@/components/Modals";
import { Nav } from "@/components/Nav";
import { BottleService, DressCode, Experience, Footer, Hero, PrivateEvents, RequestSection, Ticker, Visit } from "@/components/Sections";
import { SiteProvider } from "@/components/SiteProvider";

export default function Home() {
  return (
    <SiteProvider>
      <AgeGate />
      <Nav />
      <main id="top">
        <Hero />
        <Ticker />
        <Experience />
        <Events />
        <BottleService />
        <PrivateEvents />
        <Gallery />
        <RequestSection />
        <DressCode />
        <Visit />
      </main>
      <Footer />
      <FloatCta />
      <Modals />
    </SiteProvider>
  );
}
