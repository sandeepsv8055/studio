import type { GenerateRecipesOutput } from '@/ai/flows/generate-recipes';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import {
  Leaf,
  HeartPulse,
  ListOrdered,
  Clock,
  BarChart,
} from 'lucide-react';

interface RecipeCardProps {
  recipe: GenerateRecipesOutput['recipes'][0];
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{recipe.name}</CardTitle>
        {recipe.nutritionalInfo && (
          <CardDescription className="flex items-center gap-2 pt-1">
            <HeartPulse className="w-4 h-4 text-primary" />
            <span>{recipe.nutritionalInfo}</span>
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <div className="space-y-2">
          <h4 className="font-semibold flex items-center gap-2">
            <Leaf className="w-5 h-5 text-accent" />
            Ingredients
          </h4>
          <div className="flex flex-wrap gap-2">
            {recipe.ingredients.map((ingredient, i) => (
              <Badge key={i} variant="secondary">
                {ingredient}
              </Badge>
            ))}
          </div>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="instructions">
            <AccordionTrigger className="font-semibold text-base flex items-center gap-2">
              <div className="flex items-center gap-2">
                <ListOrdered className="w-5 h-5 text-accent" />
                Instructions
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div
                className="prose prose-sm dark:prose-invert whitespace-pre-line"
                style={{
                  color: 'hsl(var(--muted-foreground))',
                  lineHeight: '1.75',
                }}
              >
                {recipe.instructions}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
      <CardFooter className="flex-col sm:flex-row gap-4 items-start sm:items-center text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>{recipe.cookingTime}</span>
        </div>
        <div className="flex items-center gap-2">
          <BarChart className="w-4 h-4" />
          <span>{recipe.difficulty}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
