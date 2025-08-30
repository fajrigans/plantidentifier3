import type { VercelRequest, VercelResponse } from '@vercel/node';
import multer from 'multer';
import type { Express } from 'express';
import { storage } from './_storage';
import { identifyPlant } from './_gemini';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  return new Promise((resolve, reject) => {
    upload.single('image')(req as any, res as any, async (err: any) => {
      if (err) {
        resolve(res.status(400).json({ error: err.message }));
        return;
      }

      try {
        const file = (req as any).file;
        if (!file) {
          resolve(res.status(400).json({ error: "No image file provided" }));
          return;
        }

        // Convert image to base64
        const imageBase64 = file.buffer.toString('base64');
        
        // Get language from request header or default to Indonesian
        const language = req.headers['accept-language']?.includes('en') ? 'en' : 'id';
        
        // Identify plant using AI
        const identification = await identifyPlant(imageBase64, language);
        
        // Store identification result
        const stored = await storage.createPlantIdentification({
          imageUrl: `data:${file.mimetype};base64,${imageBase64}`,
          plantName: identification.plantName,
          scientificName: identification.scientificName,
          commonNames: identification.commonNames,
          confidence: identification.confidence,
          careInstructions: identification.careInstructions,
          description: identification.description,
          habitat: identification.habitat,
        });

        resolve(res.json(stored));
      } catch (error: any) {
        console.error("Identification error:", error);
        
        // Determine appropriate status code and message
        let statusCode = 500;
        let errorMessage = "Failed to identify plant";
        
        if (error instanceof Error) {
          errorMessage = error.message;
          
          // Set appropriate status codes for different error types
          if (error.message.includes('quota') || error.message.includes('limit') || error.message.includes('exceeded')) {
            statusCode = 429; // Too Many Requests
          } else if (error.message.includes('API key') || error.message.includes('Invalid')) {
            statusCode = 401; // Unauthorized
          }
        }
        
        resolve(res.status(statusCode).json({ 
          error: errorMessage,
          type: statusCode === 429 ? 'rate_limit' : statusCode === 401 ? 'auth_error' : 'server_error'
        }));
      }
    });
  });
}