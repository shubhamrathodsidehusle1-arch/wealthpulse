import { create } from 'zustand';
import { 
  User, 
  Account, 
  Transaction, 
  Goal, 
  Insight, 
  CashFlowPrediction,
  ChatMessage,
  FinancialHealth 
} from '../types';

interface AppState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  
  // Theme
  isDarkMode: boolean;
  
  // Accounts
  accounts: Account[];
  isLoadingAccounts: boolean;
  
  // Transactions
  transactions: Transaction[];
  isLoadingTransactions: boolean;
  
  // Goals
  goals: Goal[];
  
  // Insights
  insights: Insight[];
  
  // Cash flow
  cashFlowPredictions: CashFlowPrediction[];
  
  // Chat
  chatMessages: ChatMessage[];
  
  // Financial health
  financialHealth: FinancialHealth | null;
  
  // Actions
  setUser: (user: User | null) => void;
  toggleDarkMode: () => void;
  setAccounts: (accounts: Account[]) => void;
  addAccount: (account: Account) => void;
  setTransactions: (transactions: Transaction[]) => void;
  addTransaction: (transaction: Transaction) => void;
  setGoals: (goals: Goal[]) => void;
  addGoal: (goal: Goal) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  setInsights: (insights: Insight[]) => void;
  setCashFlowPredictions: (predictions: CashFlowPrediction[]) => void;
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;
  setFinancialHealth: (health: FinancialHealth) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isDarkMode: true,
  accounts: [],
  isLoadingAccounts: false,
  transactions: [],
  isLoadingTransactions: false,
  goals: [],
  insights: [],
  cashFlowPredictions: [],
  chatMessages: [],
  financialHealth: null,
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  
  setAccounts: (accounts) => set({ accounts }),
  
  addAccount: (account) => set((state) => ({ 
    accounts: [...state.accounts, account] 
  })),
  
  setTransactions: (transactions) => set({ transactions }),
  
  addTransaction: (transaction) => set((state) => ({ 
    transactions: [transaction, ...state.transactions] 
  })),
  
  setGoals: (goals) => set({ goals }),
  
  addGoal: (goal) => set((state) => ({ 
    goals: [...state.goals, goal] 
  })),
  
  updateGoal: (id, updates) => set((state) => ({
    goals: state.goals.map((goal) => 
      goal.id === id ? { ...goal, ...updates } : goal
    )
  })),
  
  deleteGoal: (id) => set((state) => ({
    goals: state.goals.filter((goal) => goal.id !== id)
  })),
  
  setInsights: (insights) => set({ insights }),
  
  setCashFlowPredictions: (predictions) => set({ cashFlowPredictions: predictions }),
  
  addChatMessage: (message) => set((state) => ({
    chatMessages: [...state.chatMessages, message]
  })),
  
  clearChat: () => set({ chatMessages: [] }),
  
  setFinancialHealth: (health) => set({ financialHealth: health }),
  
  logout: () => set({
    user: null,
    isAuthenticated: false,
    accounts: [],
    transactions: [],
    goals: [],
    insights: [],
    chatMessages: [],
    financialHealth: null,
  }),
}));
