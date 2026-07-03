export type LeadStage = "New" | "Contacted" | "Site Visit" | "Negotiation" | "Closed Won" | "Closed Lost";
export type LeadSource = "Portal" | "Website" | "WhatsApp" | "Manual";

export type Lead = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  source: LeadSource;
  stage: LeadStage;
  score: number;
  lastMessage: string;
  followUpDue?: "today" | "overdue" | "later";
  budget?: string;
  requirement?: string;
  agent?: string;
  notes?: string;
};

export type PropertyStatus = "Available" | "Held" | "Reserved" | "Sold";

export type Property = {
  id: string;
  project: string;
  unit: string;
  price: string;
  bhk: string;
  area: string;
  status: PropertyStatus;
  coBroking?: boolean;
  gradient: string;
  description?: string;
  floor?: string;
  facing?: string;
  possession?: string;
};

export type ActivityLog = {
  id: string;
  leadId?: string;
  propertyId?: string;
  who: string;
  what: string;
  when: string;
  type: "call" | "message" | "system" | "note" | "visit";
};

let leads: Lead[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    phone: "+91 98450 12345",
    email: "rahul@example.com",
    source: "Portal",
    stage: "Site Visit",
    score: 82,
    lastMessage: "Replied: 'What's the price for 3BHK?'",
    followUpDue: "overdue",
    budget: "₹1.2 - 1.5 Cr",
    requirement: "3 BHK, Whitefield",
    agent: "Priya K.",
  },
  {
    id: "2",
    name: "Priya Menon",
    phone: "+91 99001 23456",
    source: "WhatsApp",
    stage: "Contacted",
    score: 71,
    lastMessage: "Sent brochure for Prestige Lakeside",
    followUpDue: "today",
  },
  {
    id: "3",
    name: "Anil Kapoor",
    phone: "+91 90080 44556",
    source: "Website",
    stage: "Negotiation",
    score: 91,
    lastMessage: "Received revised quote ₹1.42 Cr",
  },
  {
    id: "4",
    name: "Meera Iyer",
    phone: "+91 90000 12121",
    source: "Portal",
    stage: "New",
    score: 64,
    lastMessage: "Enquired via 99acres — 3BHK, ₹1.2-1.5 Cr",
    followUpDue: "today",
  },
  {
    id: "5",
    name: "Vikram Rao",
    phone: "+91 88888 33221",
    source: "Manual",
    stage: "Contacted",
    score: 55,
    lastMessage: "Waiting on loan approval — check Friday",
  },
  {
    id: "6",
    name: "Neha Gupta",
    phone: "+91 90909 12345",
    source: "WhatsApp",
    stage: "Closed Won",
    score: 100,
    lastMessage: "Token received. Registration on 12 July.",
  },
];

let properties: Property[] = [
  {
    id: "1",
    project: "Prestige Lakeside",
    unit: "Tower A · 1204",
    price: "₹1.42 Cr",
    bhk: "3 BHK",
    area: "1,680 sqft",
    status: "Available",
    coBroking: true,
    gradient: "from-[oklch(0.7_0.09_220)] to-[oklch(0.5_0.06_235)]",
    floor: "12",
    facing: "East",
    possession: "Ready to Move",
  },
  {
    id: "2",
    project: "Brigade Cornerstone",
    unit: "Tower B · 702",
    price: "₹98 L",
    bhk: "2 BHK",
    area: "1,120 sqft",
    status: "Reserved",
    gradient: "from-[oklch(0.72_0.09_75)] to-[oklch(0.55_0.1_45)]",
  },
  {
    id: "3",
    project: "Sobha Dream Acres",
    unit: "Tower D · 1401",
    price: "₹1.85 Cr",
    bhk: "3 BHK",
    area: "1,940 sqft",
    status: "Held",
    coBroking: true,
    gradient: "from-[oklch(0.7_0.1_150)] to-[oklch(0.4_0.08_180)]",
  },
  {
    id: "4",
    project: "Adarsh Palm Retreat",
    unit: "Villa · 42",
    price: "₹3.6 Cr",
    bhk: "4 BHK",
    area: "3,200 sqft",
    status: "Available",
    coBroking: true,
    gradient: "from-[oklch(0.75_0.09_100)] to-[oklch(0.5_0.09_60)]",
  },
  {
    id: "5",
    project: "Purva Skydale",
    unit: "Tower C · 908",
    price: "₹1.12 Cr",
    bhk: "2 BHK",
    area: "1,280 sqft",
    status: "Sold",
    gradient: "from-[oklch(0.6_0.02_260)] to-[oklch(0.35_0.02_260)]",
  },
  {
    id: "6",
    project: "Godrej Reflections",
    unit: "Tower A · 305",
    price: "₹1.28 Cr",
    bhk: "3 BHK",
    area: "1,540 sqft",
    status: "Available",
    gradient: "from-[oklch(0.72_0.09_260)] to-[oklch(0.45_0.09_290)]",
  },
];

let activities: ActivityLog[] = [
  { id: "1", who: "Priya (Agent)", what: "called Rahul Sharma", when: "10 min ago", type: "call" },
  { id: "2", who: "Meera Iyer", what: "replied on WhatsApp: 'Can we visit Saturday?'", when: "22 min ago", type: "message" },
  { id: "3", who: "System", what: "moved 3 leads to 'Cold' after 14 days idle", when: "1 hr ago", type: "system" },
  { id: "4", who: "You", what: "marked Prestige Lakeside · A-1204 as Reserved", when: "3 hrs ago", type: "system" },
  { id: "5", who: "Amit (Co-broker)", what: "sent an offer on Brigade Cornerstone · B-702", when: "Yesterday", type: "system" },
];

export const getLeads = () => leads;
export const getProperties = () => properties;
export const getActivities = () => activities;

export const setLeads = (newLeads: Lead[]) => { leads = newLeads; };
export const setProperties = (newProps: Property[]) => { properties = newProps; };
export const setActivities = (newActs: ActivityLog[]) => { activities = newActs; };

// Random gradient generator for new properties
export function getRandomGradient() {
  const hues = [220, 75, 150, 100, 260, 290, 35, 180, 15];
  const h = hues[Math.floor(Math.random() * hues.length)];
  return `from-[oklch(0.72_0.09_${h})] to-[oklch(0.45_0.09_${h + 30})]`;
}
