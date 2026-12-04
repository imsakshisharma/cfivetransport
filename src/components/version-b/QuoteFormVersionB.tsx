"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  Truck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/ui/Reveal";
import { siteContent } from "@/data/content";

export const QuoteFormVersionB: React.FC = () => {
  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    cargoType: "classic-car",
    cargoDetails: "",
    targetDate: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="quote" className="py-14 lg:py-20 bg-slate-50 text-slate-900 scroll-mt-10 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5-col): Direct Contact */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Get a Quote
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
                Tell Andrew What You&apos;re Moving
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Send your route details here or call/text directly. You&apos;ll always hear back straight from Andrew — no brokers or call centers.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`tel:${siteContent.brand.phone}`}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-100/70 transition-all duration-200"
              >
                <div className="p-2.5 rounded-xl bg-slate-50 text-amber-700 border border-slate-200 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Call or Text Andrew
                  </div>
                  <div className="text-base font-bold text-slate-950">
                    {siteContent.brand.displayPhone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${siteContent.brand.email}`}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-100/70 transition-all duration-200"
              >
                <div className="p-2.5 rounded-xl bg-slate-50 text-slate-800 border border-slate-200 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </div>
                  <div className="text-sm font-bold text-slate-950">
                    {siteContent.brand.email}
                  </div>
                </div>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-slate-900">
                What to Expect:
              </div>
              <ul className="text-xs space-y-1.5 text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-800 shrink-0" />
                  <span>Clear, upfront quote with no surprise fees</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-800 shrink-0" />
                  <span>Direct phone updates and photos along the route</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-800 shrink-0" />
                  <span>Door-to-door pickup and delivery</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Right Column (7-col): Quote Form */}
          <Reveal className="lg:col-span-7" delay={100}>
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs">
              {submitted ? (
                <div className="py-10 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-950">
                      Quote Request Received!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                      Thank you, <strong className="text-slate-900">{formData.name || "friend"}</strong>! Andrew will review your route from <strong className="text-slate-900">{formData.origin || "Origin"}</strong> to <strong className="text-slate-900">{formData.destination || "Destination"}</strong> and get back to you soon.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="text-xs bg-white"
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-200 pb-3">
                    <h3 className="text-lg font-bold text-slate-950">
                      Quick Quote Request
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Share your pickup, drop-off, and what you&apos;re shipping.
                    </p>
                  </div>

                  {/* Route inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-800 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>Pickup Location *</span>
                      </label>
                      <Input
                        required
                        placeholder="e.g. Seattle, WA 98101"
                        value={formData.origin}
                        onChange={(e) =>
                          setFormData({ ...formData, origin: e.target.value })
                        }
                        className="bg-white border-slate-200 text-slate-900 text-xs h-10 focus-visible:ring-slate-900"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-800 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>Delivery Destination *</span>
                      </label>
                      <Input
                        required
                        placeholder="e.g. Phoenix, AZ 85001"
                        value={formData.destination}
                        onChange={(e) =>
                          setFormData({ ...formData, destination: e.target.value })
                        }
                        className="bg-white border-slate-200 text-slate-900 text-xs h-10 focus-visible:ring-slate-900"
                      />
                    </div>
                  </div>

                  {/* Cargo type select */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-800 flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-slate-500" />
                        <span>What Are You Shipping? *</span>
                      </label>
                      <select
                        value={formData.cargoType}
                        onChange={(e) =>
                          setFormData({ ...formData, cargoType: e.target.value })
                        }
                        className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      >
                        <option value="classic-car">Classic / Vintage Car</option>
                        <option value="exotic-car">Car / SUV / Exotic</option>
                        <option value="motorcycle">Motorcycle / Scooter / Dirt Bike</option>
                        <option value="powersports">3-Wheeler / Slingshot / ATV</option>
                        <option value="watercraft">Boat / Sea-Doo / Jet Ski</option>
                        <option value="furniture">Antique Furniture / Heirloom</option>
                        <option value="other">Other Specialty Item</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-800 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        <span>Target Date *</span>
                      </label>
                      <Input
                        type="date"
                        required
                        value={formData.targetDate}
                        onChange={(e) =>
                          setFormData({ ...formData, targetDate: e.target.value })
                        }
                        className="bg-white border-slate-200 text-slate-900 text-xs h-10 focus-visible:ring-slate-900"
                      />
                    </div>
                  </div>

                  {/* Cargo description */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-800">
                      Item Details (Year, Make, Model, or Size) *
                    </label>
                    <Input
                      required
                      placeholder="e.g. 1964 Ford Falcon Futura or Polaris Slingshot"
                      value={formData.cargoDetails}
                      onChange={(e) =>
                        setFormData({ ...formData, cargoDetails: e.target.value })
                      }
                      className="bg-white border-slate-200 text-slate-900 text-xs h-10 focus-visible:ring-slate-900"
                    />
                  </div>

                  {/* Contact details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-800">
                        Your Name *
                      </label>
                      <Input
                        required
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="bg-white border-slate-200 text-slate-900 text-xs h-10 focus-visible:ring-slate-900"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-800">
                        Phone *
                      </label>
                      <Input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="bg-white border-slate-200 text-slate-900 text-xs h-10 focus-visible:ring-slate-900"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-800">
                        Email *
                      </label>
                      <Input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="bg-white border-slate-200 text-slate-900 text-xs h-10 focus-visible:ring-slate-900"
                      />
                    </div>
                  </div>

                  {/* Special notes */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-800">
                      Notes or Timing Details (Optional)
                    </label>
                    <Textarea
                      placeholder="e.g. Non-running vehicle, residential driveway, flexible pickup dates..."
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      className="bg-white border-slate-200 text-slate-900 text-xs focus-visible:ring-slate-900"
                      rows={2}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full py-3.5 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 mt-2"
                  >
                    <span>Send Quote Request to Andrew</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
