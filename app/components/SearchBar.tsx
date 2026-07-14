"use client";

export default function SearchBar({ search, setSearch }: any) {
  return (
    <div className="mt-8 max-w-3xl mx-auto">
      <input
        type="text"
        placeholder="🔍 Search AI prompts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full
          p-4
          text-lg
          rounded-xl
          border
          border-gray-300
          dark:border-gray-700
          bg-white
          dark:bg-gray-800
          text-gray-900
          dark:text-white
          placeholder:text-gray-500
          dark:placeholder:text-gray-400
          shadow-sm
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          transition-colors
        "
      />
    </div>
  );
}