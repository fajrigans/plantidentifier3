import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || ""
});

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

export async function identifyPlant(imageBase64: string, language: string = 'id'): Promise<PlantIdentificationResult> {
  try {
    const languageInstruction = language === 'id' 
      ? 'Respond in Indonesian (Bahasa Indonesia). Use Indonesian plant names when available.'
      : 'Respond in English. Use English plant names.';
    
    const systemPrompt = `You are a professional botanist and plant identification expert. 
Analyze the provided plant image and provide detailed information about the plant.
${languageInstruction}
Respond with JSON in this exact format:
{
  "plantName": "Common name of the plant",
  "scientificName": "Scientific name in italics format", 
  "commonNames": ["Alternative common names"],
  "confidence": "Confidence percentage (e.g., '94%')",
  "careInstructions": {
    "watering": "Detailed watering instructions",
    "light": "Light requirements",
    "temperature": "Temperature preferences",
    "tips": ["Specific care tips"]
  },
  "description": "Detailed description of the plant, its characteristics, and interesting facts",
  "habitat": "Natural habitat and origin information"
}

If you cannot identify the plant with reasonable confidence, set confidence to "Low" and provide general plant care advice.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user", 
          content: [
            {
              type: "text",
              text: "Identify this plant and provide comprehensive information about it."
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`
              }
            }
          ]
        }
      ],
      model: "llama-3.2-90b-vision-preview",
      temperature: 0.1,
      max_tokens: 2048,
      response_format: { type: "json_object" }
    });

    const rawJson = completion.choices[0]?.message?.content;
    if (!rawJson) {
      throw new Error("Empty response from Groq API");
    }

    const result: PlantIdentificationResult = JSON.parse(rawJson);
    return result;

  } catch (error: any) {
    console.error("Plant identification error:", error);
    
    // Handle specific Groq API errors
    if (error?.status === 429) {
      throw new Error('API quota exceeded. Please wait a moment and try again, or check your Groq API usage limits.');
    }
    
    if (error?.status === 401 || error?.status === 403) {
      throw new Error('Invalid API key. Please check your Groq API key configuration.');
    }
    
    if (error?.message?.includes('quota') || error?.message?.includes('QUOTA') || error?.message?.includes('RATE_LIMIT')) {
      throw new Error('API usage limit reached. Please wait a few minutes before trying again.');
    }
    
    if (error?.message?.includes('vision') || error?.message?.includes('image')) {
      throw new Error('Image analysis not supported. Please try with a different image or check the image format.');
    }
    
    // Generic error handling
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    throw new Error(`Unable to identify plant: ${errorMessage}`);
  }
}