// Everything the site says lives here. Change the shop's details, services,
// prices, hours, warranty terms and reviews in this one file.

export const site = {
  name: "Kessler Auto Works",
  short: "Kessler",
  tagline: "Independent auto repair in Millbrook",
  description:
    "Independent auto repair in Millbrook, Ohio. Brakes, diagnostics, AC, tires and maintenance for most makes, with written estimates before any work starts and a 24-month parts and labor warranty.",
  phone: "(614) 555-0187",
  phoneHref: "+16145550187",
  email: "service@kesslerautoworks.example",
  address: {
    street: "1840 Foundry Road",
    city: "Millbrook",
    region: "OH",
    postal: "43219",
    country: "US",
  },
  // Used for the open-now line. Times are the shop's local time.
  timeZone: "America/New_York",
  founded: 2004,
  bays: 6,
  laborRate: 142,
  diagnosticFee: 95,
};

export const nav = [
  { href: "/services", label: "Services and prices" },
  { href: "/warranty", label: "Warranty" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About and hours" },
];

// day: 0 is Sunday. Leave open/close empty for closed days.
export const hours = [
  { day: 1, label: "Monday", open: "07:30", close: "18:00" },
  { day: 2, label: "Tuesday", open: "07:30", close: "18:00" },
  { day: 3, label: "Wednesday", open: "07:30", close: "18:00" },
  { day: 4, label: "Thursday", open: "07:30", close: "18:00" },
  { day: 5, label: "Friday", open: "07:30", close: "17:00" },
  { day: 6, label: "Saturday", open: "08:00", close: "13:00" },
  { day: 0, label: "Sunday", open: "", close: "" },
];

export type Service = {
  code: string;
  name: string;
  detail: string;
  from: number;
  to: number;
  time: string;
};

export type ServiceGroup = { id: string; name: string; note: string; items: Service[] };

export const services: ServiceGroup[] = [
  {
    id: "brakes",
    name: "Brakes",
    note: "Pads, rotors and fluid, measured and photographed before we quote.",
    items: [
      { code: "BR-01", name: "Brake inspection", detail: "Pad thickness, rotor wear, lines and fluid", from: 0, to: 0, time: "20 min" },
      { code: "BR-02", name: "Front pads and rotors", detail: "Ceramic pads, coated rotors, hardware kit", from: 340, to: 520, time: "1.5 hr" },
      { code: "BR-03", name: "Rear pads and rotors", detail: "Includes parking brake adjustment", from: 320, to: 560, time: "1.5 hr" },
      { code: "BR-04", name: "Brake fluid flush", detail: "DOT 3 or DOT 4 to manufacturer spec", from: 110, to: 140, time: "45 min" },
    ],
  },
  {
    id: "oil",
    name: "Oil and fluids",
    note: "The oil your owner's manual calls for, never a house blend.",
    items: [
      { code: "OF-01", name: "Synthetic oil change", detail: "Up to 6 quarts, filter, 20-point check", from: 79, to: 115, time: "30 min" },
      { code: "OF-02", name: "Coolant exchange", detail: "Pressure test and correct coolant type", from: 140, to: 190, time: "1 hr" },
      { code: "OF-03", name: "Transmission fluid service", detail: "Drain and fill, or exchange where specified", from: 180, to: 320, time: "1 hr" },
      { code: "OF-04", name: "Differential service", detail: "Front or rear, gear oil to spec", from: 95, to: 160, time: "45 min" },
    ],
  },
  {
    id: "tires",
    name: "Tires and alignment",
    note: "We source tires at cost plus a set margin and show you the invoice.",
    items: [
      { code: "TA-01", name: "Four-wheel alignment", detail: "Before and after printout included", from: 120, to: 160, time: "1 hr" },
      { code: "TA-02", name: "Mount and balance, four tires", detail: "Road-force balance, new valve stems", from: 96, to: 140, time: "1 hr" },
      { code: "TA-03", name: "Tire rotation", detail: "Free with any oil change", from: 30, to: 30, time: "20 min" },
      { code: "TA-04", name: "Flat repair", detail: "Plug and patch from the inside", from: 35, to: 35, time: "30 min" },
    ],
  },
  {
    id: "diagnostics",
    name: "Diagnostics",
    note: "The fee covers the first hour and comes off the repair if you go ahead.",
    items: [
      { code: "DX-01", name: "Check engine light", detail: "Code scan, live data and pinpoint tests", from: 95, to: 95, time: "1 hr" },
      { code: "DX-02", name: "Noise or vibration road test", detail: "With a technician, up to 30 minutes", from: 95, to: 95, time: "45 min" },
      { code: "DX-03", name: "Pre-purchase inspection", detail: "Written report with photos, same day", from: 149, to: 149, time: "1.5 hr" },
    ],
  },
  {
    id: "ac",
    name: "Air conditioning",
    note: "R-134a and R-1234yf systems, leak tested before any recharge.",
    items: [
      { code: "AC-01", name: "AC performance check", detail: "Vent temperature, pressures, leak test", from: 79, to: 79, time: "45 min" },
      { code: "AC-02", name: "Evacuate and recharge", detail: "Refrigerant priced by weight", from: 160, to: 420, time: "1 hr" },
      { code: "AC-03", name: "Compressor replacement", detail: "Includes dryer and system flush", from: 1100, to: 1900, time: "4 hr" },
    ],
  },
  {
    id: "suspension",
    name: "Suspension and steering",
    note: "Worn parts shown to you on the lift or in photos.",
    items: [
      { code: "SS-01", name: "Front struts, pair", detail: "Complete strut assemblies, alignment extra", from: 520, to: 880, time: "2.5 hr" },
      { code: "SS-02", name: "Control arm", detail: "With ball joint and bushings, per side", from: 240, to: 460, time: "1.5 hr" },
      { code: "SS-03", name: "Tie rod ends, pair", detail: "Inner or outer, alignment extra", from: 210, to: 380, time: "1.5 hr" },
    ],
  },
  {
    id: "electrical",
    name: "Electrical",
    note: "Batteries tested with a printout, not a guess.",
    items: [
      { code: "EL-01", name: "Battery test and replace", detail: "AGM or flooded, 3-year replacement", from: 180, to: 320, time: "30 min" },
      { code: "EL-02", name: "Alternator replacement", detail: "New or remanufactured, your choice", from: 420, to: 780, time: "2 hr" },
      { code: "EL-03", name: "Starter replacement", detail: "Includes charging system test", from: 380, to: 720, time: "2 hr" },
    ],
  },
];

// Picked out on the home page by code.
export const featured = ["BR-02", "OF-01", "DX-01", "AC-02", "TA-01", "EL-01"];

// The work order drawn in the home page hero. Sample figures.
export const sampleTicket = {
  number: "WO 24-1187",
  date: "Nov 18, 2026",
  vehicle: "2017 Honda CR-V EX",
  vin: "2HKRW2H5•••••4419",
  mileage: "86,412",
  concern: "Grinding from front when braking, AC warm at idle",
  lines: [
    { code: "BR-02", name: "Front pads and rotors", price: "$412" },
    { code: "BR-04", name: "Brake fluid flush", price: "$118" },
    { code: "AC-01", name: "AC performance check", price: "$79" },
  ],
  total: "$609",
  approvedBy: "Customer approved by phone, 9:42 am",
  tech: "D. Okafor",
};

export const warranty = {
  headline: "24 months or 24,000 miles on parts and labor",
  summary:
    "Most repairs we do are covered for two years or 24,000 miles, whichever comes first. If a part we installed fails in that time, we replace it and redo the labor at no charge.",
  terms: [
    { title: "What's covered", body: "Parts we supply and the labor to install them, on repairs listed on your invoice. Covered at our shop, or at a partner shop if you're more than 50 miles away." },
    { title: "Batteries", body: "Three years free replacement, from the date on your invoice." },
    { title: "Tires", body: "Covered by the tire maker's own warranty. We handle the claim for you." },
    { title: "What isn't covered", body: "Parts you bring in yourself, wear items used up by normal driving, damage from accidents or neglect, and commercial vehicles." },
    { title: "How to claim", body: "Call us or drop in with your invoice number. We'll check the part first, and if it's ours we fix it before anything else on the schedule." },
  ],
  sampleNote: "Sample terms. Replace them with your shop's own warranty wording.",
};

export const promises = [
  { title: "Written estimate first", body: "Nothing is fixed until you've approved the price, by phone, text or in person." },
  { title: "Old parts back", body: "Ask and we'll hand you every part we took off, in the box the new one came in." },
  { title: "Photos of the problem", body: "We text you photos of worn parts from the lift, so you see what we see." },
];

// Sample reviews. Replace them with your own (with your customers' permission).
export const reviews = [
  { name: "Dana R.", vehicle: "2015 Subaru Outback", service: "BR-02", date: "October 2026", text: "Quoted $380 to $460 for front brakes, came in at $412. They texted photos of the old rotors, which were worse than I thought. Car was ready by 3." },
  { name: "Marcus T.", vehicle: "2019 Ford F-150", service: "DX-01", date: "October 2026", text: "Another shop wanted to replace the whole EGR system. Kessler found a cracked vacuum line in about an hour and charged me the $95 diagnostic plus a $14 part." },
  { name: "Priya S.", vehicle: "2012 Toyota Camry", service: "AC-02", date: "September 2026", text: "Leak test before the recharge, which nobody had done before. Small leak at the Schrader valve, fixed it, AC has been cold all summer." },
  { name: "Glen W.", vehicle: "2008 Jeep Wrangler", service: "SS-03", date: "September 2026", text: "Straight answer on what needed doing now and what could wait until spring. That's why I keep coming back." },
  { name: "Aaliyah M.", vehicle: "2020 Kia Soul", service: "OF-01", date: "August 2026", text: "Waited in the lounge, was out in 35 minutes. They told me my cabin filter was due and didn't push it when I said next time." },
  { name: "Tom B.", vehicle: "2016 Chevrolet Equinox", service: "EL-02", date: "July 2026", text: "Gave me the choice of a new or reman alternator with both prices on the estimate. Shuttle dropped me at work and picked me up." },
];
export const reviewsNote = "Sample reviews for this template. Replace them with your own.";

export const team = [
  { name: "Walt Kessler", role: "Owner, ASE Master Technician", note: "Opened the shop in 2004 after twelve years at a dealer." },
  { name: "Deborah Okafor", role: "Lead technician, diagnostics", note: "Electrical and drivability. The one other shops call." },
  { name: "Luis Ferrante", role: "Technician, brakes and suspension", note: "Will show you the wear on the lift if you ask." },
  { name: "Jen Halloran", role: "Service writer", note: "Answers the phone, writes your estimate, calls before anything changes." },
];

export const amenities = [
  "Free shuttle within 5 miles, 8 am to 4 pm",
  "Waiting lounge with Wi-Fi and coffee",
  "After-hours key drop by the office door",
  "Loaner cars for jobs over a day, when available",
];

export const bookOptions = {
  times: ["7:30 am", "8:30 am", "10:00 am", "12:00 pm", "2:00 pm"],
  waitOrLeave: ["I'll leave it with you", "I'll wait (under 90 minutes)"],
};
