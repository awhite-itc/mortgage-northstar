import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValueStreams from "@/components/ValueStreams";
import ArchitectureDiagrams from "@/components/ArchitectureDiagrams";
import SecurityCompliance from "@/components/SecurityCompliance";
import RoadmapPrinciples from "@/components/RoadmapPrinciples";
import UnderwritingDeepDive from "@/components/UnderwritingDeepDive";

const Index = () => {
  return (
    <div className="bg-background">
      <Header />
      <div id="hero">
        <Hero />
      </div>
      <ValueStreams />
      <ArchitectureDiagrams />
      <div id="underwriting">
        <UnderwritingDeepDive />
      </div>
      <SecurityCompliance />
      <div id="roadmap">
        <RoadmapPrinciples />
      </div>
    </div>
  );
};

export default Index;
