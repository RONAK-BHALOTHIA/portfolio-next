export default function Projects() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-4xl font-bold">My Projects</h1>

        <p className="mb-10 text-lg text-gray-300">
          Here are some of the projects I have built while learning and
          working with web development and AI.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {/* AI Study Planner */}
          <div className="rounded-xl border border-gray-700 p-6 shadow-lg">
            <h2 className="mb-3 text-2xl font-semibold">
              AI Study Planner
            </h2>

            <p className="mb-4 text-gray-300">
              An AI-powered study planning application that helps users
              create personalized study plans using Gemini AI.
            </p>

            <p className="mb-5 text-sm text-gray-400">
              <strong>Tech:</strong> Next.js, TypeScript, Tailwind CSS,
              Gemini API
            </p>

            <div className="flex gap-4">
              <a
                href="https://github.com/RONAK-BHALOTHIA/ai-study-planner"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                GitHub
              </a>

              <a
                href="https://ai-capstone-wc3h.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-gray-600 px-4 py-2 hover:bg-gray-800"
              >
                Live Demo
              </a>
            </div>
          </div>

          {/* AI Study Assistant */}
<div className="rounded-xl border border-gray-700 p-6 shadow-lg">
  <h2 className="mb-3 text-2xl font-semibold">
    AI Study Assistant
  </h2>

  <p className="mb-4 text-gray-300">
    An AI-powered study assistant built with Python that helps students
    study more effectively using AI-powered learning features.
  </p>

  <p className="mb-5 text-sm text-gray-400">
    <strong>Tech:</strong> Python, Streamlit, Gemini API
  </p>

  <div className="flex gap-4">
    <a
      href="https://github.com/RONAK-BHALOTHIA/ai-study-assistant"
      className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      GitHub
    </a>

    <a
      href="https://ai-study-assistant-qstq9phwryvc327lq7x6du.streamlit.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-lg border border-gray-600 px-4 py-2 hover:bg-gray-800"
    >
      Live Demo
    </a>
  </div>
</div>
        </div>
      </div>
    </main>
  );
}