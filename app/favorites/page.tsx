"use client";

import { useEffect, useState } from "react";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites") || "[]");

    // Remove duplicate IDs
    const uniqueFavorites = data.filter(
      (item: any, index: number, self: any[]) =>
        index === self.findIndex((t) => t.id === item.id)
    );

    setFavorites(uniqueFavorites);
    localStorage.setItem("favorites", JSON.stringify(uniqueFavorites));
  }, []);

  const removeFavorite = (id: number) => {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">❤️ Favorites</h1>

      {favorites.length === 0 ? (
        <p>No favorite prompts yet.</p>
      ) : (
        <div className="grid gap-6">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h2 className="text-xl font-bold">{item.title}</h2>

              <p className="text-gray-600 mt-2">
                {item.category}
              </p>

              <button
                onClick={() => removeFavorite(item.id)}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Remove Favorite
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}