"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { siteContent } from "@/data/content";

export const AboutVersionB: React.FC = () => {
  return (
    <section id="about" className="py-14 lg:py-18 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Trailer Photo */}
          <Reveal className="lg:col-span-5" direction="up">
            <div className="group rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-md transition-shadow duration-300">
              <div className="relative aspect-16/10 w-full overflow-hidden">
                <Image
                  src="/images/trailer.jpg"
                  alt="C Five Transport Enclosed Trailer"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-3.5 bg-white border-t border-slate-200 text-xs text-slate-600">
                Clean, enclosed trailer with side access, gentle ramps, and soft-strap tie-downs.
              </div>
            </div>
          </Reveal>

          {/* Right Column: Concise Personal Story */}
          <Reveal className="lg:col-span-7 space-y-4" delay={100} direction="up">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Meet Andrew
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
                Family-Run Care With Years on the Highway
              </h2>
            </div>

            <blockquote className="border-l-2 border-amber-600 pl-4 text-sm font-medium text-slate-800 italic leading-relaxed">
              &ldquo;{siteContent.about.quote}&rdquo;
            </blockquote>

            <p className="text-sm text-slate-600 leading-relaxed">
              Raised in the Rockies and experienced from years with the Washington Motorcycle Road Racing Association, I run a hands-on enclosed transport setup — hauling classic cars, bikes, watercraft, and family heirlooms personally across the country.
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-slate-800">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>Talk Directly to Andrew</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>Photo &amp; Text Updates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>One Truck Door-to-Door</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
