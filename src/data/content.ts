export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  badge: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  client: string;
  route: string;
  cargo: string;
  date: string;
  rating: number;
  quote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "trucks" | "vehicles" | "equipment" | "operations";
  image: string;
  description: string;
}

export const siteContent = {
  brand: {
    name: "C Five Transport",
    tagline: "Delivering You Peace of Mind.",
    founder: "Andrew C.",
    phone: "760-529-7249",
    displayPhone: "(760) 529-7249",
    email: "andrew@cfivegroup.com",
    headquarters: "Pacific Northwest & Nationwide Routes",
    operatingHours: "7 Days a Week • Direct Text & Call Updates",
  },

  stats: [
    { value: "100%", label: "Enclosed Protection", sub: "Clean & weather-tight" },
    { value: "500K+", label: "Miles Delivered", sub: "Cross-country safe routes" },
    { value: "5.0 ★", label: "Client Rating", sub: "Flawless communication" },
    { value: "24/7", label: "Direct Driver Contact", sub: "Talk directly to Andrew" },
  ],

  about: {
    badge: "About C Five Transport",
    heading: "More Than Transport - Personal Accountability For Your Precious Cargo",
    quote: "I love establishing long-lasting, meaningful connections and managing all the heavy stuff so that you don't have to.",
    storyP1:
      "Raised in the Rockies, I learned early what it takes to handle a truck and trailer safely over mountain passes and winter roads. I've always felt right at home out on the open highway.",
    storyP2:
      "After working with the Washington Motorcycle Road Racing Association — where I raced and hauled high-performance bikes — I set up my own enclosed trailer operation. Since then, I've personally hauled classic cars, motorcycles, boats, and family heirlooms safely across the country.",
    bullets: [
      "Direct Owner-Operator: The person who quotes you is the person who drives your load.",
      "Enclosed Air-Ride Rig: Zero rock chips, road grime, salt, or adverse weather.",
      "Constant In-Route Updates: Text notifications, checkpoint photos, and real-time ETAs.",
    ],
  },

  services: [
    {
      id: "enclosed-auto",
      title: "Enclosed Vehicle Transport",
      shortDesc: "Premium white-glove transport for exotics, luxury, and daily drivers.",
      fullDesc:
        "Guaranteed protection from road debris, weather, and sun damage. Low-clearance ramps and soft-tie systems ensure flawless handling.",
      icon: "Car",
      badge: "Premier Care",
      image: "/images/service-enclosed-auto.jpg",
    },
    {
      id: "classic-antiques",
      title: "Classic & Antique Cars",
      shortDesc: "Concours-level relocation for vintage, collector, and project vehicles.",
      fullDesc:
        "Treated with the reverence a timeless classic deserves. Secure winching and meticulous wheel-chocking for non-running or pristine restorations.",
      icon: "ShieldAlert",
      badge: "Collector Grade",
      image: "/images/service-classic-car.jpg",
    },
    {
      id: "motorcycles-powersports",
      title: "Motorcycles & Powersports",
      shortDesc: "Dirt bikes, race setups, cruisers, 3-wheelers, and custom trikes.",
      fullDesc:
        "Rooted in Washington Road Racing experience. Specially rigged wheel chocks and soft ratchet ties prevent suspension fatigue.",
      icon: "Zap",
      badge: "Racer Heritage",
      image: "/images/client-indian-motorcycle.jpg",
    },
    {
      id: "watercraft",
      title: "Boats & Jet Skis",
      shortDesc: "Sea-Doos, watercraft, and trailer setups safely hauled interstate.",
      fullDesc:
        "Full hitch inspection, safety chain reinforcement, and dual-strapped tie-downs for stable cross-country transit.",
      icon: "Anchor",
      badge: "Marine Transport",
      image: "/images/gallery-2.jpg",
    },
    {
      id: "specialty-freight",
      title: "High-Value Heirlooms & Furniture",
      shortDesc: "Antique china hutches, art collections, and delicate one-of-a-kind freight.",
      fullDesc:
        "Thorough moving-blanket padding, shrink wrap, and interior climate control so priceless family memories arrive intact.",
      icon: "PackageCheck",
      badge: "White Glove",
      image: "/images/service-heirlooms.jpg",
    },
    {
      id: "expedited-crosscountry",
      title: "Expedited Long-Haul Logistics",
      shortDesc: "Direct point-to-point dedicated delivery with zero terminal transfers.",
      fullDesc:
        "Your cargo stays on one single truck from initial pickup to final destination with no reloading risks.",
      icon: "Truck",
      badge: "Direct Route",
      image: "/images/service-highway.jpg",
    },
  ] as ServiceItem[],

  whyChooseUs: [
    {
      title: "Zero Middlemen / Direct Driver",
      desc: "You deal directly with Andrew from quote to keys. No call centers, no lost dispatch tickets, and no guesswork.",
      icon: "UserCheck",
    },
    {
      title: "100% Enclosed Trailer",
      desc: "Our clean, weather-tight enclosed trailer shields your vehicle or heirloom from wind, hail, road gravel, and harsh weather.",
      icon: "ShieldCheck",
    },
    {
      title: "Live GPS & Photo Milestones",
      desc: "Receive photo confirmations upon secure loading, en-route rest checkpoints, and advance ETA notifications.",
      icon: "Navigation",
    },
    {
      title: "Flexible Timelines & Exact Delivery",
      desc: "We work around your schedule, accommodating specific residential pickups, auction lots, and dealer transfers.",
      icon: "Clock",
    },
  ],

  howItWorks: [
    {
      step: "01",
      title: "Instant Custom Quote",
      desc: "Provide your pickup zip, delivery destination, and cargo type. We provide a transparent, all-inclusive rate.",
    },
    {
      step: "02",
      title: "Gentle White-Glove Loading",
      desc: "Using gentle-incline ramps, soft ties, and protective padding, cargo is safely locked into the enclosed setup.",
    },
    {
      step: "03",
      title: "Monitored Transit & Updates",
      desc: "Track the journey with proactive text messages, photos, and estimated arrival windows every step of the highway.",
    },
    {
      step: "04",
      title: "Safe Hand-Off & Inspection",
      desc: "Delivered right to your doorstep, garage, or facility in the exact immaculate condition it left in.",
    },
  ],

  gallery: [
    {
      id: "1",
      title: "Truck & Enclosed Trailer",
      category: "trucks",
      image: "/images/hero-truck.jpg",
      description: "Clean pickup and weather-tight enclosed trailer ready for neighborhood pickup.",
    },
    {
      id: "2",
      title: "3-Wheelers & Custom Rides",
      category: "vehicles",
      image: "/images/gallery-3.jpg",
      description: "Custom Polaris Slingshot strapped safely inside our enclosed trailer.",
    },
    {
      id: "3",
      title: "Scooters & Motorcycles",
      category: "equipment",
      image: "/images/gallery-1.jpg",
      description: "Vespa scooter secured with wheel chocks, soft straps, and moving blankets.",
    },
    {
      id: "4",
      title: "Jet Skis & Watercraft",
      category: "equipment",
      image: "/images/gallery-6.jpg",
      description: "Sea-Doo Spark strapped down and shielded inside the trailer.",
    },
    {
      id: "5",
      title: "Boats & Trailers",
      category: "vehicles",
      image: "/images/gallery-2.jpg",
      description: "Cabin cruiser towed cross-country with full hitch and safety checks.",
    },
    {
      id: "6",
      title: "Side-Door & Rear-Ramp Setup",
      category: "trucks",
      image: "/images/trailer.jpg",
      description: "Easy-access enclosed trailer built for careful residential loading.",
    },
    {
      id: "7",
      title: "Clean Wood-Lined Interior",
      category: "operations",
      image: "/images/gallery-4.jpg",
      description: "Gentle ramp incline and clean interior for low-clearance cargo.",
    },
    {
      id: "8",
      title: "In-Cab Camera Monitoring",
      category: "operations",
      image: "/images/gallery-5.jpg",
      description: "Constant rear-camera visibility from the cab on open-trailer hauls.",
    },
    {
      id: "9",
      title: "Vintage Bikes in E-Track Rig",
      category: "equipment",
      image: "/images/client-bikes-trailer-1.jpg",
      description: "Collector motorcycles locked into Condor wheel chocks and steel E-tracks.",
    },
    {
      id: "10",
      title: "Classic Indian Motorcycle",
      category: "equipment",
      image: "/images/client-indian-motorcycle.jpg",
      description: "White-glove enclosed handling for museum-grade vintage motorcycles.",
    },
    {
      id: "11",
      title: "Vintage Harley-Davidson",
      category: "equipment",
      image: "/images/client-harley-green.jpg",
      description: "Careful pickup and soft-tie transport for rare collector cruisers.",
    },
    {
      id: "12",
      title: "Custom Bobber Loading",
      category: "equipment",
      image: "/images/client-sacred-cow-bike.jpg",
      description: "Direct dock and residential pickup for one-of-a-kind custom builds.",
    },
    {
      id: "13",
      title: "Microfiber & Soft-Strap Care",
      category: "operations",
      image: "/images/client-triumph-msg.jpg",
      description: "Paint and chrome padded with clean microfiber towels and soft straps.",
    },
    {
      id: "14",
      title: "Full Collector Bike Load",
      category: "equipment",
      image: "/images/client-bikes-trailer-2.jpg",
      description: "Multi-bike enclosed hauls spaced safely with wheel chocks and floor rails.",
    },
  ] as GalleryItem[],

  testimonials: [
    {
      id: "t1",
      client: "Mark S.",
      cargo: "1964 Ford Falcon Futura",
      route: "Kirkland, WA to Eastern WA",
      date: "Verified Shipper",
      rating: 5,
      quote:
        "What a great experience with Andrew at C Five Transport. Andrew is very professional, also very flexible on dates and times. He picked up one of my cars in Kirkland, took it to Eastern WA, dropped it off, and brought another back the same day! Thank you Andrew for taking good care of my special vehicles!",
    },
    {
      id: "t2",
      client: "Sarah L.",
      cargo: "China Hutch (Antique Heirlooms)",
      route: "Cross-Country Relocation",
      date: "Verified Shipper",
      rating: 5,
      quote:
        "Andrew was incredible to work with! I've never used a cross country moving service before so I was skeptical. Andrew over-communicated throughout the entire process and it was fantastic. He picked up a very special family furniture piece and drove it cross country. It arrived fast, intact, and right on time!",
    },
    {
      id: "t3",
      client: "David M.",
      cargo: "Sea Doo & Trailer",
      route: "Americus, GA to Paducah, KY",
      date: "Verified Shipper",
      rating: 5,
      quote:
        "Top notch service at a reasonable price. My Sea Doo and trailer arrived in perfect condition and on time. Updates along the way were a great reassurance. Five stars all around!",
    },
    {
      id: "t4",
      client: "Raymond B.",
      cargo: "Polaris Slingshot 3-Wheeler",
      route: "Marana, AZ to Louisville, KY",
      date: "Verified Shipper",
      rating: 5,
      quote:
        "Andrew is phenomenal! Kept me posted the whole trip from Arizona to Kentucky. My Slingshot arrived in perfect condition inside the enclosed trailer. Outstanding service, fair pricing, and always communicates.",
    },
    {
      id: "t5",
      client: "Elena G.",
      cargo: "Designer Furniture",
      route: "Los Angeles, CA to Gilbert, AZ",
      date: "Verified Shipper",
      rating: 5,
      quote:
        "Absolutely fantastic experience! Andrew communicated promptly; very efficient and professional. This was my first time using this sort of service and I'm sold. Highly recommend C Five Transport!",
    },
  ] as TestimonialItem[],
};
