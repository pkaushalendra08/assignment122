import React from "react";
import { Navbar } from "./components/Navbar";
import { HeroCarousel } from "./components/HeroCarousel";
import { StatsCards } from "./components/StatsCards";
import { Banner } from "./components/Banner";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <HeroCarousel />
        <StatsCards />
        <Banner />
      </main>
      <Footer />
    </div>
  );
}
