import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TechBackground from "../components/TechBackground";
import LogoBar from "../components/LogoBar"; // <--- Import the new LogoBar

function Home() {
  return (
    <div className="font-sans text-gray-800">
      
      {/* 1. NEW LOGO HEADER */}
      <LogoBar />

      {/* 2. NAVBAR (Sticky) */}
      <Navbar />

      {/* --- HERO SECTION --- */}
      {/* Note: 'overflow-hidden' is removed from the section so the box can pop out */}
      <section className="relative h-[85vh] flex flex-col justify-center items-center text-center px-4">
        
        {/* Background Wrapper */}
        <div className="absolute inset-0 overflow-hidden -z-10">
          <TechBackground />
          {/* Decorative Background Elements */}
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[var(--accent)] opacity-10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-white -mt-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              SCMS IEDC <span className="text-[var(--accent)]">HUB</span>
            </h1>
            <p className="text-lg md:text-2xl mb-10 text-gray-200 font-light">
              Igniting Dreams, Empowering Innovators Innovation and Entrepreneurship at       SCMS School of Engineering & Technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  className="bg-[var(--accent)] text-[var(--primary)] px-8 py-4 rounded-lg font-bold shadow-lg hover:bg-white transition"
                >
                  Join IEDC Hub
                </motion.button>
              </Link>
              
              <Link to="/submit-idea">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-[var(--primary)] transition"
                >
                  Submit New Idea 🚀
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- STATS BAR (FIXED: Moved Outside Hero) --- */}
      {/* We use negative margin (-mt-24) to pull it up over the hero image */}
      <div className="relative z-20 -mt-24 w-full px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-2xl border border-gray-200 p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-b-4 border-[var(--primary)]">
          {[
            { label: "Startups", value: "0" },
            { label: "Events", value: "0" },
            { label: "Mentors", value: "0" },
            { label: "Funding", value: "0" },
          ].map((stat, index) => (
            <div key={index}>
              <h4 className="text-4xl font-extrabold text-[var(--primary)]">{stat.value}</h4>
              <p className="text-gray-800 font-bold text-sm uppercase tracking-wide mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="pt-24 pb-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-[var(--primary)] font-bold uppercase tracking-widest mb-2">Who We Are</h3>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Fostering Innovation at SSET</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              The Innovation and Entrepreneurship Development Cell (IEDC) at SCMS School of Engineering & Technology 
              is dedicated to creating an ecosystem where students can transform their ideas into reality. 
              We act as a catalyst for student startups, providing the necessary mentorship, funding guidance, 
              and technical support.
            </p>
            <ul className="space-y-3">
              {['Incubation Support', 'Industry Mentorship', 'Idea Validation'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-700 font-medium">
                  <span className="w-2 h-2 bg-[var(--primary)] rounded-full"></span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="bg-gray-200 w-full h-80 rounded-2xl shadow-lg relative overflow-hidden flex items-center justify-center text-gray-400">
                [Place Campus/Event Image Here]
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[var(--accent)] w-32 h-32 rounded-xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* --- VISION & MISSION --- */}
      <section id="vision" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-[var(--primary)] hover:-translate-y-2 transition duration-300">
              <div className="w-14 h-14 bg-red-100 text-[var(--primary)] rounded-lg flex items-center justify-center mb-6 text-2xl">🚀</div>
              <h3 className="text-xl font-bold mb-3">Our Vision</h3>
              <p className="text-gray-600">
                To be a centre of excellence that nurtures innovation and entrepreneurship, 
                creating job providers rather than job seekers.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-[var(--accent)] hover:-translate-y-2 transition duration-300">
              <div className="w-14 h-14 bg-yellow-100 text-yellow-700 rounded-lg flex items-center justify-center mb-6 text-2xl">🎯</div>
              <h3 className="text-xl font-bold mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To create a vibrant startup ecosystem by providing students with access to 
                technology, mentorship, and funding opportunities.
              </p>
            </div>
            <div className="bg-[var(--primary)] p-8 rounded-xl shadow-lg text-white hover:-translate-y-2 transition duration-300">
              <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center mb-6 text-2xl">💡</div>
              <h3 className="text-xl font-bold mb-3">Core Values</h3>
              <p className="text-white/80">
                Innovation, Integrity, Collaboration, and Sustainability are at the heart 
                of every initiative we undertake at SSET.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--primary)]">Our Ecosystem</h2>
            <p className="text-gray-600 mt-2">How we support student innovators</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Idea Pitching", icon: "🎤", desc: "Regular pitchfests to validate student ideas." },
              { title: "Mentorship", icon: "🤝", desc: "Guidance from industry experts and alumni." },
              { title: "Hackathons", icon: "💻", desc: "24-hour coding marathons to solve real problems." },
              { title: "IPR Support", icon: "⚖️", desc: "Help with patents and intellectual property rights." },
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition cursor-pointer"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h4 className="text-lg font-bold mb-2 text-gray-800">{service.title}</h4>
                <p className="text-gray-500 text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;