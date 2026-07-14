"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import toast from "react-hot-toast";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("promptHistory") || "[]"
    );

    setHistory(data);
  }, []);

  const copyPrompt = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.success("Prompt copied!");
  };

  const deletePrompt = (index: number) => {
    const updated = history.filter((_, i) => i !== index);

    setHistory(updated);

    localStorage.setItem(
      "promptHistory",
      JSON.stringify(updated)
    );

    toast.success("Deleted successfully");
  };

  const clearHistory = () => {
    localStorage.removeItem("promptHistory");
    setHistory([]);
    toast.success("History cleared");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-black transition-colors">

      <Navbar />

      <div className="max-w-5xl mx-auto py-12 px-6">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
            📜 Prompt History
          </h1>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
            >
              Clear History
            </button>
          )}

        </div>

        {history.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-10 text-center">
            <h2 className="text-2xl font-bold">
              No Prompt History
            </h2>

            <p className="mt-3 text-gray-500 dark:text-gray-400">
              Generate prompts to see them here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">

            {history.map((item, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6"
              >
                <pre className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                  {item}
                </pre>

                <div className="flex gap-4 mt-6">

                  <button
                    onClick={() => copyPrompt(item)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl"
                  >
                    📋 Copy
                  </button>

                  <button
                    onClick={() => deletePrompt(index)}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl"
                  >
                    🗑 Delete
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>

      <Footer />

    </main>
  );
}