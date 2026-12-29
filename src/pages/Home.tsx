import Hero from "../components/Hero/Hero";
import Culture from "../components/cultures/Culture";
import Mission from "../components/ourmission/Mission";
import ClientsSlider from "../components/ourclinets/ClientsSlider";
import Experience from "../components/ourexperties/Experience";
import Technology from "../components/technology/Technology";
import EngagementModels from "../components/engagement/EngagementModels";
import FinalCta from "../components/cta/FinalCta";
// import WhatsAppButton from "../whatsapp/WhatsAppButton";

import Chatbot from "../chatboat/Chatbot";
import HeroMagazineTransition from "../components/scroll/HeroMagazineTransition";

export default function Home() {
  return (
    <>
      <HeroMagazineTransition hero={<Hero />}>
        <Culture />
        <Mission />
        <Experience />
        <ClientsSlider />
        <Technology />
        <EngagementModels />
        <FinalCta />
        {/* <WhatsAppButton /> */}
        <Chatbot />
      </HeroMagazineTransition>
    </>
  );
}
