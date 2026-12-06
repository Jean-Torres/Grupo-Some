import React, { useRef } from "react";
import AboutHero from "../sections//nosotros/AboutHero";
import WhoWeAre from "../sections/nosotros/WhoWeAre";
import OurStory from "../sections/nosotros/OurStory";
import MissionVision from "../sections/nosotros/MissionVision";
import PrinciplesSection from "../sections/nosotros/PrinciplesSection";
import PhilosophySection from "../sections/nosotros/PhilosophySection";
import TerritorialVision from "../sections/nosotros/TerritorialVision";
import OrganizationalPhilosophy from "../sections/nosotros/OrganizationalPhilosophy";
import CommunitySection from "../sections/nosotros/CommunitySection";
import AboutCallToAction from "../sections/nosotros/AboutCallToAction";
import "./AboutPage.css";

const AboutPage = () => {
  const storyRef = useRef(null);

  const handleScrollToStory = () => {
    if (storyRef.current) {
      storyRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="about-page">
      <main>
        <AboutHero onExploreStory={handleScrollToStory} />

        <WhoWeAre />

        <div ref={storyRef}>
          <OurStory />
        </div>

        <MissionVision />

        <PrinciplesSection />

        <PhilosophySection />

        <TerritorialVision />

        <OrganizationalPhilosophy />

        <CommunitySection />

        <AboutCallToAction />
      </main>
    </div>
  );
};

export default AboutPage;
