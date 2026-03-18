import axios, { AxiosInstance } from 'axios';
import { 
  Account, 
  Transaction, 
  Goal, 
  Insight, 
  CashFlowPrediction,
  ChatMessage,
  FinancialHealth,
  User 
} from '../types';

const API_BASE_URL = 'https://api.wealthpulse.app/v1';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add auth interceptor
    this.client.interceptors.request.use((config) => {
      const token = this.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  private getToken(): string | null {
    return null; // Will be implemented with AsyncStorage
  }

  // Auth
  async signup(email: string, password: string, name: string): Promise<{ user: User; token: string }> {
    const response = await this.client.post('/auth/signup', { email, password, name });
    return response.data;
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const response = await this.client.post('/auth/login', { email, password });
    return response.data;
  }

  // Account linking (Plaid)
  async linkAccount(publicToken: string): Promise<Account> {
    const response = await this.client.post('/link-account', { publicToken });
    return response.data;
  }

  async getAccounts(): Promise<Account[]> {
    const response = await this.client.get('/accounts');
    return response.data.accounts;
  }

  // Transactions
  async getTransactions(params?: {
    from?: string;
    to?: string;
    category?: string;
  }): Promise<Transaction[]> {
    const response = await this.client.get('/transactions', { params });
    return response.data.transactions;
  }

  async categorizeTransaction(transactionId: string, category: string): Promise<Transaction> {
    const response = await this.client.post(`/transactions/${transactionId}/categorize`, { category });
    return response.data.transaction;
  }

  // Goals
  async getGoals(): Promise<Goal[]> {
    const response = await this.client.get('/goals');
    return response.data.goals;
  }

  async createGoal(goal: Omit<Goal, 'id'>): Promise<Goal> {
    const response = await this.client.post('/goals', goal);
    return response.data.goal;
  }

  async updateGoal(id: string, updates: Partial<Goal>): Promise<Goal> {
    const response = await this.client.put(`/goals/${id}`, updates);
    return response.data.goal;
  }

  async deleteGoal(id: string): Promise<void> {
    await this.client.delete(`/goals/${id}`);
  }

  // Insights
  async getInsights(): Promise<Insight[]> {
    const response = await this.client.get('/insights');
    return response.data.insights;
  }

  // Cash flow prediction
  async getCashFlowPrediction(days: number = 30): Promise<CashFlowPrediction[]> {
    const response = await this.client.get('/cashflow-prediction', { params: { days } });
    return response.data.predictions;
  }

  // AI Chat
  async sendChatMessage(message: string, history: ChatMessage[]): Promise<ChatMessage> {
    const response = await this.client.post('/chat', { message, history });
    return response.data.message;
  }

  // Financial health
  async getFinancialHealth(): Promise<FinancialHealth> {
    const response = await this.client.get('/financial-health');
    return response.data.health;
  }

  // Sync accounts
  async syncAccounts(): Promise<Account[]> {
    const response = await this.client.post('/accounts/sync');
    return response.data.accounts;
  }
}

export const apiService = new ApiService();
