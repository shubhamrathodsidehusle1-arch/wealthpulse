import { 
  Account, 
  Transaction, 
  Goal, 
  Insight, 
  CashFlowPrediction,
  FinancialHealth,
  TransactionCategory 
} from '../types';

// Generate mock data for demonstration
export const generateMockData = () => {
  // Mock accounts
  const accounts: Account[] = [
    {
      id: '1',
      userId: 'user1',
      plaidItemId: 'item1',
      name: 'Chase Checking',
      type: 'checking',
      balance: 4250.00,
      lastSynced: new Date(),
      mask: '4521',
    },
    {
      id: '2',
      userId: 'user1',
      plaidItemId: 'item1',
      name: 'Chase Savings',
      type: 'savings',
      balance: 12500.00,
      lastSynced: new Date(),
      mask: '4522',
    },
    {
      id: '3',
      userId: 'user1',
      plaidItemId: 'item1',
      name: 'Chase Sapphire',
      type: 'credit',
      balance: -1250.00,
      lastSynced: new Date(),
      mask: '8899',
    },
  ];

  // Mock transactions
  const categories: TransactionCategory[] = ['food', 'transport', 'shopping', 'entertainment', 'bills', 'health', 'income'];
  const merchants = {
    food: ['Whole Foods', 'Chipotle', 'Starbucks', 'DoorDash', 'Trader Joe\'s'],
    transport: ['Uber', 'Lyft', 'Shell Gas', 'Metro Card'],
    shopping: ['Amazon', 'Target', 'Best Buy', 'Apple Store'],
    entertainment: ['Netflix', 'Spotify', 'AMC Theaters', 'Steam'],
    bills: ['Electric Company', 'Water Bill', 'Internet', 'Phone Plan'],
    health: ['CVS Pharmacy', 'Gym Membership', 'Doctor Visit'],
    income: ['Employer Direct Deposit', 'Freelance Payment', 'Dividend'],
  };

  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < 30; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Random transaction each day
    const category = categories[Math.floor(Math.random() * categories.length)];
    const isIncome = category === 'income';
    const merchantList = merchants[category];
    const merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
    const amount = isIncome 
      ? Math.round((Math.random() * 3000 + 2000) * 100) / 100
      : -Math.round((Math.random() * 150 + 5) * 100) / 100;

    transactions.push({
      id: `txn_${i}`,
      accountId: isIncome ? '2' : '1',
      amount,
      category,
      merchant,
      date,
      isExpense: !isIncome,
    });
  }

  // Mock goals
  const goals: Goal[] = [
    {
      id: 'goal1',
      userId: 'user1',
      name: 'Emergency Fund',
      targetAmount: 10000,
      currentAmount: 7500,
      deadline: new Date('2026-12-31'),
      icon: 'shield-account',
      color: '#4CAF50',
    },
    {
      id: 'goal2',
      userId: 'user1',
      name: 'Vacation to Japan',
      targetAmount: 5000,
      currentAmount: 2200,
      deadline: new Date('2026-09-01'),
      icon: 'airplane',
      color: '#2196F3',
    },
    {
      id: 'goal3',
      userId: 'user1',
      name: 'New MacBook Pro',
      targetAmount: 3000,
      currentAmount: 800,
      deadline: new Date('2026-11-01'),
      icon: 'laptop',
      color: '#9C27B0',
    },
  ];

  // Mock insights
  const insights: Insight[] = [
    {
      id: 'insight1',
      userId: 'user1',
      type: 'tip',
      title: 'Save $240/year on subscriptions',
      description: 'You have 3 streaming subscriptions. Consider consolidating to save money.',
      actionable: true,
      actionLabel: 'Review Subscriptions',
      createdAt: new Date(),
    },
    {
      id: 'insight2',
      userId: 'user1',
      type: 'warning',
      title: 'High dining expenses this month',
      description: 'You\'ve spent 40% more on restaurants than last month. Consider cooking at home more.',
      actionable: false,
      createdAt: new Date(),
    },
    {
      id: 'insight3',
      userId: 'user1',
      type: 'achievement',
      title: 'Goal milestone reached! 🎉',
      description: 'You\'ve saved 75% of your emergency fund target. Keep it up!',
      actionable: false,
      createdAt: new Date(),
    },
    {
      id: 'insight4',
      userId: 'user1',
      type: 'prediction',
      title: 'Cash flow forecast',
      description: 'Based on your spending patterns, you\'ll have $3,200 available on April 15th.',
      actionable: false,
      createdAt: new Date(),
    },
  ];

  // Mock cash flow predictions
  const cashFlowPredictions: CashFlowPrediction[] = [];
  let runningBalance = 4250;

  for (let i = 0; i < 30; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);
    
    const expectedIncome = i % 14 === 0 ? 3500 : 0; // Bi-weekly paycheck
    const expectedExpenses = Math.round((Math.random() * 150 + 50) * 100) / 100;
    
    runningBalance = runningBalance + expectedIncome - expectedExpenses;

    cashFlowPredictions.push({
      date,
      predictedBalance: runningBalance,
      expectedIncome,
      expectedExpenses,
    });
  }

  // Mock financial health
  const financialHealth: FinancialHealth = {
    score: 78,
    breakdown: {
      savings: 85,
      spending: 70,
      debts: 75,
      goals: 82,
    },
  };

  return {
    accounts,
    transactions,
    goals,
    insights,
    cashFlowPredictions,
    financialHealth,
  };
};
