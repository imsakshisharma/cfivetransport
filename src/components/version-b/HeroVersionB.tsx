"use client";

import React from "react";
import Image from "next/image";
import { Phone, ArrowRight, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/data/content";

export const HeroVersionB: React.FC = () => {
  return (
    <section id="hero" className="relative bg-gradient-to-b from-white via-slate-50/70 to-white text-slate-900 overflow-hidden py-12 lg:py-20 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full max-w-full overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Warm, Straightforward Copy */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-4 animate-hero-up">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-amber-700 uppercase">
                {siteContent.brand.tagline}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
                Personal, Enclosed Transport You Can Count On.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Door-to-door enclosed transport for classic cars, motorcycles, watercraft, and family heirlooms — personally handled by Andrew from pickup to delivery.
              </p>
            </div>

            {/* Simple 3-point reassurance */}
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 pt-1 text-sm font-medium text-slate-700 animate-hero-up-delay-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>Direct Owner-Operator</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>100% Enclosed Trailer</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>Photo &amp; Text Updates</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 animate-hero-up-delay-2">
              <a href="#quote" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="group w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-semibold text-base py-6 px-7 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 gap-2 cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
              </a>

              <a
                href={`tel:${siteContent.brand.phone}`}
                className="w-full sm:w-auto"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border border-slate-300 hover:border-slate-400 bg-white text-slate-900 font-semibold text-base py-6 px-6 rounded-xl gap-2 transition-all duration-200 hover:shadow-sm cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-amber-700" />
                  <span>Call or Text {siteContent.brand.displayPhone}</span>
                </Button>
              </a>
            </div>

            {/* Quiet Trust Line */}
            <div className="pt-1 flex items-center gap-2.5 text-xs text-slate-500 animate-hero-up-delay-2">
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>5.0 Rated by Customers</span>
              </span>
              <span>&bull;</span>
              <span>Nationwide Door-to-Door</span>
            </div>
          </div>

          {/* Right Column: Clean Photo of Truck & Enclosed Trailer */}
          <div className="lg:col-span-6 relative animate-hero-up-delay-1">
            <div className="group relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-16/10 bg-slate-100">
              <Image
                src="/images/hero-truck.jpg"
                alt="C Five Transport Pickup Truck and Enclosed Trailer"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <p className="text-sm font-bold">Andrew&apos;s Truck &amp; Enclosed Trailer</p>
                  <p className="text-xs text-slate-200">Clean, weather-tight residential pickup &amp; delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
