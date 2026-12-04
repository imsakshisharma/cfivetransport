"use client";

import React from "react";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { siteContent } from "@/data/content";

export const FooterVersionB: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="relative h-11 w-44 bg-slate-950 p-2 rounded-xl flex items-center">
              <Image
                src="/images/logo.png"
                alt="C Five Transport"
                fill
                sizes="176px"
                className="object-contain p-1"
              />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Personal, enclosed transport for classic cars, motorcycles, watercraft, and family heirlooms across the country.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#quote" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Driver Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                  Call or Text Andrew
                </span>
                <a
                  href={`tel:${siteContent.brand.phone}`}
                  className="text-base font-bold text-white hover:text-amber-400 transition-colors"
                >
                  {siteContent.brand.displayPhone}
                </a>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                  Email
                </span>
                <a
                  href={`mailto:${siteContent.brand.email}`}
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  {siteContent.brand.email}
                </a>
              </div>
            </div>
          </div>

          {/* Coverage & Updates */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Routes &amp; Updates
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Based in the Pacific Northwest with nationwide door-to-door routes. Text and photo updates sent directly from Andrew while your cargo is on the road.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; 2026 C Five Transport. &ldquo;Delivering You Peace of Mind.&rdquo;
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer text-xs"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
