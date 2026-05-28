import React, { useState, useEffect } from 'react'

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="h-screen w-full bg-[#080808] text-white font-sans selection:bg-indigo-500 selection:text-white overflow-hidden relative flex flex-col">
      
      {/* --- Ambient Background --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-indigo-600/10 blur-[120px] rounded-full"></div>

      {/* --- Navbar --- */}
      <nav className="relative z-50 w-full py-8 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-6 h-6 border-2 border-white rounded-full group-hover:bg-white transition-all duration-500"></div>
          <span className="text-lg font-black tracking-tighter uppercase">Nexus</span>
        </div>
        
        <div className="hidden md:flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 p-1.5 rounded-full">
          {['Work', 'About', 'Contact'].map((item) => (
            <a key={item} href="#" className="px-5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/10 transition-all">
              {item}
            </a>
          ))}
        </div>

        <button className="text-[10px] font-bold uppercase tracking-widest border border-white/20 px-6 py-2.5 rounded-full hover:bg-white hover:text-black transition-all">
          Get in Touch
        </button>
      </nav>

      {/* --- Main Stage --- */}
      <main className="flex-1 relative z-10 flex items-center justify-center px-6">
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12">
          
          {/* Left Content */}
          <div className="col-span-1 ml-14 md:col-span-5 text-center md:text-left order-2 md:order-1">
            <h1 className="text-[12vw] md:text-[7vw] font-black leading-[0.8] tracking-tighter uppercase mb-6">
              Welcome <br />
              <span className="text-transparent text-[50px] bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">I'm a mern stack developer</span>
            </h1>
            <p className="max-w-sm mx-auto md:mx-0 text-slate-400 text-sm md:text-base leading-relaxed mb-8">
              A minimalist approach to digital architecture. I build high-performance 
              React interfaces that live at the intersection of art and code.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
               <div className="px-6 py-3 bg-white text-black rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer">
                 View Portfolio
               </div>
            </div>
          </div>

          {/* Right Content: THE CIRCULAR IMAGE ROOM */}
          <div className="col-span-1 md:col-span-7 flex justify-center items-center order-1 md:order-2">
            <div className="relative group w-[65vw] h-[65vw] md:w-[35vw] md:h-[35vw] max-w-[500px] max-h-[500px]">
              
              {/* Outer Rotating Ring */}
              <div className="absolute -inset-4 border border-dashed border-white/10 rounded-full animate-[spin_20s_linear_infinite]"></div>
              
              {/* Image Circle */}
              <div className="w-full h-full rounded-full overflow-hidden border-[1px] border-white/20 relative shadow-[0_0_50px_rgba(79,70,229,0.2)]">
                <div className="absolute inset-0 bg-indigo-900/20 mix-blend-overlay z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-all duration-1000 ease-out"
                />
                
                {/* Internal Label */}
                <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="bg-white text-black px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter">
                    Available 2026
                  </span>
                </div>
              </div>

              {/* Floating Orbiting Tag */}
              <div className="absolute -top-4 -right-4 md:-top-8 md:-right-8 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl hidden md:block group-hover:-translate-y-2 transition-transform duration-500">
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] mb-1">Expertise</p>
                <p className="text-xs font-medium uppercase">Creative Dev</p>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* --- Footer Info Bar --- */}
      <footer className="relative z-10 w-full py-10 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex gap-10">
          <div>
            <p className="text-[9px] uppercase tracking-widest text-slate-500 mb-1">Follow</p>
            <div className="flex gap-4 text-[10px] font-bold uppercase">
              <a href="#" className="hover:text-indigo-400 transition">Tw</a>
              <a href="#" className="hover:text-indigo-400 transition">In</a>
              <a href="#" className="hover:text-indigo-400 transition">Gh</a>
            </div>
          </div>
        </div>
        
        <div className="text-center md:text-right">
          <p className="text-[9px] uppercase tracking-[0.4em] text-slate-500">© 2026 Nexus Studio — Minimalist Spirit</p>
        </div>
      </footer>
    </div>
  )
}

export default App