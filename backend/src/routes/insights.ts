import { Router, Response } from 'express';
import { AuthRequest, authenticate } from '../middleware/auth.js';
import { db } from '../services/database.js';
import { insights } from '../models/schema.js';
import { eq } from 'drizzle-orm';

const router = Router();

// Get insights
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  const userInsights = await db.query.insights.findMany({
    where: eq(insights.userId, req.userId!),
    orderBy: (insights, { desc }) => [desc(insights.createdAt)],
    limit: 20,
  });

  res.json({
    success: true,
    data: { insights: userInsights }
  });
});

// Mark insight as read
router.put('/:id/read', authenticate, async (req: AuthRequest, res: Response) => {
  const [updated] = await db.update(insights)
    .set({ isRead: true })
    .where(eq(insights.id, req.params.id))
    .returning();

  res.json({
    success: true,
    data: { insight: updated }
  });
});

export default router;
