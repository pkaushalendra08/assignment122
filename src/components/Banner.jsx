import React from "react";
import { Button } from "@/components/ui/button";
import bannerImg from "../assets/banner.png";

export function Banner() {
  return (
    <section className="py-12 sm:py-16 bg-muted/10">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden shadow-xl h-[400px] sm:h-[500px] group">
          {/* Banner Image */}
          <img 
            src={bannerImg} 
            alt="Banner" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=1200";
            }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end">
            <div className="p-8 sm:p-12 md:p-16 w-full">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-sm leading-tight">
                Start Your Journey Today
              </h2>
              <p className="text-white/80 mb-8 max-w-2xl text-lg sm:text-xl drop-shadow">
                Join thousands of users who have transformed their workflow with our premium platform. Experience the difference now.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-12 shadow-lg">
                  Register
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white backdrop-blur-sm text-lg px-8 h-12">
                  Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
