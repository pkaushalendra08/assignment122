import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StatsCards() {
  const cardsData = [
    { title: "Analytics", value: "1,024", desc: "Active users this week" },
    { title: "Revenue", value: "$4,532", desc: "Gross income" },
    { title: "Conversions", value: "3.2%", desc: "Increase from last month" },
    { title: "Uptime", value: "99.9%", desc: "System reliability" },
  ];

  return (
    <section className="py-12 sm:py-16">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {cardsData.map((card, index) => (
            <Card key={index} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{card.value}</div>
                <p className="text-sm text-muted-foreground mt-2">{card.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
