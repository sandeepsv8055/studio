'use server';

import {
  generateRecipes,
  type GenerateRecipesInput,
  type GenerateRecipesOutput,
} from '@/ai/flows/generate-recipes';

interface ActionResult {
  data: GenerateRecipesOutput | null;
  error: string | null;
}

export async function handleGenerateRecipes(
  input: GenerateRecipesInput
): Promise<ActionResult> {
  try {
    const data = await generateRecipes(input);
    if (!data || !data.recipes || data.recipes.length === 0) {
      return {
        data: null,
        error: 'No recipes found for the given ingredients. Try adding more!',
      };
    }
    return { data, error: null };
  } catch (e) {
    console.error('Error generating recipes:', e);
    return {
      data: null,
      error: 'An unexpected error occurred while generating recipes. Please try again later.',
    };
  }
}
