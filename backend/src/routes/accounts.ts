import { Router, Response } from 'express';
import { AuthRequest, authenticate } from '../middleware/auth.js';
import { db } from '../services/database.js';
import { accounts } from '../models/schema.js';
import { eq, and } from 'drizzle-orm';

const router = Router();

// Get all accounts
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  const userAccounts = await db.query.accounts.findMany({
    where: eq(accounts.userId, req.userId!),
    orderBy: (accounts, { desc }) => [desc(accounts.lastSyncedAt)],
  });

  res.json({
    success: true,
    data: { accounts: userAccounts }
  });
});

// Link new account (Plaid)
router.post('/link', authenticate, async (req: AuthRequest, res: Response) => {
  const { publicToken, metadata } = req.body;
  
  // In production, exchange publicToken for accessToken via Plaid API
  // const plaidResponse = await plaidClient.itemPublicTokenExchange({ public_token: publicToken });
  // const accessToken = plaidResponse.data.access_token;
  
  const newAccount = await db.insert(accounts).values({
    userId: req.userId!,
    plaidItemId: 'demo-item-' + Date.now(),
    plaidAccessToken: 'demo-access-token',
    name: metadata?.name || 'New Account',
    type: metadata?.type || 'checking',
    mask: metadata?.mask || '0000',
    balance: '0',
  }).returning();

  res.status(201).json({
    success: true,
    data: { account: newAccount[0] }
  });
});

// Sync accounts
router.post('/sync', authenticate, async (req: AuthRequest, res: Response) => {
  // In production, use Plaid to sync all accounts
  const userAccounts = await db.query.accounts.findMany({
    where: eq(accounts.userId, req.userId!),
  });

  res.json({
    success: true,
    data: { accounts: userAccounts, synced: true }
  });
});

// Delete account
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  await db.delete(accounts).where(
    and(
      eq(accounts.id, req.params.id),
      eq(accounts.userId, req.userId!)
    )
  );

  res.json({
    success: true,
    data: { deleted: true }
  });
});

export default router;
