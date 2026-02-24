import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Changed justify-between to justify-center for a clean centered menu */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-end md:justify-center items-center">
        
        {/* --- LOGO SECTION REMOVED HERE --- */}

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center font-medium text-gray-700">
          
          {/* Added 'Home' link since the Logo is gone */}
          <Link to="/" className="hover:text-[var(--primary)] transition">Home</Link>
          
          <a href="/#about" className="hover:text-[var(--primary)] transition">About</a>
          <Link to="/events" className="hover:text-[var(--primary)] transition">Events</Link>
          <Link to="/gallery" className="hover:text-[var(--primary)] transition">Gallery</Link>
          <Link to="/facilities" className="hover:text-[var(--primary)] transition">Facilities</Link>
          <Link to="/login">
            <button className="bg-[var(--primary)] text-white px-6 py-2 rounded-full font-semibold hover:bg-[var(--secondary)] transition shadow-lg">
              Login
            </button>
          </Link>
        </div>

        {/* Mobile Menu Toggle (Kept on the right) */}
        <button className="md:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="flex flex-col p-4 space-y-4 text-center">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-[var(--primary)]">Home</Link>
              <a href="/#about" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-[var(--primary)]">About</a>
              <a href="/#vision" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-[var(--primary)]">Vision</a>
              <a href="/#services" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-[var(--primary)]">Services</a>
              <Link to="/events" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-[var(--primary)]">Events</Link>
              <Link to="/login" onClick={() => setIsOpen(false)} className="text-[var(--primary)] font-bold">Login</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;