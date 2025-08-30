import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from './_storage';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const limit = parseInt(req.query.limit as string) || 4;
    const recent = await storage.getRecentIdentifications(limit);
    res.json(recent);
  } catch (error) {
    console.error("Recent identifications error:", error);
    res.status(500).json({ error: "Failed to fetch recent identifications" });
  }
}