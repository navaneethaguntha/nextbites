// In app/recipe/[id]/page.tsx
import { notFound } from "next/navigation";
import { recipes } from "@/app/data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    notFound();
  }

  return (
    <article>
    <h1>{recipe.emoji} {recipe.title}</h1>

    <p>{recipe.blurb}</p>

    <h2>Ingredients</h2>
    <ul>
      {recipe.ingredients.map((ingredient, index) => (
        <li key={index}>{ingredient}</li>
      ))}
    </ul>

    <h2>Instructions</h2>
    <ol>
      {recipe.steps.map((step, index) => (
        <li key={index}>{step}</li>
      ))}
    </ol>
  </article>
  );
}