"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import PromptCard from "./components/PromptCard";
import Footer from "./components/Footer";
import { prompts } from "./data/prompts";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showTop, setShowTop] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(prompts.map((item) => item.category))).sort(),
  ];

  const filteredPrompts = prompts.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.prompt.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "All" || item.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-black transition-colors duration-300 p-10">
      <Navbar />

      <Hero />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="flex gap-3 justify-center mt-6 flex-wrap">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => {
              setCategory(item);
              setVisibleCount(9);
            }}
            className={`px-5 py-2 rounded-full transition ${
              category === item
                ? "bg-blue-700 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrompts
          .slice(0, visibleCount)
          .map((item) => (
            <PromptCard
              key={item.id}
              id={item.id}
              title={item.title}
              category={item.category}
              prompt={item.prompt}
            />
          ))}
      </div>

      {visibleCount < filteredPrompts.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setVisibleCount((prev) => prev + 9)}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition"
          >
            Load More
          </button>
        </div>
      )}

      <Footer />

      {showTop && (
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white w-12 h-12 rounded-full shadow-lg text-xl"
        >
          ↑
        </button>
      )}
    </main>
  );
}