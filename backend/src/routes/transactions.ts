import { Router, Response } from 'express';
import { AuthRequest, authenticate } from '../middleware/auth.js';
import { db } from '../services/database.js';
import { transactions, accounts } from '../models/schema.js';
import { eq, and, desc, gte, lte, like } from 'drizzle-orm';

const router = Router();

// Get transactions with filters
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  const { from, to, category, merchant, limit = 50 } = req.query;
  
  // Get user's account IDs
  const userAccounts = await db.query.accounts.findMany({
    where: eq(accounts.userId, req.userId!),
    columns: { id: true },
  });
  
  const accountIds = userAccounts.map(a => a.id);
  
  let query = db.select().from(transactions)
    .where(eq(transactions.accountId, accountIds[0] || '')); // Simplified
  
  const userTransactions = await db.query.transactions.findMany({
    where: eq(transactions.accountId, accountIds[0] || ''),
    orderBy: (transactions, { desc }) => [desc(transactions.date)],
    limit: Number(limit),
  });

  res.json({
    success: true,
    data: { transactions: userTransactions }
  });
});

// Categorize transaction (AI)
router.post('/:id/categorize', authenticate, async (req: AuthRequest, res: Response) => {
  const { category } = req.body;
  
  const [updated] = await db.update(transactions)
    .set({ category: category as any })
    .where(eq(transactions.id, req.params.id))
    .returning();

  res.json({
    success: true,
    data: { transaction: updated }
  });
});

export default router;
