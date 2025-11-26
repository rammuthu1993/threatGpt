export interface TicketDetails {
  priority: 'P1' | 'P2';
  assignee: string;
}

export interface PriorityItem {
  rank: number;
  title: string;
  device: string;
  location: string;
  vulnerability: string;
  reasoning: string;
  mitigation: string;
  ticket: TicketDetails;
}

export interface AnalysisResult {
  thinking: string[];
  priorities: PriorityItem[] | null;
  summary: string;
}

export interface Message {
    id: string;
    sender: 'user' | 'ai';
    text?: string;
    isError?: boolean;
    // For rendering complex components
    component?: 'MockDashboard' | 'ThinkingProcess' | 'PriorityList';
    thinkingSteps?: string[];
    priorityList?: PriorityItem[];
}