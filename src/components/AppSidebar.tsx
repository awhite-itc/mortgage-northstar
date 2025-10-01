import { 
  Home, 
  Building2, 
  Network, 
  FileCheck, 
  Shield, 
  Map, 
  GitBranch,
  Settings,
  ChevronRight
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const mainSections = [
  { 
    title: "Overview", 
    id: "hero", 
    icon: Home,
    description: "Enterprise Reference Architecture" 
  },
  { 
    title: "Value Streams", 
    id: "value-streams", 
    icon: Building2,
    description: "Business capabilities & alignment" 
  },
  { 
    title: "Architecture", 
    id: "architecture", 
    icon: Network,
    description: "System diagrams & topology" 
  },
  { 
    title: "Underwriting", 
    id: "underwriting", 
    icon: FileCheck,
    description: "Decision engine deep dive" 
  },
  { 
    title: "Security", 
    id: "security", 
    icon: Shield,
    description: "Compliance & risk controls" 
  },
  { 
    title: "Roadmap", 
    id: "roadmap", 
    icon: Map,
    description: "Implementation principles" 
  },
];

const pages = [
  { 
    title: "Lending Processes", 
    url: "/lending-processes", 
    icon: GitBranch,
    description: "Detailed workflow diagrams" 
  },
  { 
    title: "Servicing Processes", 
    url: "/servicing-processes", 
    icon: Settings,
    description: "Payment & delinquency flows" 
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  
  const isCollapsed = state === "collapsed";
  const isHomePage = currentPath === "/";

  return (
    <Sidebar
      className={`transition-all duration-300 ${isCollapsed ? "w-16" : "w-72"}`}
      collapsible="icon"
    >
      <SidebarContent className="bg-card border-r border-border">
        {/* Brand */}
        <div className="p-4 border-b border-border">
          {!isCollapsed && (
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-foreground">ERA Navigation</h2>
              <p className="text-sm text-muted-foreground">Enterprise Reference Architecture</p>
            </div>
          )}
        </div>

        {/* Main Sections */}
        <SidebarGroup>
          {!isCollapsed && <SidebarGroupLabel>Business Domains</SidebarGroupLabel>}
          
          <SidebarGroupContent>
            <SidebarMenu>
              {mainSections.map((section) => (
                <SidebarMenuItem key={section.id}>
                  <SidebarMenuButton 
                    className={`group relative ${
                      isHomePage ? "cursor-pointer hover:bg-accent" : "opacity-50 cursor-not-allowed"
                    }`}
                    onClick={() => isHomePage && scrollToSection(section.id)}
                    disabled={!isHomePage}
                  >
                    <section.icon className={`h-5 w-5 ${isHomePage ? "text-primary" : "text-muted-foreground"}`} />
                    {!isCollapsed && (
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {section.title}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {section.description}
                        </div>
                      </div>
                    )}
                    {!isCollapsed && isHomePage && (
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Pages */}
        <SidebarGroup>
          {!isCollapsed && <SidebarGroupLabel>Detailed Views</SidebarGroupLabel>}
          
          <SidebarGroupContent>
            <SidebarMenu>
              {pages.map((page) => (
                <SidebarMenuItem key={page.url}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={page.url} 
                      className={({ isActive }) => 
                        `group relative ${isActive ? "bg-accent text-accent-foreground" : "hover:bg-accent"}`
                      }
                    >
                      <page.icon className="h-5 w-5 text-primary" />
                      {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {page.title}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {page.description}
                          </div>
                        </div>
                      )}
                      {!isCollapsed && (
                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}