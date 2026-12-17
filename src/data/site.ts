// Everything the site says lives here. Change the garage's details, services,
// prices, hours, warranty terms and reviews in this one file.

export const site = {
  name: "Ackroyd Motors",
  short: "Ackroyd",
  tagline: "Independent garage in Kirkstall, Leeds",
  description:
    "Independent garage in Kirkstall, Leeds. Servicing, MOTs, brakes, diagnostics, air conditioning and tyres for most makes, with a written price before any work starts and a 12-month parts and labour guarantee.",
  phone: "0113 496 0287",
  phoneHref: "+441134960287",
  email: "bookings@ackroydmotors.example",
  address: {
    street: "Unit 3, Wyther Lane",
    city: "Leeds",
    postal: "LS5 3BT",
    country: "GB",
  },
  // Used for the open-now line. Times are the garage's local time.
  timeZone: "Europe/London",
  founded: 2004,
  bays: 6,
  laborRate: 78,
  diagnosticFee: 60,
};

export const nav = [
  { href: "/services", label: "Services and prices" },
  { href: "/warranty", label: "Guarantee" },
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

// Prices include VAT.
export const services: ServiceGroup[] = [
  {
    id: "brakes",
    name: "Brakes",
    note: "Pads, discs and fluid, measured and photographed before we quote.",
    items: [
      { code: "BR-01", name: "Brake check", detail: "Pad thickness, disc wear, pipes and fluid", from: 0, to: 0, time: "20 min" },
      { code: "BR-02", name: "Front pads and discs", detail: "Quality pads, coated discs, fitting kit", from: 220, to: 360, time: "1.5 hr" },
      { code: "BR-03", name: "Rear pads and discs", detail: "Includes handbrake adjustment", from: 210, to: 380, time: "1.5 hr" },
      { code: "BR-04", name: "Brake fluid change", detail: "DOT 4 to the maker's specification", from: 60, to: 80, time: "45 min" },
    ],
  },
  {
    id: "oil",
    name: "Servicing and MOT",
    note: "Serviced to the maker's schedule with the oil your handbook calls for, so your warranty stays intact.",
    items: [
      { code: "OF-01", name: "Interim service", detail: "Oil and filter, up to 5 litres, 30-point check", from: 149, to: 189, time: "1 hr" },
      { code: "OF-02", name: "Full service", detail: "Filters, plugs where due, 60-point check", from: 229, to: 329, time: "2.5 hr" },
      { code: "OF-03", name: "MOT test", detail: "Class 4, retests within 10 working days free", from: 54.85, to: 54.85, time: "45 min" },
      { code: "OF-04", name: "Coolant change", detail: "Pressure test and the correct coolant type", from: 90, to: 140, time: "1 hr" },
    ],
  },
  {
    id: "tires",
    name: "Tyres and alignment",
    note: "We order tyres at trade price plus a set margin and show you the invoice.",
    items: [
      { code: "TA-01", name: "Four-wheel alignment", detail: "Before and after printout included", from: 80, to: 110, time: "1 hr" },
      { code: "TA-02", name: "Fit and balance, four tyres", detail: "Tyres extra, new valves included", from: 60, to: 90, time: "1 hr" },
      { code: "TA-03", name: "Tyre rotation", detail: "Free with any service", from: 20, to: 20, time: "20 min" },
      { code: "TA-04", name: "Puncture repair", detail: "Plug and patch from the inside, where it's legal", from: 25, to: 25, time: "30 min" },
    ],
  },
  {
    id: "diagnostics",
    name: "Diagnostics",
    note: "The fee covers the first hour and comes off the repair if you go ahead.",
    items: [
      { code: "DX-01", name: "Engine warning light", detail: "Code read, live data and pinpoint tests", from: 60, to: 60, time: "1 hr" },
      { code: "DX-02", name: "Noise or vibration road test", detail: "With a technician, up to 30 minutes", from: 60, to: 60, time: "45 min" },
      { code: "DX-03", name: "Pre-purchase inspection", detail: "Written report with photos, same day", from: 129, to: 129, time: "1.5 hr" },
    ],
  },
  {
    id: "ac",
    name: "Air conditioning",
    note: "R134a and R1234yf systems, leak tested before any regas.",
    items: [
      { code: "AC-01", name: "Air con check", detail: "Vent temperature, pressures, leak test", from: 49, to: 49, time: "45 min" },
      { code: "AC-02", name: "Air con regas", detail: "Refrigerant priced by weight", from: 70, to: 160, time: "1 hr" },
      { code: "AC-03", name: "Compressor replacement", detail: "Includes dryer and system flush", from: 750, to: 1400, time: "4 hr" },
    ],
  },
  {
    id: "suspension",
    name: "Suspension and steering",
    note: "Worn parts shown to you on the ramp or in photos.",
    items: [
      { code: "SS-01", name: "Front shock absorbers, pair", detail: "Complete strut assemblies, alignment extra", from: 320, to: 560, time: "2.5 hr" },
      { code: "SS-02", name: "Wishbone", detail: "With ball joint and bushes, per side", from: 160, to: 320, time: "1.5 hr" },
      { code: "SS-03", name: "Track rod ends, pair", detail: "Inner or outer, alignment extra", from: 120, to: 220, time: "1.5 hr" },
    ],
  },
  {
    id: "electrical",
    name: "Electrical",
    note: "Batteries tested with a printout, not a guess.",
    items: [
      { code: "EL-01", name: "Battery test and replace", detail: "AGM or standard, 3-year guarantee", from: 120, to: 220, time: "30 min" },
      { code: "EL-02", name: "Alternator replacement", detail: "New or remanufactured, your choice", from: 320, to: 620, time: "2 hr" },
      { code: "EL-03", name: "Starter motor replacement", detail: "Includes charging system test", from: 280, to: 560, time: "2 hr" },
    ],
  },
];

// Picked out on the home page by code.
export const featured = ["BR-02", "OF-01", "DX-01", "AC-02", "TA-01", "EL-01"];

// The work order drawn in the home page hero. Sample figures, VAT included.
export const sampleTicket = {
  number: "JC 26-1187",
  date: "18 November 2026",
  vehicle: "2017 Honda CR-V 1.6 i-DTEC SE",
  vin: "YK17 •••",
  mileage: "86,412",
  concern: "Grinding from the front when braking, air con warm at idle",
  lines: [
    { code: "BR-02", name: "Front pads and discs", price: "£298" },
    { code: "BR-04", name: "Brake fluid change", price: "£72" },
    { code: "AC-01", name: "Air con check", price: "£49" },
  ],
  total: "£419",
  approvedBy: "Customer approved by phone, 9.42am",
  tech: "D. Okafor",
};

export const warranty = {
  headline: "12 months or 12,000 miles on parts and labour",
  summary:
    "Most repairs we do are guaranteed for a year or 12,000 miles, whichever comes first. If a part we fitted fails in that time, we replace it and redo the labour at no charge.",
  terms: [
    { title: "What's covered", body: "Parts we supply and the labour to fit them, on repairs listed on your invoice. Covered at our garage, or at a partner garage if you're more than 50 miles away." },
    { title: "Batteries", body: "Three years free replacement, from the date on your invoice." },
    { title: "Tyres", body: "Covered by the tyre maker's own guarantee. We handle the claim for you." },
    { title: "What isn't covered", body: "Parts you bring in yourself, wear items used up by normal driving, damage from accidents or neglect, and commercial vehicles. Your statutory rights under the Consumer Rights Act 2015 aren't affected." },
    { title: "How to claim", body: "Call us or drop in with your invoice number. We'll check the part first, and if it's ours we fix it before anything else on the schedule." },
  ],
  sampleNote: "Sample terms. Replace them with your garage's own guarantee wording.",
};

export const promises = [
  { title: "Written price first", body: "Nothing is fixed until you've approved the price, by phone, text or in person." },
  { title: "Old parts back", body: "Ask and we'll hand you every part we took off, in the box the new one came in." },
  { title: "Photos of the problem", body: "We text you photos of worn parts from the ramp, so you see what we see." },
];

// Sample reviews. Replace them with your own (with your customers' permission).
export const reviews = [
  { name: "Rachel D.", vehicle: "2015 Skoda Octavia Estate", service: "BR-02", date: "October 2026", text: "Quoted £240 to £300 for front brakes, came in at £268. They texted photos of the old discs, which were worse than I thought. Car was ready by 3." },
  { name: "Imran H.", vehicle: "2019 Ford Transit Custom", service: "DX-01", date: "October 2026", text: "The main dealer wanted to replace the whole EGR valve. Ackroyd found a split vacuum pipe in about an hour and charged me the £60 diagnostic plus a £12 part." },
  { name: "Priya S.", vehicle: "2012 Toyota Auris", service: "AC-02", date: "September 2026", text: "Leak test before the regas, which nobody had done before. Small leak at the valve, fixed it, and the air con's been cold all summer." },
  { name: "Glen W.", vehicle: "2008 Land Rover Defender", service: "SS-03", date: "September 2026", text: "Straight answer on what needed doing before the MOT and what could wait until spring. That's why I keep coming back." },
  { name: "Aisha M.", vehicle: "2020 Kia Picanto", service: "OF-01", date: "August 2026", text: "Waited with a coffee and was out in an hour. They told me the cabin filter was due and didn't push it when I said next time." },
  { name: "Tom B.", vehicle: "2016 Vauxhall Astra", service: "EL-02", date: "July 2026", text: "Gave me the choice of a new or remanufactured alternator with both prices written down. They dropped me at work and picked me up after." },
];
export const reviewsNote = "Sample reviews for this template. Replace them with your own.";

export const team = [
  { name: "Graham Ackroyd", role: "Owner, IMI Master Technician", note: "Opened the garage in 2004 after twelve years at a main dealer." },
  { name: "Deborah Okafor", role: "Lead technician, diagnostics", note: "Electrics and engine faults. The one other garages call." },
  { name: "Liam Ferris", role: "Technician, brakes and suspension", note: "Will show you the wear on the ramp if you ask." },
  { name: "Shona Pratt", role: "Service adviser", note: "Answers the phone, writes your price, calls before anything changes." },
];

export const amenities = [
  "Free lift within 3 miles, 8am to 4pm",
  "Waiting area with Wi-Fi and coffee",
  "Out-of-hours key drop by the office door",
  "Courtesy cars for jobs over a day, when available",
];

export const bookOptions = {
  times: ["7.30am", "8.30am", "10am", "12pm", "2pm"],
  waitOrLeave: ["I'll leave it with you", "I'll wait (under 90 minutes)"],
};
