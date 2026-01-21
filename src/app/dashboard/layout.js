export default function DashboardLayout({ children }) {
  return (
    <div className="h-screen bg-[#0f1923] text-white flex flex-col overflow-hidden selection:bg-[#ff4655] selection:text-white font-sans">
      
      {/* VALORANT CLIENT TOP BAR */}
      <header className="shrink-0 h-20 bg-[#111]/90 border-b border-white/5 flex items-center justify-between px-8 relative z-50 backdrop-blur-md">
        
        {/* LEFT: Title Only (Logo Removed) */}
        <div className="flex items-center w-1/4">
          <h1 className="font-black text-3xl uppercase tracking-normal text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400" style={{ fontFamily: 'Impact, sans-serif' }}>
            STACKCONTROL
          </h1>
        </div>

        {/* CENTER: Expanded Navigation (The "Full Suite") */}
        <nav className="flex items-center justify-center gap-8 w-2/4 h-full">
           <NavTab active>War Room</NavTab>
           <NavTab>Analytics</NavTab>
           <NavTab>Stratbook</NavTab>
           <NavTab>Practice</NavTab>
           <NavTab>Academy</NavTab>
        </nav>

        {/* RIGHT: Profile & Settings */}
        <div className="flex items-center justify-end gap-6 w-1/4">
           {/* Rank Badge */}
           <div className="flex flex-col items-end">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Team Rank</span>
              <span className="text-sm font-bold text-[#ff4655]">CONTENDER</span>
           </div>

           {/* Player Card (Banner Style) */}
           <div className="w-16 h-16 bg-cover bg-center rounded border-2 border-white/10 relative overflow-hidden group cursor-pointer shadow-lg hover:border-[#ff4655] transition-colors"
                style={{ backgroundImage: 'url(https://media.valorant-api.com/playercards/9fb348bc-41a0-91ad-8a3e-818035c4e561/smallart.png)' }}>
              {/* Online Status Dot */}
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0f1923]"></div>
           </div>

           {/* Settings Gear */}
           <button className="p-3 rounded-full hover:bg-white/10 transition-colors">
              <svg className="w-6 h-6 fill-zinc-400" viewBox="0 0 24 24"><path d="M12 1L9 4H4V9L1 12L4 15V20H9L12 23L15 20H20V15L23 12L20 9V4H15L12 1ZM12 18C8.69 18 6 15.31 6 12C6 8.69 8.69 6 12 6C15.31 6 18 8.69 18 12C18 15.31 15.31 18 12 18Z"/></svg>
           </button>
        </div>
      </header>

      {/* MAIN CONTENT SCROLL AREA */}
      <main className="flex-1 overflow-y-auto relative bg-gradient-to-b from-[#0f1923] to-[#0a1017]">
         <div className="absolute inset-0 opacity-[0.02]" 
              style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
         </div>

         <div className="max-w-[1600px] mx-auto p-8 relative z-10">
           {children}
         </div>
      </main>
    </div>
  );
}

function NavTab({ children, active }) {
  return (
    <button className={`h-full relative px-2 flex items-center justify-center text-sm font-bold uppercase tracking-widest transition-all duration-300
      ${active ? 'text-[#ff4655]' : 'text-zinc-500 hover:text-white'}
    `}>
      {children}
      {active && (
        <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#ff4655] shadow-[0_0_10px_#ff4655]"></span>
      )}
    </button>
  );
}