import React from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { AuthDialog } from "./AuthDialog";
import logo from "../assets/logo.png";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <img 
            src={logo} 
            alt="Logo" 
            className="h-8 w-auto object-contain" 
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'inline-block';
            }} 
          />
          <span className="font-bold text-xl hidden sm:inline-block">Boss</span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#" className="hover:text-primary transition-colors">Home</a>
            <a href="#" className="hover:text-primary transition-colors">Services</a>
            <a href="#" className="hover:text-primary transition-colors">Pricing</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </nav>
          <div className="hidden md:block">
            <AuthDialog>
              <Button>Sign in</Button>
            </AuthDialog>
          </div>
          
          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-mr-2 md:-mr-0">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[350px] pr-0">
                <div className="flex flex-col gap-2 mt-8 pr-6">
                  <a href="#" className="text-lg font-medium hover:text-primary transition-colors py-3 border-b border-border/50 text-center">Home</a>
                  <a href="#" className="text-lg font-medium hover:text-primary transition-colors py-3 border-b border-border/50 text-center">Services</a>
                  <a href="#" className="text-lg font-medium hover:text-primary transition-colors py-3 border-b border-border/50 text-center">Pricing</a>
                  <a href="#" className="text-lg font-medium hover:text-primary transition-colors py-3 border-b border-border/50 text-center">Contact</a>
                  
                  <div className="mt-6">
                    <AuthDialog>
                      <Button className="w-full h-12 text-lg">Sign in</Button>
                    </AuthDialog>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
