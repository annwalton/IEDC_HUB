// components/LogoBar.jsx
function LogoBar() {
  return (
    <div className="bg-white py-4 px-6 border-b border-gray-100 shadow-sm relative z-30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* --- LEFT: SCMS LOGO + TEXT --- */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
          <img 
            src="/scms-logo.png" 
            alt="SCMS Logo" 
            className="h-16 w-auto object-contain"
            onError={(e) => { e.target.style.display = 'none'; }} 
          />
          <div className="flex flex-col text-left">
            <span className="text-2xl font-serif text-gray-900 leading-none tracking-wide">SCMS</span>
            <span className="text-[10px] text-gray-600 font-medium tracking-wide uppercase">School of Engineering & Technology</span>
          </div>
        </div>

        {/* --- CENTER: IEDC CENTER LOGO + TEXT --- */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-center">
          <img 
            src="/iedc-logo.png" 
            alt="IEDC Innovation Logo" 
            className="h-12 w-auto object-contain"
          />
          <div className="flex flex-col text-left">
            <span className="text-sm font-bold text-gray-800 uppercase leading-tight">Innovation and</span>
            <span className="text-sm font-bold text-gray-800 uppercase leading-tight">Entrepreneurship</span>
            <span className="text-sm font-bold text-gray-800 uppercase leading-tight">Development Centre</span>
          </div>
        </div>

        {/* --- RIGHT: SSET IEDC LOGO --- */}
        <div className="flex items-center w-full md:w-auto justify-center md:justify-end">
          <div className="flex flex-col items-center">
             <span className="text-xs font-bold text-[#f59e0b] tracking-widest mb-[-5px] z-10"></span>
             <img 
              src="/sset-logo.png" 
              alt="SSET IEDC Logo" 
              className="h-14 w-auto object-contain"
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "https://placehold.co/100x50/red/white?text=SSET+IEDC";
              }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default LogoBar;