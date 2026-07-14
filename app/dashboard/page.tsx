"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { prompts } from "../data/prompts";

export default function DashboardPage() {
  const [favorites, setFavorites] = useState(0);
  const [history, setHistory] = useState(0);

  useEffect(() => {
    const favs = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const his = JSON.parse(
      localStorage.getItem("promptHistory") || "[]"
    );

    setFavorites(favs.length);
    setHistory(his.length);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-black">

      <Navbar />

      <div className="max-w-6xl mx-auto py-14 px-6">

        <h1 className="text-5xl font-bold text-center text-blue-600 dark:text-blue-400">
          📊 Dashboard
        </h1>

        <p className="text-center mt-4 text-gray-600 dark:text-gray-300">
          Your BuildPrompt AI Overview
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 text-center">
            <div className="text-5xl">📝</div>
            <h2 className="text-4xl font-bold mt-4">
              {prompts.length}
            </h2>
            <p className="mt-2 text-gray-500">
              Total Prompts
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 text-center">
            <div className="text-5xl">❤️</div>
            <h2 className="text-4xl font-bold mt-4">
              {favorites}
            </h2>
            <p className="mt-2 text-gray-500">
              Favorites
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 text-center">
            <div className="text-5xl">📜</div>
            <h2 className="text-4xl font-bold mt-4">
              {history}
            </h2>
            <p className="mt-2 text-gray-500">
              Prompt History
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 text-center">
            <div className="text-5xl">🚀</div>
            <h2 className="text-4xl font-bold mt-4">
              Ready
            </h2>
            <p className="mt-2 text-gray-500">
              Status
            </p>
          </div>

        </div>

      </div>

      <Footer />

    </main>
  );
}