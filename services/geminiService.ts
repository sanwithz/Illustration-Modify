
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { GeneratedImage } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash-image-preview';

/**
 * Generates image variations based on a base image and a set of text prompts.
 * @param base64Image The base64 encoded string of the source image.
 * @param mimeType The MIME type of the source image.
 * @param prompts An array of text prompts for variations.
 * @returns A promise that resolves to an array of GeneratedImage objects.
 */
export const generateImageVariations = async (base64Image: string, mimeType: string, prompts: string[]): Promise<GeneratedImage[]> => {
  const model = ai.models;

  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: mimeType,
    },
  };

  const generationPromises = prompts.map(async (prompt) => {
    try {
      const response: GenerateContentResponse = await model.generateContent({
        model: MODEL_NAME,
        contents: {
          parts: [
            imagePart,
            { text: prompt },
          ],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });

      let imageUrl = '';
      let text = 'No text response from model.';

      if (response.candidates && response.candidates[0] && response.candidates[0].content && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData && part.inlineData.data) {
            imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          } else if (part.text) {
            text = part.text;
          }
        }
      }

      if (!imageUrl) {
        throw new Error(`Model did not return an image for prompt: "${prompt}"`);
      }

      return {
        imageUrl,
        text,
        originalPrompt: prompt,
      };

    } catch (error) {
      console.error(`Error generating variation for prompt "${prompt}":`, error);
      // Re-throw a more user-friendly error
      throw new Error(`Failed to generate variation for prompt: "${prompt}". Please check the API key and network connection.`);
    }
  });

  return Promise.all(generationPromises);
};
