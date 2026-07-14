"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import toast from "react-hot-toast";

export default function GeneratorPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [generatedPrompt, setGeneratedPrompt] = useState("");

  const generatePrompt = () => {
    if (!title || !description) {
      toast.error("Please fill in all fields");
      return;
    }

    const prompt = `Create a professional ${title}.

Requirements:
${description}

The output should include:
• Detailed explanation
• Step-by-step process
• Best practices
• Professional formatting
• Actionable recommendations`;

    setGeneratedPrompt(prompt);

    // Save to History
    const history = JSON.parse(
      localStorage.getItem("promptHistory") || "[]"
    );

    history.unshift(prompt);

    localStorage.setItem(
      "promptHistory",
      JSON.stringify(history)
    );

    toast.success("Prompt generated successfully!");
  };

  const copyPrompt = async () => {
    if (!generatedPrompt) {
      toast.error("Generate a prompt first");
      return;
    }

    await navigator.clipboard.writeText(generatedPrompt);
    toast.success("Prompt copied!");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-black transition-colors">

      <Navbar />

      <div className="max-w-4xl mx-auto py-16 px-6">

        <h1 className="text-5xl font-bold text-center text-blue-600 dark:text-blue-400">
          🤖 AI Prompt Generator
        </h1>

        <p className="text-center mt-4 text-gray-600 dark:text-gray-300">
          Generate professional AI prompts in seconds.
        </p>

        <div className="mt-10 bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-8">

          <label className="font-semibold">
            Prompt Title
          </label>

          <input
            type="text"
            placeholder="Example: Modern Duplex House"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full mt-2 mb-6 p-4 rounded-xl border dark:bg-gray-800 dark:border-gray-700"
          />

          <label className="font-semibold">
            Description
          </label>

          <textarea
            rows={6}
            placeholder="Describe what you want..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full mt-2 p-4 rounded-xl border dark:bg-gray-800 dark:border-gray-700"
          />

          <button
            onClick={generatePrompt}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            ⚡ Generate Prompt
          </button>

        </div>

        {generatedPrompt && (
          <div className="mt-10 bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-8">

            <h2 className="text-2xl font-bold mb-4">
              Generated Prompt
            </h2>

            <pre className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
              {generatedPrompt}
            </pre>

            <button
              onClick={copyPrompt}
              className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
            >
              📋 Copy Prompt
            </button>

          </div>
        )}

      </div>

      <Footer />

    </main>
  );
}