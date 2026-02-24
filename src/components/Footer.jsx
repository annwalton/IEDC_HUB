// components/Footer.jsx
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t-4 border-[var(--primary)]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center font-bold text-white">S</div>
            <h2 className="text-2xl font-bold">IEDC HUB</h2>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Innovation and Entrepreneurship Development Cell,<br/>
            SCMS School of Engineering & Technology,<br/>
            Vidya Nagar, Karukutty, Ernakulam, Kerala.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-[var(--accent)]">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/events" className="hover:text-white transition">Events</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition">Gallery</Link></li> {/* Added Gallery */}
          
            <li><Link to="/login" className="hover:text-white transition">Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-[var(--accent)]">Contact Us</h4>
          <p className="text-gray-400 text-sm flex items-center gap-2">
            <span>📧</span> sset@scmsgroup.org
          </p>
          <p className="text-gray-400 text-sm mt-2 flex items-center gap-2">
            
          </p>
          
          <div className="flex gap-4 mt-6">
            {/* INSTAGRAM ICON (Replaced Bird) */}
            <a 
              href="https://www.instagram.com/sset_iedc?igsh=MXUwemJqZ3N3dXBqMQ==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition cursor-pointer group"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#0077B5] transition cursor-pointer">
               <span className="text-xl">💼</span>
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-600 text-xs mt-12 border-t border-gray-800 pt-6">
        © 2026 IEDC HUB - SCMS SSET. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;