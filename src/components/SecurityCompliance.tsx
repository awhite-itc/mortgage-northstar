import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Lock, 
  Eye, 
  FileCheck, 
  Users, 
  Database,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

const SecurityCompliance = () => {
  const securityDomains = [
    {
      icon: Shield,
      title: "Zero Trust Architecture",
      description: "mTLS service-to-service, least privilege, policy-as-code (OPA), microsegmentation",
      controls: ["mTLS", "Microsegmentation", "Policy-as-Code", "Least Privilege"],
      status: "active"
    },
    {
      icon: Lock,
      title: "Identity & Access Management",
      description: "Workforce SSO + MFA, Customer IAM (CIAM) with adaptive risk",
      controls: ["SSO", "MFA", "RBAC/ABAC", "Adaptive Risk"],
      status: "active"
    },
    {
      icon: Database,
      title: "Data Security",
      description: "KMS-backed encryption, field-level tokenization for PII, differential access by purpose",
      controls: ["KMS Encryption", "Tokenization", "Purpose-based Access", "Data Classification"],
      status: "active"
    },
    {
      icon: Eye,
      title: "Observability & Monitoring",
      description: "Golden signals per domain, distributed tracing, chaos engineering, automated incident response",
      controls: ["Distributed Tracing", "Chaos Engineering", "SIEM/SOAR", "Automated Response"],
      status: "active"
    },
    {
      icon: FileCheck,
      title: "Compliance Controls",
      description: "GLBA/Privacy, Fair Lending, Model Risk Management, Immutable audit logs",
      controls: ["GLBA Compliance", "Fair Lending", "Model Risk Mgmt", "Audit Logs"],
      status: "active"
    },
    {
      icon: Users,
      title: "Access Controls",
      description: "RBAC/ABAC mapped to job functions (Underwriter, Closer, Collector)",
      controls: ["Job Function Mapping", "Segregation of Duties", "Approval Workflows", "Access Reviews"],
      status: "active"
    }
  ];

  const complianceFrameworks = [
    { name: "GLBA", description: "Gramm-Leach-Bliley Act", status: "compliant" },
    { name: "SOC 2", description: "Service Organization Control 2", status: "compliant" },
    { name: "NIST CSF", description: "Cybersecurity Framework", status: "compliant" },
    { name: "CIS Benchmarks", description: "Center for Internet Security", status: "in-progress" },
    { name: "Fair Lending", description: "Regulatory Compliance", status: "compliant" },
    { name: "AML/KYC", description: "Anti-Money Laundering", status: "compliant" }
  ];

  return (
    <section id="security" className="py-20">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl font-bold mb-4">Security & Compliance</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive security controls and compliance frameworks embedded throughout 
            the enterprise architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Security Domains</h3>
            <div className="space-y-4">
              {securityDomains.map((domain, index) => (
                <Card key={index} className="hover:shadow-card transition-all duration-300 group">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <domain.icon className="h-5 w-5 text-primary" />
                        </div>
                        <CardTitle className="text-lg">{domain.title}</CardTitle>
                      </div>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <CardDescription className="text-sm">
                      {domain.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex flex-wrap gap-1">
                      {domain.controls.map((control, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {control}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Compliance Frameworks</h3>
            <Card>
              <CardHeader>
                <CardTitle>Regulatory & Standards Compliance</CardTitle>
                <CardDescription>
                  Current compliance status across key frameworks and regulations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {complianceFrameworks.map((framework, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <div className="font-medium">{framework.name}</div>
                      <div className="text-sm text-muted-foreground">{framework.description}</div>
                    </div>
                    <Badge 
                      className={
                        framework.status === "compliant" 
                          ? "bg-green-500/10 text-green-500 border-green-500/20" 
                          : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                      }
                    >
                      {framework.status === "compliant" ? "Compliant" : "In Progress"}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Risk Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Model Risk Management</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Third-Party Risk Assessment</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Business Continuity Planning</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Incident Response Plan</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityCompliance;