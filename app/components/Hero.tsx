"use client";

export default function Hero() {
  return (
    <section className="text-center py-20">

      <span className="inline-block px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-semibold">
        🚀 100+ Professional AI Prompts
      </span>

      <h1 className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight">
        <span className="text-blue-600 dark:text-blue-400">
          BuildPrompt AI
        </span>
      </h1>

      <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
        Discover professional AI prompts for Architecture, Civil Engineering,
        Interior Design, AutoCAD, Marketing, Web Development, Business, and
        much more.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition">
          🚀 Explore Prompts
        </button>

        <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition">
          ⭐ Browse Categories
        </button>
      </div>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl font-bold text-blue-600">100+</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            AI Prompts
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl font-bold text-blue-600">15+</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Categories
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl font-bold text-blue-600">1 Click</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Copy Prompt
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl font-bold text-blue-600">Free</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Forever
          </p>
        </div>

      </div>

    </section>
  );
}