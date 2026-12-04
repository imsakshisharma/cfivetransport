"use client";

import React from "react";
import Image from "next/image";
import {
  Car,
  ShieldAlert,
  Zap,
  Anchor,
  PackageCheck,
  Truck,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { siteContent } from "@/data/content";

const iconMap: Record<string, React.ReactNode> = {
  Car: <Car className="w-4 h-4" />,
  ShieldAlert: <ShieldAlert className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Anchor: <Anchor className="w-4 h-4" />,
  PackageCheck: <PackageCheck className="w-4 h-4" />,
  Truck: <Truck className="w-4 h-4" />,
};

export const ServicesVersionB: React.FC = () => {
  return (
    <section id="services" className="py-14 lg:py-20 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              Services
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              What We Safely Transport
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Clean, enclosed transport handled personally with soft tie-downs, gentle ramps, and care from door to door.
          </p>
        </Reveal>

        {/* Clean 3x2 Image-Focused Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteContent.services.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 70}>
              <div className="group h-full rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="relative aspect-16/10 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex items-start gap-3.5 flex-1">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-slate-800 shrink-0 mt-0.5 transition-colors duration-200 group-hover:border-amber-600/40 group-hover:text-amber-700">
                    {iconMap[service.icon]}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-950">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
