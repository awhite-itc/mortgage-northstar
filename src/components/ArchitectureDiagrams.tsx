import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mermaid } from "@/components/ui/mermaid";
import { ArrowRight, ArrowLeft, Download, Share2, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const ArchitectureDiagrams = () => {
  const [activeTab, setActiveTab] = useState("capability");
  const [shareText, setShareText] = useState("Share Link");
  const { toast } = useToast();
  
  const tabOrder = ["capability", "context", "data", "deployment"];
  const currentIndex = tabOrder.indexOf(activeTab);
  
  const navigateNext = () => {
    if (currentIndex < tabOrder.length - 1) {
      setActiveTab(tabOrder[currentIndex + 1]);
    }
  };
  
  const navigatePrevious = () => {
    if (currentIndex > 0) {
      setActiveTab(tabOrder[currentIndex - 1]);
    }
  };

  // Update URL when tab changes
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('diagram', activeTab);
    window.history.replaceState({}, '', url);
  }, [activeTab]);

  // Read diagram from URL on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const diagramParam = urlParams.get('diagram');
    if (diagramParam && tabOrder.includes(diagramParam)) {
      setActiveTab(diagramParam);
    }
  }, []);

  const exportDiagram = async () => {
    try {
      const diagramElement = document.querySelector(`[data-diagram="${activeTab}"] svg`) as SVGElement;
      if (!diagramElement) {
        toast({
          title: "Export Failed",
          description: "Could not find diagram to export. Please try again.",
          variant: "destructive",
        });
        return;
      }

      // Get actual SVG dimensions
      const svgRect = diagramElement.getBoundingClientRect();
      const svgWidth = svgRect.width || 1200;
      const svgHeight = svgRect.height || 800;

      // Use much higher scale for export readability  
      const scale = 4;
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        toast({
          title: "Export Failed",
          description: "Could not create canvas context.",
          variant: "destructive",
        });
        return;
      }

      // Set canvas size with high scaling for text clarity
      canvas.width = svgWidth * scale;
      canvas.height = svgHeight * scale;
      canvas.style.width = `${svgWidth}px`;
      canvas.style.height = `${svgHeight}px`;

      // Scale the context and improve text rendering
      ctx.scale(scale, scale);
      ctx.imageSmoothingEnabled = false; // Keep text crisp

      // Clone SVG and enhance for export
      const clonedSvg = diagramElement.cloneNode(true) as SVGElement;
      clonedSvg.setAttribute('width', (svgWidth * scale).toString());
      clonedSvg.setAttribute('height', (svgHeight * scale).toString());
      
      // Enhance text elements for export
      const textElements = clonedSvg.querySelectorAll('text, tspan');
      textElements.forEach(el => {
        const current = el.getAttribute('font-size') || '22';
        const newSize = Math.max(parseInt(current) * 1.5, 28);
        el.setAttribute('font-size', newSize.toString());
        el.setAttribute('font-weight', '600');
      });
      
      const svgData = new XMLSerializer().serializeToString(clonedSvg);
      const img = new Image();
      
      img.onload = () => {
        // Fill white background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, svgWidth, svgHeight);
        
        // Draw the enhanced SVG
        ctx.drawImage(img, 0, 0, svgWidth, svgHeight);
        
        // Download the high-quality image
        const link = document.createElement('a');
        link.download = `architecture-${activeTab}-diagram.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        link.click();
        
        toast({
          title: "Diagram Exported",
          description: `Successfully exported ${activeTab} diagram with enhanced readability.`,
        });
      };

      img.onerror = () => {
        toast({
          title: "Export Failed",
          description: "Failed to load SVG for export.",
          variant: "destructive",
        });
      };
      
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    } catch (error) {
      toast({
        title: "Export Failed", 
        description: "An error occurred while exporting the diagram.",
        variant: "destructive",
      });
    }
  };

  const shareLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('diagram', activeTab);
      const shareUrl = url.toString();
      
      if (navigator.share) {
        await navigator.share({
          title: `Architecture Diagram - ${activeTab}`,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setShareText("Copied!");
        setTimeout(() => setShareText("Share Link"), 2000);
        
        toast({
          title: "Link Copied",
          description: "Diagram link copied to clipboard.",
        });
      }
    } catch (error) {
      toast({
        title: "Share Failed",
        description: "Could not share the diagram link.",
        variant: "destructive",
      });
    }
  };
  const capabilityMapChart = `
flowchart TB
  subgraph Acquisition
    A1[Lead Management]
    A2[Rate/Eligibility Engine]
    A3[Pre-Qualification]
  end
  subgraph Origination
    O1[Point of Sale POS]
    O2[Loan Origination System LOS]
    O3[Document Mgmt & eVault]
    O4[Underwriting & Rules]
    O5[Appraisal & Valuation]
    O6[Closing & eClose]
    O7[Post-Closing QC]
  end
  subgraph Secondary
    S1[Pricing & Lock]
    S2[Capital Markets/Hedging]
    S3[Pooling & Delivery]
    S4[MSR Mgmt]
  end
  subgraph Servicing
    SV1[Servicing System of Record]
    SV2[Payment & Escrow]
    SV3[Customer Service/CRM]
    SV4[Collections & Loss Mit]
    SV5[Default/REO]
    SV6[Investor & Reg Reporting]
  end
  subgraph "Enterprise Enablement"
    E1[API Gateway]
    E2[Event Mesh]
    E3[Master & Reference Data]
    E4[Data Platform/Lakehouse]
    E5[ML/MLOps]
    E6[Identity & Access]
    E7[Observability]
    E8[Security & Secrets]
    E9[CI/CD & Dev Platform]
  end
  A1-->O1-->O2-->O6-->S3
  S3-->SV1
  O4-->S1
  SV2-->SV6
  E1---O1
  E2---O2
  E4---E5
  E6---E1
`;

  const contextChart = `
flowchart LR
  Consumer[(Borrower)]
  Broker[(Broker/Correspondent)]
  Reg[(Regulators/GSEs)]
  Servicer[(Subservicers/Trustees)]
  Bank[(Banks/Custodians)]

  POS[POS]
  LOS[LOS]
  SOR[Servicing SOR]
  DP[Data Platform]
  API[API Gateway]
  EM[Event Mesh]

  Consumer<-->|Web/Mobile|POS
  Broker<-->|TPO Portal|POS
  POS<-->|APIs|LOS
  LOS<-->|Delivery|Reg
  LOS<-->|Pricing/Locks|Bank
  LOS-->|Pools|Reg
  SOR<-->|Investor Reports|Reg
  SOR<-->|Payments|Bank
  API---POS
  API---LOS
  API---SOR
  EM---LOS
  EM---SOR
  DP---LOS
  DP---SOR
`;

  const dataChart = `
flowchart TB
  subgraph "Source Systems"
    s1[POS]
    s2[LOS]
    s3[Servicing]
    s4[CRM]
    s5["External Data:<br/>Credit, AVM, Flood"]
  end
  subgraph Integration
    q1[Change Data Capture]
    q2[Event Bus]
    q3[Batch/Files]
  end
  subgraph Lakehouse
    l1["Ingest (Bronze)"]
    l2["Validated (Silver)"]
    l3["Curated (Gold)"]
    md[Master Data Services]
    cat[Data Catalog + Lineage]
    gov[Data Governance/Quality]
  end
  subgraph Serve
    sbi[BI/Reporting]
    sft[Feature Store]
    srt[Real-time Views]
    sds[Secure Data Shares]
  end

  s1-->q1-->l1
  s2-->q1
  s3-->q2-->l1
  s4-->q3-->l1
  s5-->q3-->l1
  l1-->l2-->l3
  md---l2
  cat---l1
  gov---l2
  l3-->sbi
  l3-->sds
  l2-->sft
  l3-->srt
`;

  const deploymentChart = `
flowchart TB
  subgraph Network
    igw[Internet Gateway]
    alb[App Load Balancer]
    nat[NAT]
  end
  subgraph "App Platform"
    aks[K8s Cluster]
    esb[Event Streaming]
    api[API Gateway]
    cicd[CI/CD]
  end
  subgraph "Data Platform"
    lake[Object Store]
    wh[Warehouse]
    fs[Feature Store]
    cat[Catalog]
  end
  subgraph Security
    kms[KMS/Secrets]
    siem[SIEM/SOAR]
    iam[Identity]
  end

  igw-->alb-->aks
  aks-->api
  aks-->esb
  esb-->lake
  lake-->wh
  wh-->fs
  cat---wh
  kms---aks
  kms---lake
  siem---aks
  iam---api
  cicd-->aks
`;

  return (
    <section id="architecture" className="py-20 bg-secondary/20">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl font-bold mb-4">Architecture Overview</h2>
          <p className="text-lg text-muted-foreground">
            Visual representation of system interactions, data flows, and enterprise topology.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="capability">Capability Map</TabsTrigger>
            <TabsTrigger value="context">Context Diagram</TabsTrigger>
            <TabsTrigger value="data">Data Architecture</TabsTrigger>
            <TabsTrigger value="deployment">Deployment</TabsTrigger>
          </TabsList>

          <TabsContent value="capability" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">C1</Badge>
                      Capability Map
                    </CardTitle>
                    <CardDescription>
                      Business to application alignment showing build/buy decisions and system relationships.
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={exportDiagram} variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                    <Button onClick={shareLink} variant="outline" size="sm">
                      {shareText === "Copied!" ? (
                        <Check className="h-4 w-4 mr-1" />
                      ) : (
                        <Share2 className="h-4 w-4 mr-1" />
                      )}
                      {shareText}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-4" data-diagram="capability">
                  <Mermaid chart={capabilityMapChart} className="w-full" />
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="text-sm text-muted-foreground">
                    High-level business capabilities and system alignment
                  </div>
                  <Button 
                    onClick={navigateNext}
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    View Context Diagram
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="context" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">C1</Badge>
                      Enterprise Context
                    </CardTitle>
                    <CardDescription>
                      External parties and top-level system interactions.
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={exportDiagram} variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                    <Button onClick={shareLink} variant="outline" size="sm">
                      {shareText === "Copied!" ? (
                        <Check className="h-4 w-4 mr-1" />
                      ) : (
                        <Share2 className="h-4 w-4 mr-1" />
                      )}
                      {shareText}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-4" data-diagram="context">
                  <Mermaid chart={contextChart} className="w-full" />
                </div>
                <div className="flex justify-between items-center mt-4">
                  <Button 
                    onClick={navigatePrevious}
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Capability Map
                  </Button>
                  <Button 
                    onClick={navigateNext}
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    View Data Architecture
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Data</Badge>
                      Data Reference Architecture
                    </CardTitle>
                    <CardDescription>
                      Data domains, lakehouse architecture, and governance patterns.
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={exportDiagram} variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                    <Button onClick={shareLink} variant="outline" size="sm">
                      {shareText === "Copied!" ? (
                        <Check className="h-4 w-4 mr-1" />
                      ) : (
                        <Share2 className="h-4 w-4 mr-1" />
                      )}
                      {shareText}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-4" data-diagram="data">
                  <Mermaid chart={dataChart} className="w-full" />
                </div>
                <div className="flex justify-between items-center mt-4">
                  <Button 
                    onClick={navigatePrevious}
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Context
                  </Button>
                  <Button 
                    onClick={navigateNext}
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    View Deployment
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deployment" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Cloud</Badge>
                      Reference Deployment Topology
                    </CardTitle>
                    <CardDescription>
                      Cloud-native deployment patterns adaptable for AWS/Azure/GCP.
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={exportDiagram} variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                    <Button onClick={shareLink} variant="outline" size="sm">
                      {shareText === "Copied!" ? (
                        <Check className="h-4 w-4 mr-1" />
                      ) : (
                        <Share2 className="h-4 w-4 mr-1" />
                      )}
                      {shareText}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-4" data-diagram="deployment">
                  <Mermaid chart={deploymentChart} className="w-full" />
                </div>
                <div className="flex justify-between items-center mt-4">
                  <Button 
                    onClick={navigatePrevious}
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Data Architecture
                  </Button>
                  <div className="text-sm text-muted-foreground">
                    Cloud deployment patterns for enterprise scalability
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

export default ArchitectureDiagrams;