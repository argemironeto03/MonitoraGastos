export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export interface BudgetAlert {
  category: string;
  limit: number;
  enabled: boolean;
}

export interface UserSettings {
  whatsappNumber: string;
  whatsappAlertsEnabled: boolean;
  agendaSyncEnabled: boolean;
  currency: string;
}
