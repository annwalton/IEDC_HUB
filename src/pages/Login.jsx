// pages/Login.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Login() {
  return (
    <div className="min-h-screen flex w-full">
      
      {/* LEFT SIDE: Visual Branding (Hidden on mobile) */}
      <div className="hidden md:flex w-1/2 bg-[var(--primary)] text-white flex-col justify-center items-center p-12 relative overflow-hidden">
        
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
           <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-white rounded-full blur-3xl"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-[var(--accent)] rounded-full blur-3xl"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <h1 className="text-5xl font-extrabold mb-6">Welcome Back!</h1>
          <p className="text-lg text-gray-200 mb-8 max-w-md mx-auto">
            "Innovation distinguishes between a leader and a follower."
          </p>
          <div className="w-24 h-1 bg-[var(--accent)] mx-auto rounded-full"></div>
        </motion.div>

        <div className="absolute bottom-8 text-sm text-gray-400">
          SCMS School of Engineering & Technology
        </div>
      </div>

      {/* RIGHT SIDE: Login Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-white p-8 md:p-12">
        
        <div className="w-full max-w-md">
          {/* Back to Home Link */}
          <Link to="/" className="text-sm text-gray-500 hover:text-[var(--primary)] mb-8 inline-block flex items-center gap-1 transition">
            ← Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Login to IEDC HUB</h2>
            <p className="text-gray-500 mb-8">Enter your credentials to access your dashboard.</p>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="student@scmsgroup.org"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2 text-[var(--primary)] focus:ring-[var(--primary)] rounded" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-[var(--primary)] font-semibold hover:underline">Forgot password?</a>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[var(--primary)] text-white py-3 rounded-lg font-bold shadow-md hover:bg-[var(--secondary)] transition duration-300"
              >
                Sign In
              </motion.button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <a href="#" className="text-[var(--primary)] font-bold hover:underline">
                Apply for Membership
              </a>
            </p>
          </motion.div>
        </div>
      </div>
      
    </div>
  );
}

export default Login;