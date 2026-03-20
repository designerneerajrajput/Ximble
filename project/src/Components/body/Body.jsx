import React from "react";
import LogisticManagement from "./LogisticManagement";
import WhoAreWe from "./WhoAreWe";
import OurServices from "./OurServices";
import AssessmentSection from "../AssessmentSection";
import RealSolutions from "./RealSolutions";
import CraftedForYou from "./CraftedForYou";
import OurPartners from "./OurPartners";
import TeamExperts from "./TeamExperts";
import BlogSection from "./BlogSection";

const Body = () => {
  return (
    <>
      <LogisticManagement />
      <div className="bg-white h-30 pt-16"></div>
      <WhoAreWe />
      <OurServices />
      <RealSolutions />
      <CraftedForYou />
      <OurPartners />
      <TeamExperts />
      {/* <BlogSection /> */}
      <AssessmentSection />
    </>
  );
};

export default Body;
