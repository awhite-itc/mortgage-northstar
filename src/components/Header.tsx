import { Building, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Building className="h-8 w-8 text-primary" />
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-gradient-primary rounded-full shadow-glow animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                ERA Dashboard
              </h1>
              <p className="text-xs text-muted-foreground">Enterprise Reference Architecture</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#overview" className="text-sm font-medium transition-colors hover:text-primary">
              Overview
            </a>
            <a href="#capabilities" className="text-sm font-medium transition-colors hover:text-primary">
              Capabilities
            </a>
            <a href="#architecture" className="text-sm font-medium transition-colors hover:text-primary">
              Architecture
            </a>
            <a href="#security" className="text-sm font-medium transition-colors hover:text-primary">
              Security
            </a>
          </nav>
          <Button variant="outline" size="sm" className="md:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;