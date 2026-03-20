import React from "react";
import HeroSection from "./HeroSection";
import TrustedPlatform from "./TrustedPlatform";
import OurServices from "./OurServices";
import HowItWorks from "./HowItWorks";
import DigitalPlatform from "./DigitalPlatform";
import IndustriesSection from "./IndustriesSection";
import WhyChooseSection from "./WhyChooseSection";
import InsightsSection from "./InsightsSection";
import FAQSection from "./FAQSection";
import FinalCTA from "./FinalCTA";
import AssessmentSection from "../AssessmentSection";

const Body = () => {
  return (
    <>
      <HeroSection />
      <div className="bg-white h-30 pt-16" />
      <TrustedPlatform />
      <OurServices />
      <HowItWorks />
      <DigitalPlatform />
      <IndustriesSection />
      <WhyChooseSection />
      <InsightsSection />
      <FAQSection />
      <FinalCTA />
      <AssessmentSection />
    </>
  );
};

export default Body;