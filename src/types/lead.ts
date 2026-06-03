export type Stage =
  | "Enquiry"
  | "Quoted"
  | "Survey Booked"
  | "Ordered"
  | "In Production"
  | "Installed";

export interface Lead {
  id: string;
  name: string;
  doorType: string;
  value: number;
  stage: Stage;
  lastContactDate: string;
  ralColour?: string;
  frameProfile?: string;
  handles?: string;
  installation?: boolean;
  location?: string;
  notes?: string;
}

export interface ParsedEnquiry {
  doorType: string;
  glassPref: string;
  size: string;
  budget: string;
  timeline: string;
  urgencyScore: "Low" | "Medium" | "High";
  summary: string;
}
