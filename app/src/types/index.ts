// User types
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  currency: string;
  isDarkMode: boolean;
  notifications: boolean;
  budgetLimit: number;
}

// Account types (linked bank accounts)
export interface Account {
  id: string;
  userId: string;
  plaidItemId: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'investment';
  balance: number;
  lastSynced: Date;
  mask?: string; // Last 4 digits
}

// Transaction types
export interface Transaction {
  id: string;
  accountId: string;
  amount: number;
  category: TransactionCategory;
  merchant: string;
  date: Date;
  notes?: string;
  isExpense: boolean;
}

export type TransactionCategory = 
  | 'food'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'bills'
  | 'health'
  | 'income'
  | 'transfer'
  | 'other';

// Goal types
export interface Goal {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  icon: string;
  color: string;
}

// Insight types
export interface Insight {
  id: string;
  userId: string;
  type: 'warning' | 'tip' | 'achievement' | 'prediction';
  title: string;
  description: string;
  actionable: boolean;
  actionLabel?: string;
  createdAt: Date;
}

// Cash flow prediction
export interface CashFlowPrediction {
  date: Date;
  predictedBalance: number;
  expectedIncome: number;
  expectedExpenses: number;
}

// Chat message
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Financial health
export interface FinancialHealth {
  score: number; // 0-100
  breakdown: {
    savings: number;
    spending: number;
    debts: number;
    goals: number;
  };
}
