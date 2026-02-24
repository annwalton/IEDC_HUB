// pages/Facilities.jsx
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Facilities() {
  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="bg-[var(--primary)] text-white py-20 text-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-6"
          >
            Facilities & Support Systems
          </motion.h1>
          <p className="text-lg md:text-xl text-gray-200">
            A world-class ecosystem designed to nurture innovation from idea to implementation.
          </p>
        </div>
      </section>

      {/* --- SECTION 1: PHYSICAL INFRASTRUCTURE --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-1 w-12 bg-[var(--accent)]"></div>
          <h2 className="text-3xl font-bold text-gray-900">2.1 Physical Infrastructure</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Hackathon Venues */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-[var(--primary)]"
          >
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className="text-3xl">🏛️</span> Hackathon & Workshop Venues
            </h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex gap-3">
                <span className="font-bold text-gray-900">Seminar Hall:</span> 
                Primary venue for large-scale events and hackathons.
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-gray-900">Conference Hall:</span> 
                Dedicated space for specialized workshops and executive discussions.
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-gray-900">Power Electronics Lab:</span> 
                Equipped for hands-on training and technical demonstrations.
              </li>
            </ul>
          </motion.div>

          {/* Supporting Infra */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-[var(--accent)]"
          >
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className="text-3xl">💻</span> Supporting Infrastructure
            </h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start gap-2">
                ✅ <span><strong>Computing Facilities:</strong> High-performance systems for software training and simulations.</span>
              </li>
              <li className="flex items-start gap-2">
                ✅ <span><strong>Audio-Visual Setup:</strong> Professional AV systems for live presentations and hybrid events.</span>
              </li>
              <li className="flex items-start gap-2">
                ✅ <span><strong>Collaboration Spaces:</strong> Open areas designed for team formation and brainstorming.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 2: MENTORING SYSTEM --- */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-1 w-12 bg-[var(--accent)]"></div>
            <h2 className="text-3xl font-bold text-gray-900">2.2 Mentoring & Expert Support</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-xl transition">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl mb-4">🎓</div>
              <h3 className="text-xl font-bold mb-2">Expert Faculty</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Dedicated faculty coordinators from every department, creating a cross-departmental support network. Includes expert judges for hackathon domains.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-xl transition">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-2xl mb-4">💼</div>
              <h3 className="text-xl font-bold mb-2">Industry Leaders</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Access to startup coaches, serial entrepreneurs, and alumni mentors from the tech sector. Specialized training in BIM, MEP, and Patent Law.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-xl transition">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-2xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-2">Startup Support</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Comprehensive guidance on the Business Model Canvas, Idea Validation Frameworks, and professional Pitching Coaching.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: FUNDING & INTEGRATION --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Funding */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-1 w-12 bg-[var(--accent)]"></div>
              <h2 className="text-3xl font-bold text-gray-900">2.3 Funding & Resources</h2>
            </div>
            <div className="bg-[var(--primary)] text-white p-8 rounded-xl shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Financial Support</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="bg-white/20 p-2 rounded text-[var(--accent)]">💰</span>
                    <span><strong>Institutional Funding:</strong> Sponsorship for training programs and prize pools (e.g., ₹7,000 for ResilientX).</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="bg-white/20 p-2 rounded text-[var(--accent)]">🏛️</span>
                    <span><strong>Kerala Startup Mission (KSUM):</strong> External mentorship and platform support.</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="bg-white/20 p-2 rounded text-[var(--accent)]">🤖</span>
                    <span><strong>Wadhwani Foundation:</strong> AI-powered learning platform support.</span>
                  </li>
                </ul>
              </div>
              {/* Decorative Circle */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
            </div>
          </div>

          {/* Integration */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-1 w-12 bg-[var(--accent)]"></div>
              <h2 className="text-3xl font-bold text-gray-900">2.4 Integration</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
                <div className="text-3xl">📊</div>
                <div>
                  <h4 className="font-bold text-lg">IQAC Coordination</h4>
                  <p className="text-gray-500 text-sm">Aligned with Internal Quality Assurance Cell for accreditation.</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
                <div className="text-3xl">🇮🇳</div>
                <div>
                  <h4 className="font-bold text-lg">IIC Alignment</h4>
                  <p className="text-gray-500 text-sm">Synchronized with the National Innovation Agenda via Institutions Innovation Council.</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
                <div className="text-3xl">🤝</div>
                <div>
                  <h4 className="font-bold text-lg">Departmental Associations</h4>
                  <p className="text-gray-500 text-sm">Active collaboration with all engineering department bodies.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Facilities;