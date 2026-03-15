"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import services from "@/db/services";

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState<any>(null);

  return (
    <section id="services" className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            Comprehensive business solutions under one roof
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ">
          {services.map((service) => (
            <Card
              key={service.id}
              className="p-6 hover:shadow-lg transition-all cursor-pointer border border-border hover:border-primary/50 group"
              onClick={() => setSelectedService(service)}
            >
              <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition">
                <div className="text-primary">{service.icon}</div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-foreground/60">{service.shortDesc}</p>
            </Card>
          ))}
        </div>
      </div>

      <Dialog
        open={!!selectedService}
        onOpenChange={() => setSelectedService(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg text-primary">
                {selectedService?.icon}
              </div>
              <DialogTitle className="text-2xl">
                {selectedService?.title}
              </DialogTitle>
            </div>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-foreground mb-2">Overview</h4>
              <p className="text-foreground/70 text-sm text-justify">
                {selectedService?.fullDesc}
              </p>
            </div>
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
              <p className="text-foreground font-medium text-justify">
                {selectedService?.sectionContent}
              </p>
            </div>
            <button
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
                setSelectedService(null);
              }}
              className="w-full mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition cursor-pointer"
            >
              Inquire About This Service
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ServicesSection;
