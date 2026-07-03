import { getLeads, getProperties, getActivities, type Lead, type Property, type ActivityLog, setLeads, setProperties } from "./mock-data";

const DELAY = 300; // ms

function simulateDelay<T>(data: T, ms = DELAY): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

export const mockClient = {
  // Leads
  getLeads: async () => simulateDelay(getLeads()),
  
  updateLeadStage: async (id: string, stage: Lead["stage"]) => {
    const leads = getLeads();
    const updated = leads.map((l) => (l.id === id ? { ...l, stage } : l));
    setLeads(updated);
    return simulateDelay(updated.find((l) => l.id === id));
  },
  
  createLead: async (lead: Omit<Lead, "id" | "score" | "lastMessage">) => {
    const leads = getLeads();
    const newLead: Lead = {
      ...lead,
      id: Math.random().toString(36).slice(2, 9),
      score: Math.floor(Math.random() * 50) + 40,
      lastMessage: "New lead created",
    };
    setLeads([newLead, ...leads]);
    return simulateDelay(newLead);
  },

  // Properties
  getProperties: async () => simulateDelay(getProperties()),
  
  updatePropertyStatus: async (id: string, status: Property["status"]) => {
    const props = getProperties();
    const updated = props.map((p) => (p.id === id ? { ...p, status } : p));
    setProperties(updated);
    return simulateDelay(updated.find((p) => p.id === id));
  },

  createProperty: async (prop: Omit<Property, "id" | "gradient"> & { gradient: string }) => {
    const props = getProperties();
    const newProp: Property = {
      ...prop,
      id: Math.random().toString(36).slice(2, 9),
    };
    setProperties([newProp, ...props]);
    return simulateDelay(newProp);
  },

  deleteProperty: async (id: string) => {
    const props = getProperties();
    setProperties(props.filter((p) => p.id !== id));
    return simulateDelay({ success: true });
  },

  // Activities
  getActivities: async () => simulateDelay(getActivities()),
  
  // AI Copilot 
  generatePropertyDescription: async (bhk: string, location: string) => {
    return simulateDelay(
      `Premium ${bhk} residence located in the heart of ${location}. Featuring modern amenities, spacious interiors with abundant natural light, and premium fittings throughout. Perfect for families looking for a blend of luxury and convenience.`,
      1200 // Slower delay to feel like AI
    );
  }
};
