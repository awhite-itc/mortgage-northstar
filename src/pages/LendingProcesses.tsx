import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mermaid } from "@/components/ui/mermaid";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, TrendingUp, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";

const LendingProcesses = () => {
  const originationWorkflow = `
sequenceDiagram
    participant B as Borrower
    participant P as POS System
    participant L as LOS
    participant U as Underwriting
    participant A as Appraisal
    participant C as Closing
    participant S as Secondary Market

    B->>P: Submit Application
    P->>L: Create Loan File
    L->>U: Initial Underwriting
    U->>B: Request Documentation
    B->>L: Submit Documents
    L->>A: Order Appraisal
    A->>L: Appraisal Report
    L->>U: Final Underwriting
    U->>L: Approval with Conditions
    L->>B: Clear to Close
    B->>C: Schedule Closing
    C->>L: Loan Funded
    L->>S: Deliver to Secondary Market
`;

  const underwritingDecisionTree = `
flowchart TD
    A[Loan Application] --> B{Credit Score >= 620?}
    B -->|No| C[Decline - Credit Risk]
    B -->|Yes| D{DTI Ratio <= 43%?}
    D -->|No| E[Manual Underwriting Required]
    D -->|Yes| F{LTV Ratio <= 80%?}
    F -->|No| G[PMI Required]
    F -->|Yes| H{Income Verification?}
    G --> H
    H -->|Failed| I[Request Additional Documentation]
    H -->|Passed| J{Appraisal Value OK?}
    J -->|No| K[Request New Appraisal/Renegotiate]
    J -->|Yes| L[Conditional Approval]
    L --> M{All Conditions Met?}
    M -->|No| N[Outstanding Conditions]
    M -->|Yes| O[Clear to Close]
    E --> P[Senior Underwriter Review]
    P --> Q{Manual Approval?}
    Q -->|Yes| L
    Q -->|No| C
`;

  const complianceWorkflow = `
flowchart LR
    subgraph "Pre-Application"
        A1[Fair Lending Check]
        A2[HMDA Data Collection]
    end
    subgraph "Application"
        B1[TRID Disclosures]
        B2[Loan Estimate]
        B3[Intent to Proceed]
    end
    subgraph "Processing"
        C1[Income/Asset Verification]
        C2[AML/KYC Screening]
        C3[Fraud Detection]
    end
    subgraph "Underwriting"
        D1[QM/ATR Verification]
        D2[Appraisal Independence]
        D3[Fair Lending Review]
    end
    subgraph "Closing"
        E1[Closing Disclosure]
        E2[Right of Rescission]
        E3[Final QC Review]
    end
    
    A1 --> A2 --> B1 --> B2 --> B3
    B3 --> C1 --> C2 --> C3
    C3 --> D1 --> D2 --> D3
    D3 --> E1 --> E2 --> E3
`;

  const dataFlow = `
flowchart TB
    subgraph "Origination Data Sources"
        O1[Credit Bureau]
        O2[Income Verification]
        O3[Asset Verification]
        O4[Property Appraisal]
        O5[Title/Insurance]
    end
    
    subgraph "Core Systems"
        CS1[LOS Database]
        CS2[Document Management]
        CS3[Pricing Engine]
        CS4[Compliance Engine]
    end
    
    subgraph "Analytics & Reporting"
        AR1[Risk Analytics]
        AR2[Performance Metrics]
        AR3[Regulatory Reporting]
        AR4[Investor Reporting]
    end
    
    subgraph "External Delivery"
        ED1[GSE Delivery]
        ED2[Warehouse Funding]
        ED3[Servicing Transfer]
        ED4[Investor Delivery]
    end
    
    O1 --> CS1
    O2 --> CS1
    O3 --> CS1
    O4 --> CS1
    O5 --> CS1
    
    CS1 --> CS2
    CS1 --> CS3
    CS1 --> CS4
    
    CS1 --> AR1
    CS1 --> AR2
    CS1 --> AR3
    CS1 --> AR4
    
    AR1 --> ED1
    AR2 --> ED2
    AR3 --> ED3
    AR4 --> ED4
`;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-6">
                <Link to="/">
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Overview
                  </Button>
                </Link>
                <Badge variant="secondary">Enterprise Lending</Badge>
              </div>
              <h1 className="text-4xl font-bold mb-6">
                Lending Processes & Workflows
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Comprehensive guide to mortgage origination, underwriting, and compliance workflows 
                with detailed Enterprise Reference Architecture patterns.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <div className="font-semibold">Origination</div>
                    <div className="text-sm text-muted-foreground">End-to-end process</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                  <TrendingUp className="w-8 h-8 text-accent" />
                  <div>
                    <div className="font-semibold">Underwriting</div>
                    <div className="text-sm text-muted-foreground">Decision workflows</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                  <Shield className="w-8 h-8 text-secondary" />
                  <div>
                    <div className="font-semibold">Compliance</div>
                    <div className="text-sm text-muted-foreground">Regulatory adherence</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                  <Users className="w-8 h-8 text-muted-foreground" />
                  <div>
                    <div className="font-semibold">Data Flow</div>
                    <div className="text-sm text-muted-foreground">Information architecture</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Workflows */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl font-bold mb-4">Detailed Process Workflows</h2>
              <p className="text-lg text-muted-foreground">
                Interactive diagrams showing the complete lending ecosystem from application to delivery.
              </p>
            </div>

            <Tabs defaultValue="origination" className="space-y-8">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="origination">Origination Flow</TabsTrigger>
                <TabsTrigger value="underwriting">Underwriting Logic</TabsTrigger>
                <TabsTrigger value="compliance">Compliance Gates</TabsTrigger>
                <TabsTrigger value="dataflow">Data Architecture</TabsTrigger>
              </TabsList>

              <TabsContent value="origination" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Sequence</Badge>
                      Loan Origination Workflow
                    </CardTitle>
                    <CardDescription>
                      Complete sequence from application to secondary market delivery, showing system interactions and decision points.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4 mb-6">
                      <Mermaid chart={originationWorkflow} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Key Process Steps</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Initial application intake via POS system</li>
                          <li>• Automated data validation and credit pull</li>
                          <li>• Document collection and verification</li>
                          <li>• Appraisal ordering and review</li>
                          <li>• Final underwriting decision</li>
                          <li>• Closing coordination and funding</li>
                          <li>• Secondary market delivery</li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold">System Touchpoints</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• POS: Customer-facing application portal</li>
                          <li>• LOS: Central loan processing hub</li>
                          <li>• Underwriting: Automated and manual review</li>
                          <li>• Appraisal: Third-party valuation services</li>
                          <li>• Closing: Settlement and funding systems</li>
                          <li>• Secondary: GSE delivery platforms</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="underwriting" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Decision Tree</Badge>
                      Underwriting Decision Logic
                    </CardTitle>
                    <CardDescription>
                      Automated decision matrix showing approval paths, decline reasons, and manual review triggers.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4 mb-6">
                      <Mermaid chart={underwritingDecisionTree} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-green-600">Approval Criteria</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Credit Score ≥ 620</li>
                          <li>• DTI Ratio ≤ 43%</li>
                          <li>• LTV Ratio ≤ 80%</li>
                          <li>• Income verification passed</li>
                          <li>• Satisfactory appraisal</li>
                          <li>• All conditions cleared</li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-yellow-600">Review Triggers</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• DTI Ratio &gt; 43%</li>
                          <li>• High LTV with compensating factors</li>
                          <li>• Non-traditional income sources</li>
                          <li>• Complex property types</li>
                          <li>• Credit anomalies</li>
                          <li>• Regulatory flags</li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-red-600">Decline Reasons</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Credit Score &lt; 620</li>
                          <li>• Insufficient income</li>
                          <li>• High debt-to-income</li>
                          <li>• Property value issues</li>
                          <li>• Incomplete documentation</li>
                          <li>• Fraud indicators</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="compliance" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Compliance</Badge>
                      Regulatory Compliance Workflow
                    </CardTitle>
                    <CardDescription>
                      Mandatory compliance checkpoints throughout the lending process ensuring regulatory adherence.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4 mb-6">
                      <Mermaid chart={complianceWorkflow} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Regulatory Requirements</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-primary/5 rounded border-l-4 border-primary">
                            <div className="font-medium">TRID Compliance</div>
                            <div className="text-sm text-muted-foreground">Loan Estimate and Closing Disclosure timing requirements</div>
                          </div>
                          <div className="p-3 bg-accent/5 rounded border-l-4 border-accent">
                            <div className="font-medium">Fair Lending</div>
                            <div className="text-sm text-muted-foreground">ECOA and Fair Housing Act compliance monitoring</div>
                          </div>
                          <div className="p-3 bg-secondary/5 rounded border-l-4 border-secondary">
                            <div className="font-medium">QM/ATR Rules</div>
                            <div className="text-sm text-muted-foreground">Ability-to-Repay and Qualified Mortgage verification</div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold">Compliance Controls</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Automated HMDA data collection</li>
                          <li>• Real-time fair lending monitoring</li>
                          <li>• AML/KYC screening at application</li>
                          <li>• Fraud detection algorithms</li>
                          <li>• Appraisal independence verification</li>
                          <li>• Final QC review before funding</li>
                          <li>• Audit trail maintenance</li>
                          <li>• Regulatory reporting automation</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="dataflow" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Data</Badge>
                      Lending Data Architecture
                    </CardTitle>
                    <CardDescription>
                      Information flow from origination through delivery, showing data sources, processing, and distribution.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4 mb-6">
                      <Mermaid chart={dataFlow} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Data Sources & Quality</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between p-2 bg-muted/30 rounded">
                            <span>Credit Bureau Data</span>
                            <Badge variant="outline" className="text-xs">Real-time</Badge>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/30 rounded">
                            <span>Income Verification</span>
                            <Badge variant="outline" className="text-xs">API/Manual</Badge>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/30 rounded">
                            <span>Asset Verification</span>
                            <Badge variant="outline" className="text-xs">Third-party</Badge>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/30 rounded">
                            <span>Property Appraisal</span>
                            <Badge variant="outline" className="text-xs">External</Badge>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/30 rounded">
                            <span>Title & Insurance</span>
                            <Badge variant="outline" className="text-xs">Vendor APIs</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold">Data Governance</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• PII encryption and tokenization</li>
                          <li>• Data lineage and audit trails</li>
                          <li>• Quality validation at ingestion</li>
                          <li>• Real-time data synchronization</li>
                          <li>• Backup and recovery procedures</li>
                          <li>• Regulatory data retention policies</li>
                          <li>• Access controls and monitoring</li>
                          <li>• Data masking for non-production</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LendingProcesses;