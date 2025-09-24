import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  Layers, 
  Zap, 
  Database, 
  Shield, 
  Cog,
  Calendar,
  CheckCircle,
  Clock,
  ArrowRight
} from "lucide-react";

const RoadmapPrinciples = () => {
  const principles = [
    {
      icon: Target,
      title: "Business-Value First",
      description: "All technology investments aligned with measurable business outcomes"
    },
    {
      icon: Layers,
      title: "Modular Capabilities",
      description: "Loosely coupled, independently deployable services and data products"
    },
    {
      icon: Zap,
      title: "API-First Design",
      description: "Every capability exposed through well-defined, versioned APIs"
    },
    {
      icon: Database,
      title: "Data-as-a-Product",
      description: "Governed, discoverable data assets with clear ownership and SLAs"
    },
    {
      icon: Shield,
      title: "Zero-Trust Security",
      description: "Never trust, always verify with embedded security controls"
    },
    {
      icon: Cog,
      title: "Automate Everything",
      description: "Infrastructure, deployment, testing, and monitoring as code"
    }
  ];

  const roadmapPhases = [
    {
      phase: "Foundation",
      duration: "0–90 days",
      progress: 85,
      status: "in-progress",
      items: [
        "API gateway deployment",
        "Event mesh configuration", 
        "Lakehouse data ingestion",
        "CI/CD pipeline setup",
        "IAM baseline implementation"
      ]
    },
    {
      phase: "Wave 1",
      duration: "90–180 days", 
      progress: 45,
      status: "in-progress",
      items: [
        "POS/LOS integration",
        "Disclosure automation",
        "Pricing/lock APIs",
        "Observability platform",
        "Basic compliance reporting"
      ]
    },
    {
      phase: "Wave 2", 
      duration: "180–360 days",
      progress: 15,
      status: "planned",
      items: [
        "Servicing event streaming",
        "Investor reporting hub",
        "Feature store & ML models",
        "Advanced analytics",
        "Risk model automation"
      ]
    },
    {
      phase: "Ongoing",
      duration: "Continuous",
      progress: 0,
      status: "planned", 
      items: [
        "Compliance automation",
        "Cost optimization",
        "Performance tuning",
        "Capability expansion",
        "Technology refresh"
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "in-progress": return "bg-primary/10 text-primary border-primary/20";
      case "planned": return "bg-secondary/10 text-secondary-foreground border-secondary/20";
      default: return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return CheckCircle;
      case "in-progress": return Clock;
      default: return Calendar;
    }
  };

  return (
    <section className="py-20 bg-secondary/10">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl font-bold mb-4">Principles & Roadmap</h2>
          <p className="text-lg text-muted-foreground">
            Core architectural principles and phased delivery approach for implementing 
            the enterprise reference architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Principles */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Architecture Principles</h3>
            <div className="space-y-4">
              {principles.map((principle, index) => (
                <Card key={index} className="hover:shadow-card transition-all duration-300 group">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors mt-1">
                        <principle.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">{principle.title}</h4>
                        <p className="text-sm text-muted-foreground">{principle.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Delivery Roadmap</h3>
            <div className="space-y-6">
              {roadmapPhases.map((phase, index) => {
                const StatusIcon = getStatusIcon(phase.status);
                return (
                  <Card key={index} className="hover:shadow-card transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <StatusIcon className="h-5 w-5 text-primary" />
                          <div>
                            <CardTitle className="text-lg">{phase.phase}</CardTitle>
                            <CardDescription>{phase.duration}</CardDescription>
                          </div>
                        </div>
                        <Badge className={getStatusColor(phase.status)}>
                          {phase.status.charAt(0).toUpperCase() + phase.status.slice(1).replace('-', ' ')}
                        </Badge>
                      </div>
                      {phase.progress > 0 && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{phase.progress}%</span>
                          </div>
                          <Progress value={phase.progress} className="h-2" />
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        {phase.items.map((item, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-sm">
                            <ArrowRight className="h-3 w-3 text-muted-foreground" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* Standards */}
        <div className="mt-16">
          <Card>
            <CardHeader>
              <CardTitle>Industry Standards & Compliance</CardTitle>
              <CardDescription>
                Key standards and frameworks implemented across the architecture
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {[
                  "MISMO", "OAuth2/OIDC", "OpenAPI", "AsyncAPI", 
                  "ISO 20022", "NIST CSF", "CIS Benchmarks", "SOC2", 
                  "GLBA", "Fair Lending", "AML/KYC", "Model Risk Mgmt"
                ].map((standard, index) => (
                  <Badge key={index} variant="outline" className="justify-center p-2">
                    {standard}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default RoadmapPrinciples;