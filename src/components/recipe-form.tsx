'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, Upload, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState, useRef } from 'react';
import Image from 'next/image';
import { handleRecognizeIngredients } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  ingredients: z
    .string()
    .min(10, { message: 'Please list at least a few ingredients.' }),
  dietaryPreferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface RecipeFormProps {
  onSubmit: (data: FormValues) => void;
  isLoading: boolean;
}

export function RecipeForm({ onSubmit, isLoading }: RecipeFormProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isRecognizing, setIsRecognizing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: '',
      dietaryPreferences: 'none',
    },
  });

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const dataUri = reader.result as string;
        setImagePreview(dataUri);
        setIsRecognizing(true);
        form.setValue('ingredients', 'Recognizing ingredients from image...');

        const result = await handleRecognizeIngredients({ photoDataUri: dataUri });
        setIsRecognizing(false);

        if (result.error) {
          toast({
            variant: 'destructive',
            title: 'Image Recognition Failed',
            description: result.error,
          });
          form.setValue('ingredients', '');
        } else if (result.data) {
          form.setValue('ingredients', result.data.ingredients);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card className="shadow-lg border-none bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">
          Discover Your Next Meal
        </CardTitle>
        <CardDescription>
          Tell us what you have, or upload a photo of your ingredients.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 space-y-2">
                <FormField
                  control={form.control}
                  name="ingredients"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Available Ingredients</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., chicken breast, tomatoes, garlic, onion, olive oil"
                          className="resize-none"
                          rows={6}
                          {...field}
                          disabled={isRecognizing}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-full sm:w-56 flex flex-col items-center gap-2">
                <div className="w-full h-32 rounded-md border-2 border-dashed flex items-center justify-center bg-muted/50 overflow-hidden">
                  {isRecognizing ? (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Sparkles className="w-8 h-8 animate-pulse text-primary" />
                      <span className="text-xs">Scanning...</span>
                    </div>
                  ) : imagePreview ? (
                    <Image
                      src={imagePreview}
                      alt="Ingredients preview"
                      width={224}
                      height={128}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="text-center text-muted-foreground p-2">
                      <Upload className="w-8 h-8 mx-auto" />
                      <p className="text-xs mt-1">
                        Upload a photo of your ingredients
                      </p>
                    </div>
                  )}
                </div>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  ref={fileInputRef}
                  disabled={isLoading || isRecognizing}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading || isRecognizing}
                  className="w-full"
                >
                  <Upload className="mr-2" />
                  Upload Image
                </Button>
              </div>
            </div>

            <FormField
              control={form.control}
              name="dietaryPreferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dietary Preferences</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isLoading || isRecognizing}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a preference" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="vegetarian">Vegetarian</SelectItem>
                      <SelectItem value="vegan">Vegan</SelectItem>
                      <SelectItem value="gluten-free">Gluten-Free</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading || isRecognizing} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Recipes'
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
