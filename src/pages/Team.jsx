// pages/Team.jsx
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Team() {
  // REAL DATA from SCMS Website
  const teamMembers = [
    { name: "Mr. Titus Thomas", role: "Nodal Officer", image: "https://placehold.co/400x400?text=Titus+Thomas" },
    { name: "Paul Tomy", role: "Student Lead", image: "https://placehold.co/400x400?text=Paul+Tomy" },
    { name: "Saumya Sunil", role: "Woman Lead", image: "https://placehold.co/400x400?text=Saumya+Sunil" },
    { name: "Gokul Unni", role: "Quality & Ops Lead", image: "https://placehold.co/400x400?text=Gokul+Unni" },
    // You can add more members here as you find them
    { name: "Executive Member", role: "Creative Lead", image: "https://placehold.co/400x400?text=Creative+Lead" },
    { name: "Executive Member", role: "Tech Lead", image: "https://placehold.co/400x400?text=Tech+Lead" },
    { name: "Executive Member", role: "Finance Lead", image: "https://placehold.co/400x400?text=Finance+Lead" },
    { name: "Executive Member", role: "Marketing Lead", image: "https://placehold.co/400x400?text=Marketing+Lead" },
  ];

  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen">
      <Navbar />

      <section className="bg-[var(--primary)] text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Meet Our Team</h1>
        <p className="text-lg text-gray-200">The driving force behind innovation at SSET.</p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden text-center group"
            >
              <div className="h-64 overflow-hidden bg-gray-200">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm font-medium text-[var(--primary)] uppercase tracking-wide">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Team;