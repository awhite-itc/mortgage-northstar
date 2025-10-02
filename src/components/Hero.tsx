import { ArrowRight, Building2, Shield, Database, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const Hero = () => {
  const stats = [
    { 
      icon: Building2, 
      label: "Value Streams", 
      value: "6", 
      action: () => scrollToSection("value-streams")
    },
    { 
      icon: Database, 
      label: "Core Systems", 
      value: "15+", 
      action: () => scrollToSection("architecture")
    },
    { 
      icon: Shield, 
      label: "Security Layers", 
      value: "Multi", 
      action: () => scrollToSection("security")
    },
    { 
      icon: Zap, 
      label: "Integration Points", 
      value: "50+", 
      action: () => scrollToSection("architecture")
    },
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,hsl(217_91%_60%_/_0.1),transparent_70%)]" />
      
      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Version v0.1 • Mortgage Origination & Servicing
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Enterprise Reference{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Architecture
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A comprehensive, vendor-agnostic blueprint for large mortgage originators and servicers. 
              Designed for business value, compliance, and scalable growth.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/lending-processes">
              <Button size="lg" className="bg-gradient-primary hover:shadow-elegant transition-all duration-300 w-full sm:w-auto">
                Explore Lending Processes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/servicing-processes">
              <Button size="lg" className="bg-gradient-primary hover:shadow-elegant transition-all duration-300 w-full sm:w-auto">
                Explore Servicing Processes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg" 
              className="transition-all duration-300 hover:shadow-card"
              onClick={() => scrollToSection("architecture")}
            >
              View Diagrams
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {stats.map((stat, index) => (
              <Card 
                key={index} 
                className="bg-card/50 backdrop-blur border-border/50 hover:shadow-card transition-all duration-300 cursor-pointer"
                onClick={stat.action}
              >
                <CardContent className="p-6 text-center">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;