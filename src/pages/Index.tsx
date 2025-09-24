import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValueStreams from "@/components/ValueStreams";
import ArchitectureDiagrams from "@/components/ArchitectureDiagrams";
import SecurityCompliance from "@/components/SecurityCompliance";
import RoadmapPrinciples from "@/components/RoadmapPrinciples";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ValueStreams />
        <ArchitectureDiagrams />
        <SecurityCompliance />
        <RoadmapPrinciples />
      </main>
    </div>
  );
};

export default Index;
