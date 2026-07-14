"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

export default function PromptCard({
  id,
  title,
  category,
  prompt,
}: any) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    setFavorite(
      favorites.some((item: any) => item.id === id)
    );
  }, [id]);

  const copyPrompt = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    await navigator.clipboard.writeText(prompt);
    toast.success("📋 Prompt copied!");
  };

  const sharePrompt = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (navigator.share) {
      await navigator.share({
        title,
        text: prompt,
      });
    } else {
      await navigator.clipboard.writeText(prompt);
      toast.success("🔗 Prompt copied for sharing!");
    }
  };

  const toggleFavorite = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    let favorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const exists = favorites.some(
      (item: any) => item.id === id
    );

    if (!exists) {
      favorites.push({
        id,
        title,
        category,
        prompt,
      });

      setFavorite(true);
      toast.success("❤️ Added to Favorites");
    } else {
      favorites = favorites.filter(
        (item: any) => item.id !== id
      );

      setFavorite(false);
      toast.success("🤍 Removed from Favorites");
    }

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  };

  return (
    <Link href={`/prompts/${id}`}>
      <div className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6 cursor-pointer">

        <div className="flex justify-between items-center mb-4">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
            {category}
          </span>

          <button
            onClick={toggleFavorite}
            className="text-2xl"
          >
            {favorite ? "❤️" : "🤍"}
          </button>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition">
          {title}
        </h2>

        <p className="mt-4 text-gray-600 dark:text-gray-300 line-clamp-4">
          {prompt}
        </p>

        <div className="mt-6 flex gap-3">

          <button
            onClick={copyPrompt}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl"
          >
            📋 Copy
          </button>

          <button
            onClick={sharePrompt}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl"
          >
            🔗 Share
          </button>

        </div>

      </div>
    </Link>
  );
}