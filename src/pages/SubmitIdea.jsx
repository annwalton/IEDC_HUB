import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function SubmitIdea() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    teamName: "",
    teamLead: "",
    contactNumber: "",
    email: "",
    ideaTitle: "",
    domain: "Software",
    problemStatement: "",
    proposedSolution: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate Backend API
    setTimeout(() => {
      alert("Idea Submitted Successfully! 🚀");
      navigate("/dashboard");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* --- HERO / LANDING SECTION (Similar to iedc-ideabox.vercel.app) --- */}
      <section className="bg-white pt-20 pb-16 px-6 text-center border-b border-gray-100">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="bg-red-50 text-[var(--primary)] px-4 py-1 rounded-full text-sm font-bold tracking-wide uppercase mb-4 inline-block">
            SCMS Idea Box
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
            Where Ideas meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Execution.</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Don't let your ideas stay in your head. The IEDC Idea Box is your gateway to mentorship, funding, and prototyping support at SSET.
          </p>
          
          {/* Scroll Down Indicator */}
          <div className="animate-bounce text-[var(--primary)]">
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </div>
        </motion.div>
      </section>

      {/* --- FORM SECTION (Similar to /submit) --- */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
        >
          {/* Form Header */}
          <div className="bg-[var(--primary)] p-8 text-white text-center">
            <h2 className="text-2xl font-bold">Submission Form</h2>
            <p className="text-white/80 text-sm mt-2">Fill in the details to register your innovation.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-8">
            
            {/* Section 1: Team Info */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-l-4 border-[var(--primary)] pl-3">Team Details</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <InputField label="Team Name" name="teamName" placeholder="e.g. CodeRed" onChange={handleChange} />
                <InputField label="Team Lead Name" name="teamLead" placeholder="Full Name" onChange={handleChange} />
                <InputField label="Contact Number" name="contactNumber" placeholder="+91 99999 99999" onChange={handleChange} />
                <InputField label="Email Address" name="email" type="email" placeholder="college@scms.ac.in" onChange={handleChange} />
              </div>
            </div>

            {/* Section 2: Idea Info */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-l-4 border-[var(--primary)] pl-3">Idea Details</h3>
              <div className="space-y-6">
                <InputField label="Project Title" name="ideaTitle" placeholder="e.g. AI Based Traffic Control" onChange={handleChange} />
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Domain</label>
                  <select 
                    name="domain" 
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:bg-white transition outline-none"
                  >
                    <option>Software / App Development</option>
                    <option>IoT / Hardware</option>
                    <option>Robotics</option>
                    <option>BlockChain</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Problem Statement</label>
                  <textarea 
                    name="problemStatement" 
                    rows="4" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:bg-white transition outline-none"
                    placeholder="What specific problem are you trying to solve?"
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Proposed Solution</label>
                  <textarea 
                    name="proposedSolution" 
                    rows="4" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:bg-white transition outline-none"
                    placeholder="Describe your solution technically..."
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4">
              <button 
                type="button" 
                onClick={() => navigate('/dashboard')}
                className="w-1/3 py-4 rounded-lg font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-2/3 py-4 rounded-lg font-bold text-white bg-[var(--primary)] hover:bg-[var(--secondary)] shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
              >
                {isSubmitting ? "Submitting..." : "Submit Idea 🚀"}
              </button>
            </div>

          </form>
        </motion.div>
      </section>

      {/* Simple Footer */}
      <div className="text-center pb-8 text-gray-400 text-sm">
        © 2026 SCMS IEDC Idea Box.
      </div>

    </div>
  );
}

// Reusable Input Component to keep code clean
function InputField({ label, name, type = "text", placeholder, onChange }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <input 
        type={type} 
        name={name}
        required
        placeholder={placeholder}
        onChange={onChange}
        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:bg-white transition outline-none"
      />
    </div>
  );
}

export default SubmitIdea;