import { Router, Response } from 'express';
import { AuthRequest, authenticate } from '../middleware/auth.js';
import { db } from '../services/database.js';
import { goals } from '../models/schema.js';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

const router = Router();

const goalSchema = z.object({
  name: z.string().min(1),
  targetAmount: z.number().positive(),
  currentAmount: z.number().min(0).default(0),
  deadline: z.string(),
  icon: z.string().optional(),
  color: z.string().optional(),
});

// Get goals
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  const userGoals = await db.query.goals.findMany({
    where: eq(goals.userId, req.userId!),
  });

  res.json({
    success: true,
    data: { goals: userGoals }
  });
});

// Create goal
router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  const data = goalSchema.parse(req.body);
  
  const [newGoal] = await db.insert(goals).values({
    ...data,
    userId: req.userId!,
    deadline: new Date(data.deadline),
  }).returning();

  res.status(201).json({
    success: true,
    data: { goal: newGoal }
  });
});

// Update goal
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  const [updated] = await db.update(goals)
    .set(req.body)
    .where(eq(goals.id, req.params.id))
    .returning();

  res.json({
    success: true,
    data: { goal: updated }
  });
});

// Delete goal
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  await db.delete(goals).where(eq(goals.id, req.params.id));

  res.json({
    success: true,
    data: { deleted: true }
  });
});

export default router;
