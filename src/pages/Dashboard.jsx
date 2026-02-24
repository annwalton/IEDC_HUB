// pages/Dashboard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Dashboard() {
  // --- MOCK DATA (Simulating backend data) ---
  const studentName = "Adithya";
  const startupStatus = "Under Review"; // Options: 'Approved', 'Pending', 'Rejected'
  
  // Fake list of recent activities
  const notifications = [
    { id: 1, text: "Your idea 'AgriTech Drone' was viewed by a mentor.", time: "2 hrs ago" },
    { id: 2, text: "Workshop: 'Funding 101' is scheduled for tomorrow.", time: "1 day ago" },
    { id: 3, text: "Welcome to IEDC Hub!", time: "3 days ago" },
  ];
  // -------------------------------------------

  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* --- SIDEBAR --- */}
      <aside 
        className={`${isSidebarOpen ? "w-64" : "w-20"} bg-white border-r transition-all duration-300 flex flex-col sticky top-0 h-screen`}
      >
        <div className="h-16 flex items-center justify-center border-b">
          <h1 className={`font-bold text-[var(--primary)] text-xl ${!isSidebarOpen && "hidden"}`}>IEDC HUB</h1>
          {/* Logo icon for collapsed state */}
           <span className={`text-[var(--primary)] font-bold text-xl ${isSidebarOpen && "hidden"}`}>IH</span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-2">
           <SidebarItem icon="🏠" text="Overview" active isOpen={isSidebarOpen} />
           <SidebarItem icon="🚀" text="My Startup" isOpen={isSidebarOpen} />
           <SidebarItem icon="📅" text="Events" isOpen={isSidebarOpen} />
           <SidebarItem icon="💡" text="Mentorship" isOpen={isSidebarOpen} />
           <SidebarItem icon="💰" text="Funding" isOpen={isSidebarOpen} />
        </nav>

        <div className="p-4 border-t">
          <Link to="/">
             <button className="flex items-center gap-3 text-red-600 hover:bg-red-50 w-full p-2 rounded-lg transition">
               <span>🚪</span>
               <span className={`${!isSidebarOpen && "hidden"}`}>Logout</span>
             </button>
          </Link>
        </div>
        
        {/* Toggle Button (Optional, for mobile mainly) */}
        <button 
           onClick={() => setSidebarOpen(!isSidebarOpen)}
           className="absolute -right-3 top-20 bg-white border rounded-full p-1 shadow-md text-xs hover:bg-gray-100"
        >
          {isSidebarOpen ? "◀" : "▶"}
        </button>
      </aside>


      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 p-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Welcome back, {studentName}! 👋</h1>
            <p className="text-gray-500 text-sm">Here is what’s happening with your projects today.</p>
          </div>
          <div className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-white font-bold">
            {studentName[0]}
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
           <StatCard 
             title="Startup Status" 
             value={startupStatus} 
             color={startupStatus === "Under Review" ? "text-yellow-600 bg-yellow-100" : "text-green-600 bg-green-100"} 
             icon="📊" 
           />
           <StatCard title="Events Attended" value="12" color="text-blue-600 bg-blue-100" icon="🎟️" />
           <StatCard title="Innovation Points" value="850" color="text-purple-600 bg-purple-100" icon="⭐" />
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="font-bold text-gray-800 mb-4 text-lg">Recent Notifications</h3>
          <div className="space-y-4">
            {notifications.map((note) => (
              <div key={note.id} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition border-b last:border-0">
                <div className="w-2 h-2 mt-2 rounded-full bg-[var(--primary)]"></div>
                <div>
                  <p className="text-gray-800 font-medium">{note.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{note.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}

// Helper Components for Cleaner Code
function SidebarItem({ icon, text, active, isOpen }) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition 
      ${active ? "bg-[var(--primary)] text-white" : "text-gray-600 hover:bg-gray-100"}`}>
      <span className="text-xl">{icon}</span>
      <span className={`font-medium ${!isOpen && "hidden"}`}>{text}</span>
    </div>
  );
}

function StatCard({ title, value, color, icon }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-xl shadow-sm border flex items-center justify-between"
    >
      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <h3 className={`text-2xl font-bold mt-1 ${color.split(" ")[0]}`}>{value}</h3>
      </div>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${color.split(" ")[1]}`}>
        {icon}
      </div>
    </motion.div>
  );
}

export default Dashboard;