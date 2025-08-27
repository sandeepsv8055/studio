import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export interface Filters {
  cookingTime: 'all' | '<30' | '30-60' | '>60';
  difficulty: 'all' | 'Easy' | 'Medium' | 'Hard';
  dietaryRestrictions: string;
}

interface RecipeFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  dietaryOptions: string[];
}

export function RecipeFilters({
  filters,
  onFilterChange,
  dietaryOptions,
}: RecipeFiltersProps) {
  const handleFilterChange = (filterName: keyof Filters, value: string) => {
    onFilterChange({ ...filters, [filterName]: value });
  };

  return (
    <div className="p-4 bg-card rounded-lg border shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cooking-time">Cooking Time</Label>
          <Select
            value={filters.cookingTime}
            onValueChange={(value) => handleFilterChange('cookingTime', value)}
          >
            <SelectTrigger id="cooking-time">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="<30">Under 30 mins</SelectItem>
              <SelectItem value="30-60">30-60 mins</SelectItem>
              <SelectItem value=">60">Over 60 mins</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="difficulty">Difficulty</Label>
          <Select
            value={filters.difficulty}
            onValueChange={(value) => handleFilterChange('difficulty', value)}
          >
            <SelectTrigger id="difficulty">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="Easy">Easy</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="dietary">Dietary Restrictions</Label>
          <Select
            value={filters.dietaryRestrictions}
            onValueChange={(value) =>
              handleFilterChange('dietaryRestrictions', value)
            }
          >
            <SelectTrigger id="dietary">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {dietaryOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
