import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  FileText, 
  TrendingUp, 
  Home, 
  Shield, 
  Settings 
} from "lucide-react";

const ValueStreams = () => {
  const streams = [
    {
      icon: Users,
      title: "Borrower Acquisition & Lead Management",
      description: "Marketing, pre-qualification, rate quotes",
      processes: ["Lead Capture", "Pre-qualification", "Rate Shopping", "Marketing Automation"],
      priority: "High"
    },
    {
      icon: FileText,
      title: "Origination",
      description: "Application intake, disclosures, underwriting, conditions management, closing, post-closing QC",
      processes: ["Application Intake", "Disclosures", "Underwriting", "Closing", "QC"],
      priority: "Critical"
    },
    {
      icon: TrendingUp,
      title: "Secondary Market",
      description: "Pricing, locking, hedging, pooling, selling to GSEs/aggregators, servicing rights (MSR) decisions",
      processes: ["Pricing & Locking", "Hedging", "Pooling", "GSE Delivery", "MSR Management"],
      priority: "High"
    },
    {
      icon: Home,
      title: "Servicing",
      description: "Onboarding, escrow, payment processing, custodian reporting, customer service, loss mitigation, default/REO",
      processes: ["Payment Processing", "Escrow Management", "Customer Service", "Loss Mitigation", "REO"],
      priority: "Critical"
    },
    {
      icon: Shield,
      title: "Risk, Compliance & Audit",
      description: "Fair lending, AML/KYC, model risk, complaints, QA/QC",
      processes: ["Fair Lending", "AML/KYC", "Model Risk", "Audit", "Complaints"],
      priority: "Critical"
    },
    {
      icon: Settings,
      title: "Enterprise Enablement",
      description: "Data platform, integration, identity, devex, observability, finance",
      processes: ["Data Platform", "Integration", "Identity", "DevOps", "Observability"],
      priority: "Medium"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical": return "bg-destructive/10 text-destructive border-destructive/20";
      case "High": return "bg-primary/10 text-primary border-primary/20";
      default: return "bg-secondary/10 text-secondary-foreground border-secondary/20";
    }
  };

  return (
    <section id="value-streams" className="py-20">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl font-bold mb-4">Value Streams</h2>
          <p className="text-lg text-muted-foreground">
            Core business capabilities that align technology investments with value creation 
            across the mortgage lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {streams.map((stream, index) => (
            <Card key={index} className="h-full hover:shadow-card transition-all duration-300 group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <stream.icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge className={getPriorityColor(stream.priority)}>
                      {stream.priority}
                    </Badge>
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight">{stream.title}</CardTitle>
                <CardDescription className="text-sm">
                  {stream.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-foreground">Key Processes</h4>
                  <div className="flex flex-wrap gap-1">
                    {stream.processes.map((process, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {process}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueStreams;