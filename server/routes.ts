import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { identifyPlant } from "./services/gemini";
import { insertPlantIdentificationSchema } from "@shared/schema";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload and identify plant
  app.post("/api/identify", upload.single('image'), async (req: Request & { file?: Express.Multer.File }, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      // Convert image to base64
      const imageBase64 = req.file.buffer.toString('base64');
      
      // Get language from request header or default to Indonesian
      const language = req.headers['accept-language']?.includes('en') ? 'en' : 'id';
      
      // Identify plant using Groq AI
      const identification = await identifyPlant(imageBase64, language);
      
      // Store identification result
      const stored = await storage.createPlantIdentification({
        imageUrl: `data:${req.file.mimetype};base64,${imageBase64}`,
        plantName: identification.plantName,
        scientificName: identification.scientificName,
        commonNames: identification.commonNames,
        confidence: identification.confidence,
        careInstructions: identification.careInstructions,
        description: identification.description,
        habitat: identification.habitat,
      });

      res.json(stored);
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
      
      res.status(statusCode).json({ 
        error: errorMessage,
        type: statusCode === 429 ? 'rate_limit' : statusCode === 401 ? 'auth_error' : 'server_error'
      });
    }
  });

  // Get recent identifications
  app.get("/api/recent", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 4;
      const recent = await storage.getRecentIdentifications(limit);
      res.json(recent);
    } catch (error) {
      console.error("Recent identifications error:", error);
      res.status(500).json({ error: "Failed to fetch recent identifications" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
