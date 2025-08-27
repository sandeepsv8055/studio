import type { GenerateRecipesOutput } from '@/ai/flows/generate-recipes';
import { RecipeCard } from '@/components/recipe-card';

interface RecipeListProps {
  recipes: GenerateRecipesOutput['recipes'];
}

export function RecipeList({ recipes }: RecipeListProps) {
  if (!recipes || recipes.length === 0) {
    return (
      <div className="text-center text-muted-foreground">
        <p>No recipes could be generated with the provided ingredients.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe, index) => (
        <RecipeCard key={index} recipe={recipe} />
      ))}
    </div>
  );
}
