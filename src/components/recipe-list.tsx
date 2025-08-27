import type { GenerateRecipesOutput } from '@/ai/flows/generate-recipes';
import { RecipeCard } from '@/components/recipe-card';

interface RecipeListProps {
  recipes: GenerateRecipesOutput['recipes'];
}

export function RecipeList({ recipes }: RecipeListProps) {
  if (!recipes || recipes.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10 px-6 rounded-lg bg-card border-2 border-dashed">
        <h3 className="text-lg font-medium text-foreground">No recipes match your filters.</h3>
        <p className="mt-2 text-sm">Try adjusting your filter criteria.</p>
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
