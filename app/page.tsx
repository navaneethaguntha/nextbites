// import RecipeCard from "./components/RecipeCard";
"use client"

import {useState} from "react";
import RecipeCard from "./components/RecipeCard";
import { recipes } from "./data/recipes";
import Link from "next/link";


export default function Home() {
  const [query,setQuery]=useState("");
  const handleChange=(evnt: React.ChangeEvent<HTMLInputElement>)=>{
    setQuery(()=>evnt.target.value)
  }
  const visible=recipes.filter((el)=>{
    if(el.title.toLowerCase().includes(query.toLowerCase())) return true;
  })
 return (
   <main>
     <h1>Find your next bite.</h1>
     <p>8 recipes to browse,search,and cook.Pick one and get the full method.</p>
     <input type="text" className="border-white border" value={query} onChange={handleChange}/>
     <div className="grid">
       {visible.map((recipe) => (
        <Link href={`/recipe/${recipe.id}`} key={recipe.id}>
        <RecipeCard key={recipe.id} recipe={recipe} />
        </Link>
       ))}
     </div>
   </main>
 );
}
