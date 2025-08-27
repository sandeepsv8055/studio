'use server';

import {
  generateRecipes,
  type GenerateRecipesInput,
  type GenerateRecipesOutput,
} from '@/ai/flows/generate-recipes';
import {
  recognizeIngredients,
  type RecognizeIngredientsInput,
  type RecognizeIngredientsOutput,
} from '@/ai/flows/recognize-ingredients';

interface GenerateActionResult {
  data: GenerateRecipesOutput | null;
  error: string | null;
}

export async function handleGenerateRecipes(
  input: GenerateRecipesInput
): Promise<GenerateActionResult> {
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

interface RecognizeActionResult {
  data: RecognizeIngredientsOutput | null;
  error: string | null;
}

export async function handleRecognizeIngredients(
  input: RecognizeIngredientsInput
): Promise<RecognizeActionResult> {
  try {
    const data = await recognizeIngredients(input);
    if (!data || !data.ingredients) {
      return {
        data: null,
        error: 'Could not recognize any ingredients from the image. Please try another one.',
      };
    }
    return { data, error: null };
  } catch (e) {
    console.error('Error recognizing ingredients:', e);
    return {
      data: null,
      error: 'An unexpected error occurred while recognizing ingredients. Please try again later.',
    };
  }
}
