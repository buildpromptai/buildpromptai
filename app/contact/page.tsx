export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-blue-700">
        Contact Us
      </h1>

      <div className="mt-8 bg-white p-6 rounded-xl shadow">
        <p className="text-lg">
          📧 Email: support@buildpromptai.com
        </p>

        <p className="mt-3 text-lg">
          📞 Phone: +91 98765 43210
        </p>

        <p className="mt-3 text-lg">
          📍 Location: Hosur, Tamil Nadu, India
        </p>
      </div>
    </main>
  );
}