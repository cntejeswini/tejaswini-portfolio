export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-blue-950 text-white">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">

        <h1 className="text-6xl md:text-8xl font-bold text-blue-400">
          Tejaswini C N
        </h1>

        <p className="mt-4 text-2xl md:text-3xl text-gray-300">
          Aspiring VLSI Engineer | Embedded Systems Developer
        </p>

        <p className="max-w-3xl mt-8 text-lg text-gray-400">
          Electronics & VLSI Engineering student passionate about
          Verilog HDL, VHDL, FPGA Design, Embedded Systems,
          Raspberry Pi, Cadence Virtuoso and Xilinx Vivado.
        </p>

        <div className="mt-8 bg-blue-600 px-6 py-3 rounded-xl font-semibold">
          🏅 IEEE CAS Student Design Competition Selection
        </div>

      </section>

      {/* About */}
      <section className="max-w-5xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-blue-400 mb-8">
          About Me
        </h2>

        <div className="bg-slate-900 p-8 rounded-2xl shadow-lg">
          <p className="text-gray-300 leading-8">
            I am Tejaswini C N, an Electronics & VLSI Engineering student
            at Presidency University. I actively participate in project
            exhibitions, IEEE competitions, hackathons, ideathons and
            technical symposiums.

            My interests include VLSI Design, FPGA Development,
            Embedded Systems, Raspberry Pi and innovative engineering
            solutions that solve real-world problems.
          </p>
        </div>

      </section>

      {/* Skills */}
      <section className="max-w-5xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-blue-400 mb-8">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-900 p-6 rounded-xl">
            Verilog HDL
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            VHDL
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Cadence Virtuoso
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Xilinx Vivado
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Raspberry Pi
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Embedded Systems
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Arduino
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Digital Electronics
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Communication Systems
          </div>

        </div>

      </section>

      {/* Projects */}
      <section className="max-w-5xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-blue-400 mb-8">
          Projects
        </h2>

        <div className="space-y-6">

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-blue-300">
              🚗 Smart Driver Safety System
            </h3>
            <p className="text-gray-400 mt-2">
              Accident detection, driver drowsiness monitoring,
              emergency notification and call management system.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-blue-300">
              🚑 Ambulance Priority Traffic Management System
            </h3>
            <p className="text-gray-400 mt-2">
              Smart traffic control solution designed to prioritize
              ambulances and emergency vehicles.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-blue-300">
              🏥 Smart Hospital Queue Prediction & Token Time Estimator
            </h3>
            <p className="text-gray-400 mt-2">
              Predicts waiting times and improves patient experience
              in hospitals.
            </p>
          </div>

        </div>

      </section>

      {/* Achievements */}
      <section className="max-w-5xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-blue-400 mb-8">
          Achievements
        </h2>

        <div className="space-y-6">

          <div className="bg-slate-900 p-6 rounded-xl">
            🏅 IEEE CAS Student Design Competition Selection
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            🏆 4th Place – Technovate 2K25 Mini Project Expo
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            🚗 Smart Driver Safety System Project Exhibition Participant
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            💡 Ideathon Participant
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            🌾 Chip to Crop Agritech Hackathon Participant
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            ⚙️ Engineers' Day Technical Presentation
          </div>

        </div>

      </section>

      {/* Contact */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">

        <h2 className="text-4xl font-bold text-blue-400 mb-8">
          Contact
        </h2>

        <div className="space-y-4 text-lg">

          <p>📧 cntejeswini2004@gmail.com</p>

          <p>
            💼 LinkedIn:
            <br />
            https://www.linkedin.com/in/tejaswini-cn-2225ab348
          </p>

          <p>
            💻 GitHub:
            <br />
            https://github.com/CNTej
          </p>

        </div>

      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-slate-800 text-gray-500">
        © 2026 Tejaswini C N | VLSI Portfolio
      </footer>

    </main>
  );
}