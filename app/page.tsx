export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-blue-500">
        Tejaswini C N
      </h1>

      <p className="text-2xl mt-4">
        Electronics & VLSI Engineering Student
      </p>

      <div className="flex gap-4 mt-8">

        <a
          href="https://github.com/CNTej"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-700 px-5 py-3 rounded-lg"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/tejaswini-cn-2225ab348"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 px-5 py-3 rounded-lg"
        >
          LinkedIn
        </a>

      </div>
    </main>
  );
}