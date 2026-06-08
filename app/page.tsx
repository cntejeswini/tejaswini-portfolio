export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO SECTION */}
      <section className="text-center py-24 px-6">
        <h1 className="text-6xl font-bold text-blue-500">
          Tejaswini C N
        </h1>

        <p className="text-2xl mt-4">
          Final Year Electronics & VLSI Engineering Student
        </p>

        <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg">
          Passionate about VLSI Design, FPGA Development, Embedded Systems,
          Raspberry Pi, Verilog, VHDL, Cadence Virtuoso and innovative
          engineering solutions.
        </p>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">

          <a
            href="https://github.com/cntejeswini"
            target="_blank"
            className="bg-gray-700 px-5 py-3 rounded-lg"
          >
            GitHub
          </a>

          <a
            href="YOUR_LINKEDIN_LINK"
            target="_blank"
            className="bg-blue-600 px-5 py-3 rounded-lg"
          >
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            download
            className="bg-green-600 px-5 py-3 rounded-lg"
          >
            Download Resume
          </a>

        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-blue-500 mb-8">
          About Me
        </h2>

        <div className="bg-slate-900 p-8 rounded-2xl">
          <p className="text-lg leading-9 text-gray-300">
            I am Tejaswini C N, a Final Year Electronics & VLSI Engineering
            student at Presidency University. I actively participate in IEEE
            competitions, hackathons, ideathons and technical symposiums.

            My interests include VLSI Design, FPGA Development,
            Embedded Systems, Raspberry Pi, IoT and innovative engineering
            solutions that solve real-world problems.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-blue-500 mb-8">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

          {[
            "Verilog",
            "VHDL",
            "Vivado",
            "Cadence Virtuoso",
            "Raspberry Pi",
            "Embedded Systems",
            "FPGA Design",
            "C Programming",
            "Digital Electronics",
          ].map((skill) => (
            <div
              key={skill}
              className="bg-slate-900 p-4 rounded-xl text-center"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-blue-500 mb-8">
          Achievements
        </h2>

        <div className="space-y-5">

          <div className="bg-slate-900 p-6 rounded-xl">
            🏅 Selected for IEEE CAS Student Design Competition
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            🏆 Institute of Engineers Idea Showcase -
            Best Runner Up & Best Problem Statement
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            🥈 Secured 2nd Prize in Anveshana Hackathon
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-blue-500 mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Smart Hospital Queue Prediction System
            </h3>
            <p className="text-gray-400 mt-3">
              Predicts waiting time and token availability for patients.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Medical Cost Comparison Platform
            </h3>
            <p className="text-gray-400 mt-3">
              Compares hospital operation costs and treatment expenses.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Car Accident Detection System
            </h3>
            <p className="text-gray-400 mt-3">
              Detects collisions and sends emergency alerts with location.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Ambulance Traffic Signal System
            </h3>
            <p className="text-gray-400 mt-3">
              Automatically changes traffic signals for approaching ambulances.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Drone Crop Health Monitoring
            </h3>
            <p className="text-gray-400 mt-3">
              Uses drone imaging to identify crop stress and pesticide needs.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Drone Battery Intelligence System
            </h3>
            <p className="text-gray-400 mt-3">
              Predicts battery health, degradation and flight time.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-blue-500 mb-8">
          Contact
        </h2>

        <div className="bg-slate-900 p-8 rounded-2xl space-y-4">
          <p>📧 Email: cntejaswini2004@gmail.com</p>
          <p>📍 Bengaluru, Karnataka, India</p>
          <p>💻 GitHub: github.com/cntejeswini</p>
        </div>
      </section>

    </main>
  );
}