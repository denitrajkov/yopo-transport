export const siteConfig = {
  name: "Yopo Expedite",
  siteUrl: "https://www.yopoexpedite.com",
  tagline: "Freight Moved With Precision",
  description:
    "Yopo Expedite delivers premium freight transportation and logistics solutions across the United States, built on reliability, safety, and dedicated service.",
  fmcsa: "https://safer.fmcsa.dot.gov/query.asp?query_param=USDOT&query_string=2435654&query_type=queryCarrierSnapshot&searchtype=ANY",
  phone: "+1 708 550 4407",
  email: "safety@yopoexpedite.com",
  careersEmail: "safety@yopoexpedite.com",
  address: "15131 Kedzie Ave, Markham, IL 60428",
  hoursShort: "Mon–Fri, 7am–7pm CT",
  mapsUrl:
    "https://www.google.com/maps/place/Yopo+Parking/@41.6175381,-87.6972756,144m/data=!3m1!1e3!4m6!3m5!1s0x880e3dbf8bdc6ec7:0x775e8f41cf3e2f4!8m2!3d41.6177753!4d-87.6977153!16s%2Fg%2F11j2w66lyb?entry=tts&g_ep=EgoyMDI2MDYyOS4wIPu8ASoASAFQAw%3D%3D&skid=cdeb39d0-0356-4b9c-9eed-6e5e0ca3d6d1",
  mapsEmbedUrl: "https://www.google.com/maps?q=41.6177753,-87.6977153&z=16&output=embed",
};


export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/yopoexpediteinc" },
  { name: "Instagram", href: "https://www.instagram.com/yopoexpedite/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/yopo-expedite-inc" },
];

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/for-shippers", label: "Shippers" },
  { href: "/for-brokers", label: "Brokers" },
  { href: "/blog", label: "Blog" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

// Shown in the footer only, not the main nav.
export const footerOnlyLinks = [
  { href: "/fleet", label: "Fleet & Safety" },
  { href: "/careers", label: "Careers" },
  { href: "/become-a-driver", label: "Owner Operator Application" },
];

export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  highlights: string[];
  heading: string;
  preparation: string;
  question: string;
  answer: string;
};

export const services: Service[] = [
  {
    slug: "freight-transportation",
    heading: "Nationwide Freight Transportation",
    preparation: "For a shipment leaving the Midwest, list the pickup and delivery ZIP codes, local appointment times and any intermediate stops in order. Include the receiving hours at each stop so dispatch can check the route before you commit to a delivery date.",
    question: "What if my receiver changes an appointment?",
    answer: "Contact dispatch with the load reference, the new window and a receiving contact. Ask for a revised arrival estimate before changing downstream dock bookings.",
    name: "Freight Transportation",
    shortDescription:
      "Comprehensive freight solutions engineered around your product, timeline, and budget.",
    description:
      "Our core freight transportation service moves shipments of every size across the country, backed by careful routing, vetted carriers, and proactive communication from pickup to delivery.",
    image:
      "/images/truck-face.png",
    highlights: [
      "Nationwide coverage",
      "Real-time shipment visibility",
      "Dedicated account support",
    ],
  },
  {
    slug: "full-truckload",
    heading: "Full Truckload Shipping (FTL)",
    preparation: "Send the loaded dimensions and weight of each pallet, including overhang. Tell us which pallets can be stacked and whether the receiver needs a particular unloading order. A light shipment can still require a whole trailer when it takes up the available floor space.",
    question: "Can I book a truck for a partial load?",
    answer: "Yes. Exclusive use can make sense when a shipment needs to stay together or handling is a concern. For a few standard pallets with flexible timing, request an LTL comparison.",
    name: "Full Truckload (FTL)",
    shortDescription:
      "Exclusive trailer space for large shipments that need speed and simplicity.",
    description:
      "When your freight fills a trailer — or you simply want it to move without stops — our FTL service provides a dedicated truck from origin to destination, minimizing handling and transit time.",
    image:
      "/images/yopo-freight.png",
    highlights: [
      "Direct, single-stop routing",
      "Reduced handling risk",
      "Flexible scheduling windows",
    ],
  },
  {
    slug: "less-than-truckload",
    heading: "Less Than Truckload Shipping (LTL)",
    preparation: "Measure each wrapped pallet at its widest point, including the base, and weigh it with its packaging. Include the commodity, freight class if known, and any restrictions on stacking. Label each pallet with the destination and shipment reference.",
    question: "What if a location has no dock?",
    answer: "Flag that location in the quote request and explain what unloading equipment is available. Dispatch can check whether liftgate service or another arrangement is possible before pickup.",
    name: "Less Than Truckload (LTL)",
    shortDescription:
      "Cost-efficient shipping for smaller freight that doesn't require a full trailer.",
    description:
      "Our LTL network lets you pay only for the space you use, consolidating your shipment with others while maintaining careful tracking and handling standards throughout transit.",
    image:
      "/images/truck-nature.png",
    highlights: [
      "Pay-for-space pricing",
      "Consolidated network routing",
      "Ideal for recurring smaller loads",
    ],
  },
  {
    slug: "dry-van",
    name: "Dry Van Transportation",
    heading: "53-Foot Dry Van Transportation",
    image: "/images/trucks.png",
    shortDescription: "Enclosed trailer space for packaged goods that travel at ambient temperature.",
    description: "Our 53-foot dry vans shield boxed goods, pallets and other packaged freight from weather during transit. This option suits products that can tolerate temperature changes on the road and at loading docks.",
    highlights: ["Enclosed trailers", "Palletized goods", "Dock-to-dock planning"],
    preparation: "Send the height of your tallest loaded pallet and the width of your largest piece. Include the loading method and any securement instructions. A forklift entering from the rear needs room to position each unit, so trailer length alone cannot confirm fit.",
    question: "Can a dry van keep a load cold?",
    answer: "A standard dry van has no active refrigeration. Share any temperature limits before requesting equipment so dispatch can assess suitability.",
  },
  {
    slug: "dedicated-transportation",
    name: "Dedicated Transportation",
    heading: "Dedicated Transportation for Recurring Loads",
    image: "/images/yopo-freight.png",
    shortDescription: "Plan recurring shipments around production runs and receiving schedules.",
    description: "When a plant replenishes the same distribution center every week, a dedicated transportation plan gives both docks a common schedule. We review the lane, volume and equipment needs with you to determine what capacity can be reserved.",
    highlights: ["Repeat lanes", "Volume planning", "Scheduled pickups"],
    preparation: "Start with a typical week. List each shipping day, trailer count, dock window and expected loading time. Mark seasonal peaks separately so the team can distinguish regular demand from extra trips and agree on how changes should be communicated.",
    question: "Is one shipment enough to get started?",
    answer: "For a single delivery, request a truckload quote. If you expect that lane to repeat, include the next expected dates so we can discuss a recurring schedule.",
  },
  {
    slug: "expedited-freight",
    name: "Expedited Freight",
    heading: "Expedited Freight for Time-Sensitive Shipments",
    image: "/images/for-brokers.png",
    shortDescription: "Check pickup availability and delivery options for a shipment with a tight deadline.",
    description: "A delayed component or missed pickup can interrupt a production run. For an urgent load, dispatch checks when the freight will be ready, where a suitable truck can pick it up and whether the receiving window is feasible.",
    highlights: ["Deadline review", "Pickup coordination", "24/7 dispatch"],
    preparation: "Call dispatch with both ZIP codes, the earliest release time and the latest acceptable arrival, including time zones. Have the piece count, dimensions and weight ready. Provide an after-hours contact if the receiver must open a gate or arrange a special appointment.",
    question: "Is a requested delivery time guaranteed?",
    answer: "Wait for dispatch to confirm equipment and timing before booking. If a deadline is flexible, give a second delivery window so the team can compare options.",
  },
];

export type Stat = {
  label: string;
  value: string;
};

export const stats: Stat[] = [
  { value: "FTL", label: "Full Truckload" },
  { value: "LTL", label: "Less Than Truckload" },
  { value: "53 ft", label: "Dry Vans" },
  { value: "24/7", label: "Dispatch Availability" },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Request a Quote",
    description:
      "Share your shipment details — origin, destination, freight type, and timeline — through our quote form or by phone.",
  },
  {
    step: "02",
    title: "Custom Plan",
    description:
      "Our team builds a transportation plan matched to your freight, budget, and schedule, and confirms pricing with you.",
  },
  {
    step: "03",
    title: "Pickup & Transit",
    description:
      "Your shipment is picked up on schedule and moved with continuous tracking and proactive status updates.",
  },
  {
    step: "04",
    title: "On-Time Delivery",
    description:
      "Freight is delivered safely and on schedule, with confirmation and documentation provided for your records.",
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

export type ValueIcon =
  | "safety"
  | "reliability"
  | "commitment"
  | "transparency"
  | "technology"
  | "standards"
  | "positivity"
  | "accountability"
  | "improvement";

export type ValueItem = {
  icon: ValueIcon;
  title: string;
  description: string;
};

export const coreValues: ValueItem[] = [
  {
    icon: "safety",
    title: "Safety First",
    description:
      "Every shipment is handled with rigorous attention to safety standards, from equipment checks to driver conduct on the road.",
  },
  {
    icon: "reliability",
    title: "Reliability",
    description:
      "We build routes and schedules our customers can plan around, and we communicate early if anything changes.",
  },
  {
    icon: "commitment",
    title: "Customer Commitment",
    description:
      "Your freight is treated as a priority, not a transaction. We aim to be a transportation partner you can count on long-term.",
  },
  {
    icon: "transparency",
    title: "Transparency",
    description:
      "Clear pricing, honest timelines, and proactive updates — no surprises between quote and delivery.",
  },
  {
    icon: "technology",
    title: "Technology-Driven",
    description:
      "We invest in tools that give our team and customers better visibility, from live tracking to proactive status updates.",
  },
  {
    icon: "standards",
    title: "High Standards",
    description:
      "Every driver, vehicle, and process is held to a consistently high standard — not just when it's convenient.",
  },
  {
    icon: "positivity",
    title: "Positive Culture",
    description:
      "We build a workplace and partner experience defined by respect, positivity, and genuine care for the people we work with.",
  },
  {
    icon: "accountability",
    title: "Accountability",
    description:
      "When something doesn't go as planned, we own it, communicate quickly, and work to make it right.",
  },
  {
    icon: "improvement",
    title: "Continuous Improvement",
    description:
      "We regularly review our processes and listen to feedback to find better ways to serve our customers.",
  },
];

export type TeamDepartment =
  | "CEO"
  | "Dispatch"
  | "Safety & Compliance"
  | "Accounting";

// Display order for team departments on the Team page.
export const teamDepartments: TeamDepartment[] = [
  "CEO",
  "Safety & Compliance",
  "Accounting",
  "Dispatch",
];

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  department: TeamDepartment;
  image?: string;
  imagePosition?: string;
  phone: string;
  extension?: string;
  email: string;
};


export const teamMembers: TeamMember[] = [
  {
    id: "team-1",
    name: "Goran Videnov",
    role: "PRESIDENT & CEO",
    department: "CEO",
    image:
      "/images/goran-ceo-photo.png",
    phone: siteConfig.phone,
    extension: "100",
    email: "goran@yopoexpedite.com",
  },
  {
    id: "team-2",
    name: "Antonio Andonov",
    role: "Dispatch Lead",
    department: "Dispatch",
    image:
      "/images/antonio.jpg",
    phone: siteConfig.phone,
    extension: "233",
    email: "antonio@yopoexpedite.com",
  },
  {
    id: "team-6",
    name: "Martin Mitkovski",
    role: "Dispatch Lead",
    department: "Dispatch",
    image:
      "/images/matt.jpg",
    phone: siteConfig.phone,
    extension: "210",
    email: "matt@yopoexpedite.com",
  },
  {
    id: "team-19",
    name: "Sasha Stanoevski",
    role: "Dispatch Lead",
    department: "Dispatch",
    image:
      "/images/sasha.png",
    phone: siteConfig.phone,
    extension: "315",
    email: "sasha@yopoexpedite.com",
  },
  {
    id: "team-40",
    name: "Leo Arsov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "440",
    email: "leo@yopoexpedite.com",
  },
  {
    id: "team-31",
    name: "Marcus Todorcev",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "295",
    email: "marcus@yopoexpedite.com",
  },
  {
    id: "team-38",
    name: "Zayn Stojanov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "245",
    email: "zayn@yopoexpedite.com",
  },
  {
    id: "team-20",
    name: "Bojan Todorov",
    role: "Dispatcher",
    department: "Dispatch",
    image:
      "/images/bojanyopo.png",
    imagePosition: "object-[center_15%]",
    phone: siteConfig.phone,
    extension: "260",
    email: "bojan@yopoexpedite.com",
  },
  {
    id: "team-21",
    name: "Jordan Petrovski",
    role: "Dispatcher",
    department: "Dispatch",
    image:
      "/images/jordan.png",
    imagePosition: "object-[center_15%]",
    phone: siteConfig.phone,
    email: "jordan@yopoexpedite.com",
  },
  {
    id: "team-22",
    name: "L.J Stojanov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "244",
    email: "lj@yopoexpedite.com",
  },
  {
    id: "team-23",
    name: "Ian Stojanov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "246",
    email: "ian@yopoexpedite.com",
  },
  {
    id: "team-24",
    name: "Ben Stoimenov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "122",
    email: "ben@yopoexpedite.com",
  },
  {
    id: "team-25",
    name: "Max Ristov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "250",
    email: "max@yopoexpedite.com",
  },
  {
    id: "team-26",
    name: "Phill Stojanovski",
    role: "Dispatcher",
    department: "Dispatch",
    image:
      "/images/phill.png",
    phone: siteConfig.phone,
    extension: "375",
    email: "phill@yopoexpedite.com",
  },
  {
    id: "team-27",
    name: "Ryan Cole",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "335",
    email: "ryan@yopoexpedite.com",
  },
  {
    id: "team-28",
    name: "Dan Stanoevski",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "326",
    email: "dan@yopoexpedite.com",
  },
  {
    id: "team-29",
    name: "Igor Cvetanoski",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "320",
    email: "igor@yopoexpedite.com",
  },
  {
    id: "team-30",
    name: "Jay Andonov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "123",
    email: "jay@yopoexpedite.com",
  },
  {
    id: "team-32",
    name: "Dean Joshev",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "215",
    email: "dean@yopoexpedite.com",
  },
  {
    id: "team-33",
    name: "Claudio Cvetkov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "128",
    email: "claudio@yopoexpedite.com",
  },
  {
    id: "team-34",
    name: "Duke Jovanov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "270",
    email: "duke@yopoexpedite.com",
  },
  {
    id: "team-35",
    name: "Jack King",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "885",
    email: "jack@yopoexpedite.com",
  },
  {
    id: "team-37",
    name: "Kyle Atanasov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "515",
    email: "kyle@yopoexpedite.com",
  },
  {
    id: "team-39",
    name: "Vik Gorev",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "121",
    email: "vik@yopoexpedite.com",
  },
  {
    id: "team-41",
    name: "Miles Danov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "621",
    email: "miles@yopoexpedite.com",
  },
  {
    id: "team-44",
    name: "Bruno",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "478",
    email: "bruno@yopoexpedite.com",
  },
  {
    id: "team-46",
    name: "James Matev",
    role: "Dispatcher",
    department: "Dispatch",
    image:
      "/images/james.png",
    imagePosition: "object-[center_15%]",
    phone: siteConfig.phone,
    extension: "370",
    email: "james@yopoexpedite.com",
  },
  {
    id: "team-42",
    name: "Blake Donev",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "280 / 900",
    email: "blake@yopoexpedite.com",
  },
  {
    id: "team-47",
    name: "Bobby Miloshev",
    role: "Dispatcher",
    department: "Dispatch",
    image:
      "/images/bobby.png",
    imagePosition: "object-[center_15%]",
    phone: siteConfig.phone,
    extension: "225 / 900",
    email: "bobby@yopoexpedite.com",
  },
  {
    id: "team-478",
    name: "Rubin Jones",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "114",
    email: "rubin@yopoexpedite.com",
  },
  {
    id: "team-479",
    name: "Chris Mitkovski",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "129",
    email: "chris@yopoexpedite.com",
  },
  {
    id: "team-480",
    name: "Liam Pejkov",
    role: "Dispatcher",
    department: "Dispatch",
    phone: siteConfig.phone,
    extension: "131",
    email: "liam@yopoexpedite.com",
  },

  {
    id: "team-3",
    name: "Larry Rickus",
    role: "General Manager",
    department: "Safety & Compliance",
    image:
      "/images/larry.jpg",
    phone: siteConfig.phone,
    extension: "740",
    email: "Larry@yopoexpedite.com",
  },
  {
    id: "team-12",
    name: "Angel Markov",
    role: "Safety Manager",
    department: "Safety & Compliance",
    image:
      "/images/angel.jpg",
    phone: siteConfig.phone,
    extension: "430",
    email: "angel@yopoexpedite.com",
  },
  {
    id: "team-15",
    name: "Marina Ninic",
    role: "Operations Manager",
    department: "Safety & Compliance",
    image:
      "/images/ninic.png",
    imagePosition: "object-[center_15%]",
    phone: siteConfig.phone,
    extension: "222",
    email: "marina@yopoexpedite.com",
  },
  {
    id: "team-13",
    name: "Aleksandar Likarski",
    role: "Safety Coordinator",
    department: "Safety & Compliance",
    image:
      "/images/ace.png",
    imagePosition: "object-[center_45%]",
    phone: siteConfig.phone,
    extension: "560",
    email: "ace@yopoexpedite.com",
  },
  {
    id: "team-14",
    name: "Deni Trajkov",
    role: "Safety Coordinator",
    department: "Safety & Compliance",
    image:
      "/images/deni.png",
    imagePosition: "object-[center_15%]",
    phone: siteConfig.phone,
    extension: "120",
    email: "deni@yopoexpedite.com",
  },
  {
    id: "team-16",
    name: "Atanas Todorov",
    role: "Safety Coordinator",
    department: "Safety & Compliance",
    image:
      "/images/sas.png",
    phone: siteConfig.phone,
    extension: "790",
    email: "sas@yopoexpedite.com",
  },
  {
    id: "team-17",
    name: "Zlatko Sarafimov",
    role: "Safety Coordinator",
    department: "Safety & Compliance",
    image:
      "/images/zack.jpg",
    phone: siteConfig.phone,
    extension: "770",
    email: "zack@yopoexpedite.com",
  },
  {
    id: "team-18",
    name: "Natasha Toneva",
    role: "Accountant",
    department: "Accounting",
    phone: siteConfig.phone,
    extension: "700",
    email: "natasha.t@yopoexpedite.com",
  },
  {
    id: "team-181",
    name: "Pedja Todorovic",
    role: "Accountant",
    department: "Accounting",
    phone: siteConfig.phone,
    extension: "400",
    email: "todd@yopoexpedite.com",
  },
];

export const serviceOptions = [
  "Freight Transportation",
  "Full Truckload (FTL)",
  "Less Than Truckload (LTL)",
  "Long-Distance Transportation",
  "Regional Transportation",
  "Dedicated Transportation",
  "Dry Van Transportation",
  "Expedited Freight",
  "Logistics Solutions",
  "Other / Not Sure",
];
