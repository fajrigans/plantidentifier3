import { randomUUID } from "crypto";

export interface PlantIdentificationResult {
  plantName: string;
  scientificName: string;
  commonNames: string[];
  confidence: string;
  careInstructions: {
    watering: string;
    light: string;
    temperature: string;
    tips: string[];
  };
  description: string;
  habitat: string;
}

export interface PlantIdentification {
  id: string;
  imageUrl: string;
  plantName: string | null;
  scientificName: string | null;
  commonNames: string[] | null;
  confidence: string | null;
  careInstructions: {
    watering: string;
    light: string;
    temperature: string;
    tips: string[];
  } | null;
  description: string | null;
  habitat: string | null;
  identifiedAt: Date;
}

export interface InsertPlantIdentification {
  imageUrl: string;
  plantName?: string;
  scientificName?: string;
  commonNames?: string[];
  confidence?: string;
  careInstructions?: {
    watering: string;
    light: string;
    temperature: string;
    tips: string[];
  };
  description?: string;
  habitat?: string;
}

export interface IStorage {
  createPlantIdentification(identification: InsertPlantIdentification): Promise<PlantIdentification>;
  getPlantIdentification(id: string): Promise<PlantIdentification | undefined>;
  getRecentIdentifications(limit?: number): Promise<PlantIdentification[]>;
}

export class MemStorage implements IStorage {
  private identifications: Map<string, PlantIdentification>;

  constructor() {
    this.identifications = new Map();
  }

  async createPlantIdentification(insertIdentification: InsertPlantIdentification): Promise<PlantIdentification> {
    const id = randomUUID();
    const identification: PlantIdentification = {
      id,
      imageUrl: insertIdentification.imageUrl,
      plantName: insertIdentification.plantName || null,
      scientificName: insertIdentification.scientificName || null,
      commonNames: insertIdentification.commonNames ? Array.from(insertIdentification.commonNames as string[]) : null,
      confidence: insertIdentification.confidence || null,
      careInstructions: insertIdentification.careInstructions ? {
        watering: insertIdentification.careInstructions.watering as string,
        light: insertIdentification.careInstructions.light as string,
        temperature: insertIdentification.careInstructions.temperature as string,
        tips: insertIdentification.careInstructions.tips as string[]
      } : null,
      description: insertIdentification.description || null,
      habitat: insertIdentification.habitat || null,
      identifiedAt: new Date(),
    };
    this.identifications.set(id, identification);
    return identification;
  }

  async getPlantIdentification(id: string): Promise<PlantIdentification | undefined> {
    return this.identifications.get(id);
  }

  async getRecentIdentifications(limit: number = 10): Promise<PlantIdentification[]> {
    const identifications = Array.from(this.identifications.values())
      .sort((a, b) => new Date(b.identifiedAt!).getTime() - new Date(a.identifiedAt!).getTime())
      .slice(0, limit);
    return identifications;
  }
}

export const storage = new MemStorage();