'use client';

import { useState, useMemo } from 'react';
import type { GenerateRecipesOutput } from '@/ai/flows/generate-recipes';
import { RecipeForm } from '@/components/recipe-form';
import { RecipeList } from '@/components/recipe-list';
import { handleGenerateRecipes } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ChefHat, Sparkles } from 'lucide-react';
import { RecipeFilters } from '@/components/recipe-filters';
import type { Filters } from '@/components/recipe-filters';

export function RecipeGenerator() {
  const [recipes, setRecipes] = useState<GenerateRecipesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    cookingTime: 'all',
    difficulty: 'all',
    dietaryRestrictions: 'all',
  });
  const { toast } = useToast();

  const handleSubmit = async (data: {
    ingredients: string;
    dietaryPreferences?: string;
  }) => {
    setIsLoading(true);
    setRecipes(null);
    setFilters({
      cookingTime: 'all',
      difficulty: 'all',
      dietaryRestrictions: 'all',
    });
    const result = await handleGenerateRecipes(data);
    setIsLoading(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else {
      setRecipes(result.data);
    }
  };

  const filteredRecipes = useMemo(() => {
    if (!recipes) return [];

    return recipes.recipes.filter((recipe) => {
      // Cooking Time Filter
      if (filters.cookingTime !== 'all') {
        const time = parseInt(recipe.cookingTime);
        if (
          (filters.cookingTime === '<30' && time >= 30) ||
          (filters.cookingTime === '30-60' && (time < 30 || time > 60)) ||
          (filters.cookingTime === '>60' && time <= 60)
        ) {
          return false;
        }
      }

      // Difficulty Filter
      if (
        filters.difficulty !== 'all' &&
        recipe.difficulty !== filters.difficulty
      ) {
        return false;
      }

      // Dietary Restrictions Filter
      if (
        filters.dietaryRestrictions !== 'all' &&
        !recipe.dietaryRestrictions?.includes(filters.dietaryRestrictions)
      ) {
        return false;
      }

      return true;
    });
  }, [recipes, filters]);

  const allDietaryOptions = useMemo(() => {
    if (!recipes) return [];
    const allOptions = new Set<string>();
    recipes.recipes.forEach((recipe) => {
      recipe.dietaryRestrictions?.forEach((restriction) => {
        allOptions.add(restriction);
      });
    });
    return Array.from(allOptions);
  }, [recipes]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <header className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-2">
          <ChefHat className="w-10 h-10 text-primary" />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline">
            RecipeSnap
          </h1>
        </div>
        <p className="text-lg text-muted-foreground">
          Your ingredients, our inspiration. What will you cook today?
        </p>
      </header>

      <section className="mb-12">
        <RecipeForm onSubmit={handleSubmit} isLoading={isLoading} />
      </section>

      {recipes && !isLoading && (
        <section className="mb-8">
          <RecipeFilters
            filters={filters}
            onFilterChange={setFilters}
            dietaryOptions={allDietaryOptions}
          />
        </section>
      )}

      <section>
        {isLoading && (
          <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
            <Sparkles className="w-12 h-12 animate-pulse text-primary" />
            <p className="text-lg">Generating delicious recipes for you...</p>
          </div>
        )}

        {!isLoading && !recipes && (
          <div className="text-center py-10 px-6 rounded-lg bg-card border-2 border-dashed">
            <ChefHat className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-medium text-foreground">
              Ready to cook?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Enter your ingredients above to get started.
            </p>
          </div>
        )}

        {recipes && <RecipeList recipes={filteredRecipes} />}
      </section>
    </div>
  );
}
