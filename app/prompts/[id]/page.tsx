import { prompts } from "../../data/prompts";
import Link from "next/link";

export default async function PromptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const prompt = prompts.find((p) => p.id === Number(id));

  if (!prompt) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Prompt Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-block mb-6 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
      >
        ← Back Home
      </Link>

      <div className="bg-white shadow-lg rounded-2xl p-8 border">
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
          {prompt.category}
        </span>

        <h1 className="text-4xl font-bold mt-4 mb-6">
          {prompt.title}
        </h1>

        <div className="bg-gray-100 p-6 rounded-xl">
          <p className="whitespace-pre-line text-lg">
            {prompt.prompt}
          </p>
        </div>
      </div>
    </div>
  );
}