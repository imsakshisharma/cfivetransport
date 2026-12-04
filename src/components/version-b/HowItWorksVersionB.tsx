"use client";

import React from "react";
import Image from "next/image";
import { FileText, KeyRound, Radio, CheckCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const journeySteps = [
  {
    step: "01",
    title: "Quick Custom Quote",
    desc: "Share your pickup, drop-off, and what you're moving for a clear upfront price.",
    image: "/images/hero-truck.jpg",
    icon: <FileText className="w-4 h-4" />,
  },
  {
    step: "02",
    title: "Careful Loading",
    desc: "Gentle ramps, soft straps, and blankets lock your cargo safely inside.",
    image: "/images/client-sacred-cow-bike.jpg",
    icon: <KeyRound className="w-4 h-4" />,
  },
  {
    step: "03",
    title: "Updates on the Road",
    desc: "Get direct text check-ins, photos, and arrival ETAs straight from Andrew.",
    image: "/images/service-highway.jpg",
    icon: <Radio className="w-4 h-4" />,
  },
  {
    step: "04",
    title: "Safe Delivery",
    desc: "Delivered right to your door and inspected together at hand-off.",
    image: "/images/how-delivery.jpg",
    icon: <CheckCircle className="w-4 h-4" />,
  },
];

export const HowItWorksVersionB: React.FC = () => {
  return (
    <section id="how-it-works" className="py-14 lg:py-18 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              How It Works
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              Simple 4-Step Journey
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Straightforward scheduling and direct communication from quote to drop-off.
          </p>
        </Reveal>

        <div className="relative">
          {/* Subtle animated highway connector line on desktop */}
          <svg
            aria-hidden="true"
            className="hidden lg:block absolute top-24 left-12 right-12 w-[calc(100%-6rem)] h-4 pointer-events-none z-0"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="8"
              x2="100%"
              y2="8"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="6 6"
              className="animate-route-dash"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {journeySteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 90}>
                <div className="group h-full rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="relative aspect-16/10 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-slate-900/90 text-white font-mono font-bold text-xs flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {item.step}
                    </span>
                  </div>

                  <div className="p-5 space-y-2 flex-1">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-white text-amber-700 border border-slate-200 shrink-0 transition-colors duration-200 group-hover:border-amber-600/40">
                        {item.icon}
                      </div>
                      <h3 className="text-base font-bold text-slate-950">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
