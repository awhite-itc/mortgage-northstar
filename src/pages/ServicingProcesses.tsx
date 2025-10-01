import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mermaid } from "@/components/ui/mermaid";
import { Button } from "@/components/ui/button";
import { ArrowLeft, DollarSign, AlertCircle, FileText, Users } from "lucide-react";
import { Link } from "react-router-dom";

const ServicingProcesses = () => {
  const paymentProcessing = `
sequenceDiagram
    participant B as Borrower
    participant P as Payment Portal
    participant S as Servicing System
    participant E as Escrow
    participant I as Investor
    participant C as Collections

    B->>P: Submit Payment
    P->>S: Process Payment
    S->>S: Apply to Principal & Interest
    S->>E: Allocate Escrow Funds
    E->>E: Pay Taxes & Insurance
    S->>I: Remit to Investor
    alt Payment Missed
        S->>C: Trigger Late Notice
        C->>B: Send Reminder
    end
    S->>B: Send Payment Confirmation
`;

  const delinquencyWorkflow = `
flowchart TD
    A[Payment Due Date] --> B{Payment Received?}
    B -->|Yes| C[Apply Payment & Update Account]
    B -->|No| D[Day 16: Late Fee Applied]
    D --> E[Day 30: First Delinquency Notice]
    E --> F{Payment Received?}
    F -->|Yes| C
    F -->|No| G[Day 60: Second Notice]
    G --> H{Payment Received?}
    H -->|Yes| C
    H -->|No| I[Day 90: Third Notice]
    I --> J[Loss Mitigation Review]
    J --> K{Workout Option Available?}
    K -->|Yes| L[Loan Modification/Forbearance]
    K -->|No| M[Day 120: Foreclosure Referral]
    L --> N{Payment Plan Success?}
    N -->|Yes| C
    N -->|No| M
    M --> O[Legal Process Initiated]
`;

  const escrowManagement = `
flowchart LR
    subgraph "Escrow Collection"
        A1[Monthly Payment]
        A2[Principal & Interest]
        A3[Escrow Portion]
    end
    subgraph "Escrow Account"
        B1[Tax Reserve]
        B2[Insurance Reserve]
        B3[HOA Reserve]
    end
    subgraph "Disbursements"
        C1[Property Tax Payment]
        C2[Homeowners Insurance]
        C3[HOA Dues]
    end
    subgraph "Annual Analysis"
        D1[Review Expenses]
        D2[Calculate New Payment]
        D3[Notify Borrower]
    end
    
    A1 --> A2
    A1 --> A3
    A3 --> B1
    A3 --> B2
    A3 --> B3
    
    B1 --> C1
    B2 --> C2
    B3 --> C3
    
    C1 --> D1
    C2 --> D1
    C3 --> D1
    D1 --> D2
    D2 --> D3
`;

  const lossModification = `
flowchart TB
    subgraph "Borrower Request"
        O1[Financial Hardship]
        O2[Submit Documentation]
        O3[Complete Application]
    end
    
    subgraph "Review & Analysis"
        CS1[Verify Income/Assets]
        CS2[Calculate Payment Capacity]
        CS3[Evaluate Options]
    end
    
    subgraph "Workout Options"
        AR1[Loan Modification]
        AR2[Forbearance Plan]
        AR3[Repayment Plan]
        AR4[Short Sale]
        AR5[Deed in Lieu]
    end
    
    subgraph "Implementation"
        ED1[Modify Terms]
        ED2[Update Account]
        ED3[New Payment Schedule]
        ED4[Monitor Compliance]
    end
    
    O1 --> O2 --> O3
    O3 --> CS1 --> CS2 --> CS3
    
    CS3 --> AR1
    CS3 --> AR2
    CS3 --> AR3
    CS3 --> AR4
    CS3 --> AR5
    
    AR1 --> ED1
    AR2 --> ED1
    AR3 --> ED1
    AR4 --> ED2
    AR5 --> ED2
    
    ED1 --> ED3
    ED2 --> ED3
    ED3 --> ED4
`;

  return (
    <div className="bg-background">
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
                <Badge variant="secondary">Enterprise Servicing</Badge>
              </div>
              <h1 className="text-4xl font-bold mb-6">
                Loan Servicing Processes & Workflows
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Comprehensive guide to payment processing, delinquency management, escrow administration, 
                and loss mitigation with detailed Enterprise Reference Architecture patterns.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                  <DollarSign className="w-8 h-8 text-primary" />
                  <div>
                    <div className="font-semibold">Payments</div>
                    <div className="text-sm text-muted-foreground">Processing & allocation</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-accent" />
                  <div>
                    <div className="font-semibold">Delinquency</div>
                    <div className="text-sm text-muted-foreground">Collection workflows</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                  <FileText className="w-8 h-8 text-secondary" />
                  <div>
                    <div className="font-semibold">Escrow</div>
                    <div className="text-sm text-muted-foreground">Tax & insurance management</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                  <Users className="w-8 h-8 text-muted-foreground" />
                  <div>
                    <div className="font-semibold">Loss Mitigation</div>
                    <div className="text-sm text-muted-foreground">Workout solutions</div>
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
              <h2 className="text-3xl font-bold mb-4">Detailed Servicing Workflows</h2>
              <p className="text-lg text-muted-foreground">
                Interactive diagrams showing the complete servicing ecosystem from payment processing to loss mitigation.
              </p>
            </div>

            <Tabs defaultValue="payments" className="space-y-8">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="payments">Payment Processing</TabsTrigger>
                <TabsTrigger value="delinquency">Delinquency Management</TabsTrigger>
                <TabsTrigger value="escrow">Escrow Administration</TabsTrigger>
                <TabsTrigger value="modification">Loss Mitigation</TabsTrigger>
              </TabsList>

              <TabsContent value="payments" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Sequence</Badge>
                      Payment Processing Workflow
                    </CardTitle>
                    <CardDescription>
                      Complete sequence from payment receipt to investor remittance, showing system interactions and allocation logic.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4 mb-6">
                      <Mermaid chart={paymentProcessing} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Payment Application Steps</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Receive payment via portal, ACH, or mail</li>
                          <li>• Validate payment amount and account</li>
                          <li>• Apply to principal, interest, escrow</li>
                          <li>• Update account balance and due date</li>
                          <li>• Process escrow disbursements</li>
                          <li>• Remit investor payments per schedule</li>
                          <li>• Send confirmation to borrower</li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold">Payment Methods</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Online payment portal (real-time)</li>
                          <li>• Auto-pay ACH (scheduled)</li>
                          <li>• Phone payment (IVR or agent)</li>
                          <li>• Mail-in check (processed 3-5 days)</li>
                          <li>• Wire transfer (same-day)</li>
                          <li>• Payroll deduction (employer)</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="delinquency" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Decision Tree</Badge>
                      Delinquency Management Logic
                    </CardTitle>
                    <CardDescription>
                      Automated escalation path showing collection actions, notice timing, and resolution triggers.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4 mb-6">
                      <Mermaid chart={delinquencyWorkflow} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-yellow-600">Early Stage (1-60 Days)</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Day 16: Late fee assessed</li>
                          <li>• Day 30: First courtesy notice</li>
                          <li>• Automated phone reminders</li>
                          <li>• Email/SMS notifications</li>
                          <li>• Payment plan options offered</li>
                          <li>• Minimal credit impact</li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-orange-600">Mid Stage (61-90 Days)</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Day 60: Second formal notice</li>
                          <li>• Day 90: Third notice (demand letter)</li>
                          <li>• Loss mitigation review initiated</li>
                          <li>• Modification options evaluated</li>
                          <li>• Credit reporting to bureaus</li>
                          <li>• Increased collection intensity</li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-red-600">Late Stage (90+ Days)</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Day 120: Foreclosure referral</li>
                          <li>• Legal notices issued</li>
                          <li>• Property inspection ordered</li>
                          <li>• Final workout opportunity</li>
                          <li>• Foreclosure timeline begins</li>
                          <li>• Significant credit damage</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="escrow" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Process Flow</Badge>
                      Escrow Administration Workflow
                    </CardTitle>
                    <CardDescription>
                      Monthly collection and disbursement cycle with annual analysis and payment adjustments.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4 mb-6">
                      <Mermaid chart={escrowManagement} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Escrow Components</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-primary/5 rounded border-l-4 border-primary">
                            <div className="font-medium">Property Taxes</div>
                            <div className="text-sm text-muted-foreground">Annual or semi-annual disbursements to tax authority</div>
                          </div>
                          <div className="p-3 bg-accent/5 rounded border-l-4 border-accent">
                            <div className="font-medium">Homeowners Insurance</div>
                            <div className="text-sm text-muted-foreground">Annual premium payment to insurer</div>
                          </div>
                          <div className="p-3 bg-secondary/5 rounded border-l-4 border-secondary">
                            <div className="font-medium">HOA Fees</div>
                            <div className="text-sm text-muted-foreground">Monthly or quarterly dues payment</div>
                          </div>
                          <div className="p-3 bg-muted/50 rounded border-l-4 border-muted-foreground">
                            <div className="font-medium">PMI Premium</div>
                            <div className="text-sm text-muted-foreground">Monthly mortgage insurance (if applicable)</div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold">Annual Analysis Process</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Review actual expenses vs. projections</li>
                          <li>• Calculate required cushion (2 months)</li>
                          <li>• Determine shortage or surplus</li>
                          <li>• Calculate new monthly payment</li>
                          <li>• Send analysis notice (30 days prior)</li>
                          <li>• Offer lump sum payment option</li>
                          <li>• Update payment effective date</li>
                          <li>• Document borrower consent</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="modification" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Workflow</Badge>
                      Loss Mitigation & Loan Modification
                    </CardTitle>
                    <CardDescription>
                      Comprehensive workout evaluation and implementation process for borrowers facing financial hardship.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4 mb-6">
                      <Mermaid chart={lossModification} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Workout Options Available</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded border-l-4 border-green-500">
                            <div className="font-medium">Loan Modification</div>
                            <div className="text-sm text-muted-foreground">Permanent change to rate, term, or principal balance</div>
                          </div>
                          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded border-l-4 border-blue-500">
                            <div className="font-medium">Forbearance Plan</div>
                            <div className="text-sm text-muted-foreground">Temporary suspension or reduction of payments</div>
                          </div>
                          <div className="p-3 bg-purple-50 dark:bg-purple-950/20 rounded border-l-4 border-purple-500">
                            <div className="font-medium">Repayment Plan</div>
                            <div className="text-sm text-muted-foreground">Structured plan to catch up on missed payments</div>
                          </div>
                          <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded border-l-4 border-orange-500">
                            <div className="font-medium">Short Sale</div>
                            <div className="text-sm text-muted-foreground">Sell property for less than loan balance</div>
                          </div>
                          <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded border-l-4 border-red-500">
                            <div className="font-medium">Deed in Lieu</div>
                            <div className="text-sm text-muted-foreground">Transfer property title to avoid foreclosure</div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold">Evaluation Criteria</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Current income and employment status</li>
                          <li>• Documented financial hardship</li>
                          <li>• Property occupancy (owner vs. investor)</li>
                          <li>• Current loan-to-value ratio</li>
                          <li>• Ability to make modified payments</li>
                          <li>• Duration of delinquency</li>
                          <li>• Previous modification attempts</li>
                          <li>• Investor/insurer guidelines</li>
                        </ul>
                        
                        <h4 className="font-semibold mt-6">Required Documentation</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Hardship letter explanation</li>
                          <li>• Recent pay stubs (60 days)</li>
                          <li>• Tax returns (2 years)</li>
                          <li>• Bank statements (2 months)</li>
                          <li>• Monthly expense worksheet</li>
                          <li>• Proof of assets and liabilities</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Key Metrics Section */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl font-bold mb-4">Servicing Performance Metrics</h2>
              <p className="text-lg text-muted-foreground">
                Critical KPIs for monitoring servicing operations effectiveness and customer satisfaction.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">Payment Application Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">Same Day</div>
                  <p className="text-sm text-muted-foreground mt-2">Target: 24 hours for electronic payments</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">Delinquency Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">&lt; 5%</div>
                  <p className="text-sm text-muted-foreground mt-2">Target: Loans 30+ days delinquent</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">Escrow Analysis Accuracy</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-secondary">99%</div>
                  <p className="text-sm text-muted-foreground mt-2">Target: Error-free calculations</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">Modification Success Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">70%</div>
                  <p className="text-sm text-muted-foreground mt-2">Target: Successful workout completion</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Compliance Requirements */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl font-bold mb-4">Servicing Compliance Requirements</h2>
              <p className="text-lg text-muted-foreground">
                Regulatory obligations and best practices for loan servicing operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>RESPA Compliance</CardTitle>
                  <CardDescription>Real Estate Settlement Procedures Act requirements</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Annual escrow account statements</li>
                    <li>• Servicing transfer notices (15 days)</li>
                    <li>• Error resolution procedures (30/60 days)</li>
                    <li>• Information request responses (30 days)</li>
                    <li>• Payoff statement delivery (7 days)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>FDCPA Guidelines</CardTitle>
                  <CardDescription>Fair Debt Collection Practices Act compliance</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• No harassment or abusive practices</li>
                    <li>• Validation notice within 5 days</li>
                    <li>• Cease communication upon request</li>
                    <li>• Contact time restrictions (8am-9pm)</li>
                    <li>• Third-party disclosure limitations</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>SCRA Protections</CardTitle>
                  <CardDescription>Servicemembers Civil Relief Act requirements</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Interest rate cap at 6% during service</li>
                    <li>• Foreclosure protection (9 months post-service)</li>
                    <li>• Stay of proceedings upon request</li>
                    <li>• Regular eligibility checks required</li>
                    <li>• Retroactive rate adjustments</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>CFPB Servicing Rules</CardTitle>
                  <CardDescription>Consumer Financial Protection Bureau regulations</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Early intervention for delinquent loans</li>
                    <li>• Loss mitigation continuity of contact</li>
                    <li>• Dual tracking prohibition</li>
                    <li>• Force-placed insurance restrictions</li>
                    <li>• Periodic statement requirements</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ServicingProcesses;
