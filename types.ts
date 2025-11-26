// Enum for Radiology Modalities
export enum Modality {
  RX = 'RX', // Raio-X
  TC = 'TC', // Tomografia
  RM = 'RM', // Ressonância
  US = 'US', // Ultrassom
}

export interface TemplateFolder {
  id: string;
  name: string;
  createdAt: string;
}

export enum ContrastMode {
  SC = 'sc', // Sem Contraste
  CC = 'cc', // Com Contraste
  NONE = 'none', // Não Citar
}

// Option within a section (the clickable phrase)
export interface ReportOption {
  id: string;
  label: string; // What the user sees in the button
  text: string; // What gets added to the report
  default?: boolean; // If true, selected by default when template loads
  exclusiveGroupId?: string; // If present, only one option from this group can be selected
  display?: 'info'; // Optional display hint for the UI
}

// Section of a report (e.g., "Lungs", "Heart", "Liver")
export interface ReportSection {
  id: string;
  title: string;
  options: ReportOption[];
  multiSelect?: boolean;
  dependsOn?: { optionId: string };
  sticky?: boolean; // If true, the section header will stick to the top on scroll
}

// The full template (e.g., "Chest X-Ray PA/Lateral")
export interface ReportTemplate {
  id: string;
  name: string;
  modality: Modality;
  techniqueText: string; // Standard technique description
  sections: ReportSection[];
  folderId?: string; // Optional link to a folder
}

export interface GeneratedReportData {
  technique: string;
  findings: string;
  impression: string;
}

// Interface para o Histórico
export interface SavedReport {
  id: string;
  templateName: string;
  modality: Modality;
  content: string;
  createdAt: string; // ISO Date string
}