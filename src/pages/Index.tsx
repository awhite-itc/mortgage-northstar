import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValueStreams from "@/components/ValueStreams";
import ArchitectureDiagrams from "@/components/ArchitectureDiagrams";
import SecurityCompliance from "@/components/SecurityCompliance";
import RoadmapPrinciples from "@/components/RoadmapPrinciples";
import UnderwritingDeepDive from "@/components/UnderwritingDeepDive";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ValueStreams />
        <ArchitectureDiagrams />
        <UnderwritingDeepDive />
        <SecurityCompliance />
        <RoadmapPrinciples />
      </main>
    </div>
  );
};

export default Index;
