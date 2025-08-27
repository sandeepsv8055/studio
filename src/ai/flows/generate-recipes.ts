// src/ai/flows/generate-recipes.ts
'use server';
/**
 * @fileOverview A recipe generation AI agent.
 *
 * - generateRecipes - A function that handles the recipe generation process.
 * - GenerateRecipesInput - The input type for the generateRecipes function.
 * - GenerateRecipesOutput - The return type for the generateRecipes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipesInputSchema = z.object({
  ingredients: z.string().describe('A comma-separated list of ingredients the user has available.'),
  dietaryPreferences: z.string().optional().describe('The dietary preferences of the user, e.g., vegetarian, gluten-free.'),
});
export type GenerateRecipesInput = z.infer<typeof GenerateRecipesInputSchema>;

const RecipeSchema = z.object({
  name: z.string().describe('The name of the recipe.'),
  ingredients: z.array(z.string()).describe('A list of ingredients required for the recipe.'),
  instructions: z.string().describe('Step-by-step instructions for preparing the recipe.'),
  nutritionalInfo: z.string().optional().describe('Nutritional information for the recipe, e.g., calories, protein.'),
  cookingTime: z.string().describe('The estimated cooking time in minutes (e.g., "30 minutes").'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).describe('The difficulty level of the recipe.'),
  dietaryRestrictions: z.array(z.string()).optional().describe('A list of dietary restrictions this recipe adheres to, e.g., "gluten-free", "vegetarian".'),
});

const GenerateRecipesOutputSchema = z.object({
  recipes: z.array(RecipeSchema).describe('A list of recipe suggestions based on the provided ingredients.'),
});
export type GenerateRecipesOutput = z.infer<typeof GenerateRecipesOutputSchema>;

export async function generateRecipes(input: GenerateRecipesInput): Promise<GenerateRecipesOutput> {
  return generateRecipesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipesPrompt',
  input: {schema: GenerateRecipesInputSchema},
  output: {schema: GenerateRecipesOutputSchema},
  prompt: `You are a recipe generation expert. Given a list of ingredients and dietary preferences, you will generate a list of recipe suggestions.

Ingredients: {{{ingredients}}}
Dietary Preferences: {{{dietaryPreferences}}}

For each recipe, please provide:
1. A name.
2. The list of ingredients.
3. Step-by-step instructions.
4. Nutritional information.
5. Estimated cooking time in minutes (e.g., "30 minutes").
6. A difficulty level ('Easy', 'Medium', or 'Hard').
7. A list of any applicable dietary restrictions (e.g., "gluten-free", "vegetarian").

Output the recipes in JSON format.`, 
});

const generateRecipesFlow = ai.defineFlow(
  {
    name: 'generateRecipesFlow',
    inputSchema: GenerateRecipesInputSchema,
    outputSchema: GenerateRecipesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
