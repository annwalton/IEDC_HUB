// pages/Events.jsx
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Events() {
  // REAL SSET EVENTS DATA
  const events = [
    // --- NEW 2026 EVENTS ADDED HERE ---
    {
      id: 102,
      title: "Campus-Level Idea Pitching",
      date: "Feb 20, 2026",
      category: "Pitching",
      image: "/events/idea-pitching.jpg", // Make sure you saved it as .jpg
      description: "Preparatory Event for IEDC Startup Summit 2026, organized by AI & Data Science Dept in association with IQAC & IIC.",
      status: "Completed"
    },
    // --- OLDER 2025 EVENTS BELOW ---
    {
      id: 1,
      title: "IEDC SIH 2025 Internal Hackathon",
      date: "2025",
      category: "Hackathon",
      image: "/events/sih.png", 
      description: "Internal hackathon to select teams for the Smart India Hackathon 2025. A test of innovation and coding skills.",
      status: "Completed"
    },
    {
      id: 2,
      title: "MEP REVIT Training",
      date: "3-Day Workshop",
      category: "Workshop",
      image: "/events/revit.png",
      description: "A comprehensive three-day workshop on MEP (Mechanical, Electrical, and Plumbing) design using REVIT software.",
      status: "Completed"
    },
    {
      id: 3,
      title: "IPR & Patent Filing",
      date: "2025",
      category: "Workshop",
      image: "/events/ipr.png",
      description: "An expert session on Intellectual Property Rights (IPR) and the step-by-step process of filing patents.",
      status: "Completed"
    },
    {
      id: 4,
      title: "IGNITE for Entrepreneurs",
      date: "2025",
      category: "Bootcamp",
      image: "/events/ignite.png",
      description: "A workshop designed to ignite the entrepreneurial spirit and guide students on starting their own ventures.",
      status: "Completed"
    },
    {
      id: 5,
      title: "SSET-UMPSA Collaboration",
      date: "2025",
      category: "International",
      image: "/events/umpsa.png",
      description: "Exploring collaboration initiatives and opportunities between SSET and UMPSA.",
      status: "Completed"
    },
    {
      id: 6,
      title: "Masters in Ireland",
      date: "2025",
      category: "Guidance",
      image: "/events/ireland.png",
      description: "A session on planning, processes, and possibilities for pursuing a Masters degree in Ireland.",
      status: "Completed"
    },
    {
      id: 7,
      title: "Innovation & Startup",
      date: "2025",
      category: "Workshop",
      image: "/events/startup-workshop.png",
      description: "A workshop focused on the fundamentals of innovation and how to build a successful startup.",
      status: "Completed"
    },
    {
      id: 8,
      title: "Sustainable Living",
      date: "2025",
      category: "Knowledge Sharing",
      image: "/events/sustainable.png",
      description: "A knowledge sharing program on simple habits to save energy and promote sustainable living.",
      status: "Completed"
    },
    {
      id: 9,
      title: "Challenges in Mech. Eng.",
      date: "2025",
      category: "Expert Talk",
      image: "/events/mech.png",
      description: "Navigating the current and future challenges in the field of Mechanical Engineering.",
      status: "Completed"
    }
  ];

  return (
    <div className="font-sans text-gray-800">
      <Navbar />

      <section className="bg-[var(--primary)] text-white py-20 px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold mb-4"
        >
          Events & Activities
        </motion.h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Participate in hackathons, workshops, and bootcamps at SCMS.
        </p>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <motion.div 
              key={event.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://placehold.co/600x400?text=Event+Image"; 
                  }}
                />
                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-[var(--primary)] uppercase tracking-wide">
                  {event.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium text-gray-500">📅 {event.date}</span>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    event.status === "Upcoming" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                  }`}>
                    {event.status}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-gray-900">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-6 flex-1">{event.description}</p>
                
                <button className={`w-full py-3 rounded-lg font-bold transition ${
                  event.status === "Upcoming" 
                  ? "bg-[var(--primary)] text-white hover:bg-[var(--secondary)]" 
                  : "bg-gray-100 text-gray-500 cursor-not-allowed"
                }`}>
                   {event.status === "Upcoming" ? "Register Now" : "Event Concluded"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Events;