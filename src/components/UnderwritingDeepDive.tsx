import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  FileCheck, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Database,
  Users,
  Shield,
  TrendingUp,
  ArrowRight,
  ArrowDown,
  GitBranch,
  Zap,
  Eye,
  Calculator
} from "lucide-react";

const UnderwritingDeepDive = () => {
  const workflowSteps = [
    {
      id: 1,
      title: "Application Intake",
      description: "Initial application received from POS system",
      status: "automated",
      duration: "< 1 min",
      icon: FileCheck,
      systems: ["POS", "LOS", "Document Vault"],
      dataPoints: ["Borrower Info", "Income", "Assets", "Property Details"],
      decisions: [],
      nextSteps: ["data-validation"]
    },
    {
      id: 2,
      title: "Data Validation & Enrichment",
      description: "Validate application data and enrich with external sources",
      status: "automated",
      duration: "2-5 min",
      icon: Database,
      systems: ["Credit Bureau", "Income Verification", "Asset Verification", "Fraud Detection"],
      dataPoints: ["Credit Report", "Employment Verification", "Bank Statements", "Tax Returns"],
      decisions: ["Data Quality Check", "Fraud Score Assessment"],
      nextSteps: ["initial-decisioning"]
    },
    {
      id: 3,
      title: "Initial Decisioning",
      description: "Automated rules engine evaluation and risk scoring",
      status: "automated",
      duration: "30 sec",
      icon: Calculator,
      systems: ["Rules Engine", "Risk Models", "Pricing Engine"],
      dataPoints: ["DTI Ratio", "Credit Score", "LTV", "Cash Reserves"],
      decisions: ["Approve", "Refer to Underwriter", "Decline"],
      nextSteps: ["human-review", "conditions-generation", "decline-process"]
    },
    {
      id: 4,
      title: "Human Underwriter Review",
      description: "Senior underwriter evaluates complex cases and exceptions",
      status: "manual",
      duration: "2-4 hours",
      icon: Users,
      systems: ["LOS", "Document Review", "Appraisal System", "Compensating Factors"],
      dataPoints: ["Complete File", "Credit Explanations", "Appraisal", "Compensating Factors"],
      decisions: ["Approve w/ Conditions", "Approve Clear to Close", "Suspend", "Decline"],
      nextSteps: ["conditions-generation", "clear-to-close", "borrower-response"]
    },
    {
      id: 5,
      title: "Conditions Generation",
      description: "Generate and communicate conditions to borrower/broker",
      status: "automated",
      duration: "5 min",
      icon: AlertTriangle,
      systems: ["Conditions Engine", "Communication Platform", "Document Tracking"],
      dataPoints: ["Condition Templates", "Borrower Contact Info", "Deadline Calculations"],
      decisions: ["Standard Conditions", "Custom Conditions"],
      nextSteps: ["condition-tracking"]
    },
    {
      id: 6,
      title: "Condition Tracking & Clearance",
      description: "Monitor condition responses and clear satisfied conditions",
      status: "hybrid",
      duration: "1-7 days",
      icon: Clock,
      systems: ["Document OCR", "Condition Tracking", "Automated Clearing"],
      dataPoints: ["Document Uploads", "Condition Status", "Review Notes"],
      decisions: ["Auto-Clear", "Manual Review Required", "Insufficient Documentation"],
      nextSteps: ["final-approval", "additional-conditions"]
    },
    {
      id: 7,
      title: "Final Approval & Clear to Close",
      description: "Final underwriter sign-off and clear to close authorization",
      status: "manual",
      duration: "30 min",
      icon: CheckCircle,
      systems: ["LOS", "Quality Control", "Closing Coordination"],
      dataPoints: ["Complete Condition Set", "Final Credit Review", "Property Valuation"],
      decisions: ["Clear to Close", "Additional Conditions", "File Suspension"],
      nextSteps: ["closing-process", "post-closing-qc"]
    }
  ];

  const decisionMatrix = [
    {
      criteria: "Credit Score",
      ranges: [
        { range: "≥ 740", outcome: "Auto Approve", color: "bg-green-500/10 text-green-500" },
        { range: "680-739", outcome: "Standard Review", color: "bg-yellow-500/10 text-yellow-500" },
        { range: "620-679", outcome: "Enhanced Review", color: "bg-orange-500/10 text-orange-500" },
        { range: "< 620", outcome: "Decline/Exception", color: "bg-red-500/10 text-red-500" }
      ]
    },
    {
      criteria: "Debt-to-Income",
      ranges: [
        { range: "≤ 36%", outcome: "Auto Approve", color: "bg-green-500/10 text-green-500" },
        { range: "36-43%", outcome: "Standard Review", color: "bg-yellow-500/10 text-yellow-500" },
        { range: "43-50%", outcome: "Enhanced Review", color: "bg-orange-500/10 text-orange-500" },
        { range: "> 50%", outcome: "Decline/Exception", color: "bg-red-500/10 text-red-500" }
      ]
    },
    {
      criteria: "Loan-to-Value",
      ranges: [
        { range: "≤ 80%", outcome: "Standard", color: "bg-green-500/10 text-green-500" },
        { range: "80-90%", outcome: "PMI Required", color: "bg-yellow-500/10 text-yellow-500" },
        { range: "90-95%", outcome: "Enhanced Review", color: "bg-orange-500/10 text-orange-500" },
        { range: "> 95%", outcome: "Special Programs", color: "bg-blue-500/10 text-blue-500" }
      ]
    }
  ];

  const integrationPoints = [
    {
      system: "Credit Bureau APIs",
      purpose: "Credit report and score retrieval",
      frequency: "Real-time",
      dataFlow: "External → LOS"
    },
    {
      system: "Income Verification",
      purpose: "Employment and income validation",
      frequency: "On-demand",
      dataFlow: "External → LOS"
    },
    {
      system: "Appraisal Management",
      purpose: "Property valuation and condition assessment",
      frequency: "Per loan",
      dataFlow: "External → LOS"
    },
    {
      system: "Document OCR/AI",
      purpose: "Automated document processing and extraction",
      frequency: "Real-time",
      dataFlow: "Document Vault → Rules Engine"
    },
    {
      system: "Fraud Detection",
      purpose: "Application and document fraud analysis",
      frequency: "Real-time",
      dataFlow: "LOS → Risk Platform → LOS"
    },
    {
      system: "Pricing Engine",
      purpose: "Rate and fee calculation based on risk profile",
      frequency: "Real-time",
      dataFlow: "LOS ↔ Pricing API"
    }
  ];

  const performanceMetrics = [
    { metric: "Average Decision Time", value: "4.2 minutes", target: "< 5 minutes", status: "good" },
    { metric: "Auto-Approval Rate", value: "68%", target: "> 65%", status: "good" },
    { metric: "Pull-Through Rate", value: "78%", target: "> 75%", status: "good" },
    { metric: "Condition Clear Rate", value: "92%", target: "> 90%", status: "good" },
    { metric: "Underwriter Productivity", value: "12 loans/day", target: "> 10 loans/day", status: "good" },
    { metric: "Exception Rate", value: "8%", target: "< 10%", status: "good" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "automated": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "manual": return "bg-primary/10 text-primary border-primary/20";
      case "hybrid": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      default: return "bg-secondary/10 text-secondary-foreground border-secondary/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "automated": return Zap;
      case "manual": return Users;
      case "hybrid": return GitBranch;
      default: return Clock;
    }
  };

  return (
    <section className="py-20">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <Badge className="mb-4">Deep Dive</Badge>
          <h2 className="text-3xl font-bold mb-4">Underwriting Workflow</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive analysis of the underwriting domain showing detailed process flows, 
            decision matrices, system integrations, and performance metrics.
          </p>
        </div>

        <Tabs defaultValue="workflow" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="workflow">Process Flow</TabsTrigger>
            <TabsTrigger value="decisions">Decision Matrix</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="metrics">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="workflow" className="space-y-8">
            <div className="space-y-6">
              {workflowSteps.map((step, index) => {
                const StatusIcon = getStatusIcon(step.status);
                const StepIcon = step.icon;
                
                return (
                  <div key={step.id} className="relative">
                    <Card className="hover:shadow-card transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                              <StepIcon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="flex items-center gap-3">
                                {step.title}
                                <Badge className={getStatusColor(step.status)}>
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {step.status}
                                </Badge>
                              </CardTitle>
                              <CardDescription className="mt-1">
                                {step.description} • Duration: {step.duration}
                              </CardDescription>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <h5 className="font-medium text-foreground mb-2">Systems Involved</h5>
                            <div className="space-y-1">
                              {step.systems.map((system, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs mr-1 mb-1">
                                  {system}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <h5 className="font-medium text-foreground mb-2">Key Data Points</h5>
                            <div className="space-y-1">
                              {step.dataPoints.map((data, idx) => (
                                <div key={idx} className="text-sm text-muted-foreground flex items-center">
                                  <Database className="h-3 w-3 mr-1" />
                                  {data}
                                </div>
                              ))}
                            </div>
                          </div>

                          {step.decisions.length > 0 && (
                            <div>
                              <h5 className="font-medium text-foreground mb-2">Decision Points</h5>
                              <div className="space-y-1">
                                {step.decisions.map((decision, idx) => (
                                  <div key={idx} className="text-sm text-muted-foreground flex items-center">
                                    <GitBranch className="h-3 w-3 mr-1" />
                                    {decision}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                    
                    {index < workflowSteps.length - 1 && (
                      <div className="flex justify-center py-4">
                        <ArrowDown className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="decisions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Automated Decision Matrix</CardTitle>
                <CardDescription>
                  Rules-based decision criteria for automated underwriting decisions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {decisionMatrix.map((criteria, index) => (
                    <div key={index} className="space-y-3">
                      <h4 className="font-semibold text-foreground">{criteria.criteria}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                        {criteria.ranges.map((range, idx) => (
                          <Card key={idx} className="p-4">
                            <div className="text-center space-y-2">
                              <div className="font-medium">{range.range}</div>
                              <Badge className={range.color}>
                                {range.outcome}
                              </Badge>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Exception Handling</CardTitle>
                <CardDescription>
                  Process for handling cases that fall outside standard guidelines
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h5 className="font-medium">Compensating Factors</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• High cash reserves ({">"}6 months)</li>
                        <li>• Excellent payment history</li>
                        <li>• Minimal debt increase</li>
                        <li>• Professional/stable employment</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-medium">Escalation Triggers</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Multiple guideline exceptions</li>
                        <li>• High-risk property types</li>
                        <li>• Complex income scenarios</li>
                        <li>• Credit event explanations</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integrations" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {integrationPoints.map((integration, index) => (
                <Card key={index} className="hover:shadow-card transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-primary" />
                      {integration.system}
                    </CardTitle>
                    <CardDescription>{integration.purpose}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Frequency</span>
                        <Badge variant="outline">{integration.frequency}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Data Flow</span>
                        <span className="text-sm font-medium">{integration.dataFlow}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>API Standards & Patterns</CardTitle>
                <CardDescription>
                  Integration patterns and standards used across underwriting systems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h5 className="font-medium mb-3">Synchronous APIs</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Credit bureau calls</li>
                      <li>• Pricing calculations</li>
                      <li>• Real-time validation</li>
                      <li>• Decision responses</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium mb-3">Asynchronous Events</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Document uploads</li>
                      <li>• Condition updates</li>
                      <li>• Status changes</li>
                      <li>• Milestone notifications</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium mb-3">Batch Processing</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Bulk condition clearing</li>
                      <li>• Nightly data reconciliation</li>
                      <li>• Reporting extracts</li>
                      <li>• Archive processes</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {performanceMetrics.map((metric, index) => (
                <Card key={index} className="hover:shadow-card transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-foreground">{metric.metric}</h4>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                      <div className="text-2xl font-bold text-primary">{metric.value}</div>
                      <div className="text-sm text-muted-foreground">
                        Target: {metric.target}
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Key Performance Indicators
                </CardTitle>
                <CardDescription>
                  Strategic metrics for underwriting operational excellence
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h5 className="font-medium">Efficiency Metrics</h5>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Straight-Through Processing</span>
                        <span className="font-medium">68%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Average Touch Time</span>
                        <span className="font-medium">2.4 hours</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">File Completeness Rate</span>
                        <span className="font-medium">94%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h5 className="font-medium">Quality Metrics</h5>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Post-Closing Defect Rate</span>
                        <span className="font-medium">0.8%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Buyback Rate</span>
                        <span className="font-medium">0.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Compliance Score</span>
                        <span className="font-medium">98.5%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default UnderwritingDeepDive;