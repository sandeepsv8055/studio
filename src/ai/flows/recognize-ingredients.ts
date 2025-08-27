'use server';
/**
 * @fileOverview An ingredient recognition AI agent.
 *
 * - recognizeIngredients - A function that handles the ingredient recognition process from an image.
 * - RecognizeIngredientsInput - The input type for the recognizeIngredients function.
 * - RecognizeIngredientsOutput - The return type for the recognizeIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecognizeIngredientsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of ingredients, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type RecognizeIngredientsInput = z.infer<typeof RecognizeIngredientsInputSchema>;

const RecognizeIngredientsOutputSchema = z.object({
  ingredients: z.string().describe('A comma-separated list of the recognized ingredients.'),
});
export type RecognizeIngredientsOutput = z.infer<typeof RecognizeIngredientsOutputSchema>;

export async function recognizeIngredients(input: RecognizeIngredientsInput): Promise<RecognizeIngredientsOutput> {
  return recognizeIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recognizeIngredientsPrompt',
  input: {schema: RecognizeIngredientsInputSchema},
  output: {schema: RecognizeIngredientsOutputSchema},
  prompt: `You are an expert at identifying food ingredients from images. Analyze the following image and list the ingredients you see.

Photo: {{media url=photoDataUri}}

Please provide a comma-separated list of the ingredients.`,
});

const recognizeIngredientsFlow = ai.defineFlow(
  {
    name: 'recognizeIngredientsFlow',
    inputSchema: RecognizeIngredientsInputSchema,
    outputSchema: RecognizeIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
