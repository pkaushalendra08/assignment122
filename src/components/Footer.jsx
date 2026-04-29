import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon } from "./Icons";
import logo from "../assets/logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-muted/20 pt-16 pb-8 mt-auto">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="Logo" 
                className="h-10 w-auto" 
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <span className="font-bold text-2xl">Boss</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm">
              Transforming the healthcare experience with comprehensive digital solutions and reliable support when you need it most.
            </p>
            
            <div className="space-y-3 mt-4">
              <h4 className="font-semibold text-sm">Subscribe to our newsletter</h4>
              <div className="flex gap-2 max-w-sm">
                <Input type="email" placeholder="Enter your email" className="bg-background" />
                <Button>Subscribe</Button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-base text-foreground">Quick Links</h4>
            <nav className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Home</a>
              <a href="#" className="hover:text-primary transition-colors">Health Pocket</a>
              <a href="#" className="hover:text-primary transition-colors">Boss Plus</a>
              <a href="#" className="hover:text-primary transition-colors">Contact Us</a>
            </nav>
          </div>

          {/* Our Services */}
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-base text-foreground">Our Services</h4>
            <nav className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Health Checkups</a>
              <a href="#" className="hover:text-primary transition-colors">Lab Tests</a>
              <a href="#" className="hover:text-primary transition-colors">Medicine Delivery</a>
              <a href="#" className="hover:text-primary transition-colors">Medical Finance</a>
              <a href="#" className="hover:text-primary transition-colors">Telemedicine</a>
              <a href="#" className="hover:text-primary transition-colors">Emergency Support</a>
            </nav>
          </div>

          {/* Legal & Support */}
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-base text-foreground">Legal & Support</h4>
            <nav className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-primary transition-colors">Refund Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Disclaimer</a>
              <a href="#" className="hover:text-primary transition-colors">Grievance Portal</a>
              <a href="#" className="hover:text-primary transition-colors">FAQ's</a>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col-reverse md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Boss. All rights reserved.</p>
          
          <div className="flex gap-5">
            <a href="#" className="text-muted-foreground hover:text-primary transition-transform hover:scale-110">
              <FacebookIcon className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-transform hover:scale-110">
              <TwitterIcon className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-transform hover:scale-110">
              <InstagramIcon className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-transform hover:scale-110">
              <LinkedinIcon className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
