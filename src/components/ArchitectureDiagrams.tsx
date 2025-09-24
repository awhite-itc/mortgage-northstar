import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ArchitectureDiagrams = () => {
  return (
    <section id="architecture" className="py-20 bg-secondary/20">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl font-bold mb-4">Architecture Overview</h2>
          <p className="text-lg text-muted-foreground">
            Visual representation of system interactions, data flows, and enterprise topology.
          </p>
        </div>

        <Tabs defaultValue="capability" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="capability">Capability Map</TabsTrigger>
            <TabsTrigger value="context">Context Diagram</TabsTrigger>
            <TabsTrigger value="data">Data Architecture</TabsTrigger>
            <TabsTrigger value="deployment">Deployment</TabsTrigger>
          </TabsList>

          <TabsContent value="capability" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge variant="outline">C1</Badge>
                  Capability Map
                </CardTitle>
                <CardDescription>
                  Business to application alignment showing build/buy decisions and system relationships.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="text-lg font-semibold text-foreground">Capability Map Diagram</div>
                    <div className="text-sm text-muted-foreground max-w-md">
                      Interactive diagram showing business to application alignment with build/buy decisions and system relationships across Acquisition, Origination, Secondary Market, Servicing, and Enterprise Enablement domains.
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-primary/10 p-2 rounded">Lead Management</div>
                      <div className="bg-primary/10 p-2 rounded">POS System</div>
                      <div className="bg-primary/10 p-2 rounded">LOS System</div>
                      <div className="bg-primary/10 p-2 rounded">Servicing SOR</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="context" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge variant="outline">C1</Badge>
                  Enterprise Context
                </CardTitle>
                <CardDescription>
                  External parties and top-level system interactions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="text-lg font-semibold text-foreground">Enterprise Context Diagram</div>
                    <div className="text-sm text-muted-foreground max-w-md">
                      Shows external parties (Borrowers, Brokers, Regulators, Banks) and their interactions with core systems (POS, LOS, Servicing SOR) through APIs and data platforms.
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-accent/10 p-2 rounded">Borrower Portal</div>
                      <div className="bg-accent/10 p-2 rounded">GSE Delivery</div>
                      <div className="bg-accent/10 p-2 rounded">Bank Integration</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge variant="outline">Data</Badge>
                  Data Reference Architecture
                </CardTitle>
                <CardDescription>
                  Data domains, lakehouse architecture, and governance patterns.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="text-lg font-semibold text-foreground">Data Reference Architecture</div>
                    <div className="text-sm text-muted-foreground max-w-md">
                      Lakehouse architecture with Bronze/Silver/Gold layers, featuring change data capture, event streaming, and master data services with governance and lineage tracking.
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-secondary/20 p-2 rounded">Bronze Layer</div>
                      <div className="bg-secondary/40 p-2 rounded">Silver Layer</div>
                      <div className="bg-secondary/60 p-2 rounded">Gold Layer</div>
                      <div className="bg-secondary/80 p-2 rounded">Feature Store</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deployment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge variant="outline">Cloud</Badge>
                  Reference Deployment Topology
                </CardTitle>
                <CardDescription>
                  Cloud-native deployment patterns adaptable for AWS/Azure/GCP.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="text-lg font-semibold text-foreground">Cloud Deployment Topology</div>
                    <div className="text-sm text-muted-foreground max-w-md">
                      Cloud-native architecture with Kubernetes clusters, event streaming, data platforms, and comprehensive security including KMS, SIEM, and identity management.
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-destructive/10 p-2 rounded">K8s Platform</div>
                      <div className="bg-destructive/10 p-2 rounded">Event Streaming</div>
                      <div className="bg-destructive/10 p-2 rounded">Data Lake</div>
                      <div className="bg-destructive/10 p-2 rounded">Security Layer</div>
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

export default ArchitectureDiagrams;