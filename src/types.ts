export type ActiveTab = 'dashboard' | 'trips' | 'explore' | 'chat' | 'profile';

export interface Activity {
  time: string;
  title: string;
  desc: string;
  cost: string;
}

export interface ItineraryDay {
  dayNumber: number;
  theme: string;
  activities: Activity[];
}

export interface BudgetBreakdown {
  accommodation: string;
  food: string;
  activities: string;
  transport: string;
}

export interface Itinerary {
  title: string;
  summary: string;
  budgetBreakdown: BudgetBreakdown;
  insiderTips: string[];
  days: ItineraryDay[];
}

export interface Trip {
  id: string;
  destination: string;
  days: number;
  budget: string;
  style: string;
  dateCreated: string;
  itinerary?: Itinerary;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'globi';
  text: string;
  timestamp: string;
}

export type TravelPersona = string;
