"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  {
    title: "Direct With Andrew",
    desc: "The person who quotes your trip is the one driving your load.",
    image: "/images/why-driver.jpg",
  },
  {
    title: "Clean Enclosed Trailer",
    desc: "Weather-tight protection with Condor wheel chocks and E-track rails.",
    image: "/images/client-bikes-trailer-2.jpg",
  },
  {
    title: "Soft Straps & Padding",
    desc: "Wheel chocks, moving blankets, and e-track tie-downs for delicate cargo.",
    image: "/images/why-straps.jpg",
  },
  {
    title: "Updates Along the Way",
    desc: "Direct texts, photos, and clear ETAs from pickup to your driveway.",
    image: "/images/gallery-5.jpg",
  },
];

export const WhyChooseUsVersionB: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-14 lg:py-18 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              Personal Care From Pickup to Drop-Off
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Small-business attention with years of real highway experience.
          </p>
        </Reveal>

        {/* 4 Photo-Led Reason Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 80}>
              <div className="group h-full rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-1 flex-1">
                  <h3 className="text-sm font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
