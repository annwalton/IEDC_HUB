import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Gallery() {
  // --- SECTION 1: PHOTO GALLERY DATA ---
  const photos = [
    { id: 1, src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800", caption: "IEDC Summit 2024" },
    { id: 2, src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800", caption: "Hack The Future" },
    { id: 3, src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800", caption: "Team Meetup" },
    { id: 4, src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800", caption: "Workshop Session" },
    { id: 5, src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800", caption: "Idea Pitching" },
    { id: 6, src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800", caption: "Annual Tech Fest" },
  ];

  // --- SECTION 2: TEAM DATA (Real Names) ---
  const teamMembers = [
    { name: "Mr. Titus Thomas", role: "Nodal Officer", image: "https://placehold.co/400x400/8B0000/FFF?text=Nodal+officer" },
     { name: "Ms. Roshni K R", role: "Nodal Officer", image: "https://placehold.co/400x400/8B0000/FFF?text=Assistant+Nodal+officer" },
    { name: "Student Name", role: "Student Lead", image: "https://placehold.co/400x400?text=Student+Lead" },
    { name: "Student Name", role: "Woman Lead", image: "https://placehold.co/400x400?text=Women+Lead" },
    { name: "Student Name", role: "Quality & Ops Lead", image: "https://placehold.co/400x400?text=Quality+&+Ops+Lead" },
    { name: "Student Name", role: "Creative Lead", image: "https://placehold.co/400x400?text=Creative+Lead" },
    { name: "Student Name", role: "Tech Lead", image: "https://placehold.co/400x400?text=Tech+Lead" },
    { name: "Student Name", role: "Finance Lead", image: "https://placehold.co/400x400?text=Finance+Lead" },
    { name: "Student Name", role: "Marketing Lead", image: "https://placehold.co/400x400?text=Marketing+Lead" },
  ];

  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen">
      <Navbar />

      {/* --- HERO HEADER --- */}
      <section className="bg-[var(--primary)] text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Our Community</h1>
        <p className="text-lg text-gray-200">The Moments we share and the People who lead us.</p>
      </section>

      {/* --- PART 1: GALLERY GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-1 w-12 bg-[var(--accent)]"></div>
          <h2 className="text-3xl font-bold text-gray-900">Life at IEDC</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div 
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="relative group overflow-hidden rounded-xl shadow-lg h-64 cursor-pointer"
            >
              <img 
                src={photo.src} 
                alt={photo.caption} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white font-bold text-xl">{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- DIVIDER --- */}
      <div className="w-full h-20 bg-gradient-to-b from-gray-50 to-white"></div>

      {/* --- PART 2: TEAM GRID --- */}
      <section className="bg-white pb-24 pt-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-1 w-12 bg-[var(--accent)]"></div>
            <h2 className="text-3xl font-bold text-gray-900">Executive Committee</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-50 rounded-xl shadow-md overflow-hidden text-center group border border-gray-100 hover:border-[var(--primary)] transition duration-300"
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
                  <p className="text-sm font-bold text-[var(--primary)] uppercase tracking-wide">{member.role}</p>
                </div>
                {/* Decorative bottom bar */}
                <div className="h-1 w-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] scale-x-0 group-hover:scale-x-100 transition duration-300 origin-left"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Gallery;