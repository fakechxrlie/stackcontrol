export default function DashboardHome() {
  return (
    <div className="space-y-6 pb-20">
      
      {/* --- HERO SECTION: NEXT SCRIM INTEL --- */}
      <div className="grid grid-cols-12 gap-6 h-80">
        
        {/* BIG BANNER: UPCOMING SCRIM */}
        <div className="col-span-8 relative rounded-xl overflow-hidden border border-white/10 group">
          {/* Background Image (Split Map Art) */}
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
               style={{ backgroundImage: 'url(https://media.valorant-api.com/maps/d960549e-485c-e861-8d71-aa9d1aed12a2/splash.png)' }}>
          </div>
          {/* Gradient Overlay (Blue-ish for "Practice" feel) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1923] via-[#0f1923]/90 to-transparent"></div>
          
          <div className="absolute inset-0 p-10 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
               {/* Changed Badge to Blue for Scrim */}
               <span className="bg-cyan-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">Scheduled Scrim</span>
               <span className="text-zinc-400 text-xs uppercase font-bold tracking-widest">Tonight 8:00 PM EST</span>
            </div>
            
            {/* OPPONENT TITLE */}
            <h1 className="text-7xl font-black uppercase text-white tracking-normal leading-none mb-6" style={{ fontFamily: 'Impact, sans-serif' }}>
              VS TBD
            </h1>

            <div className="flex items-center gap-8">
               <StatBadge label="Focus Map" value="SPLIT" />
               <StatBadge label="Their Rank" value="IMMORTAL 2" color="text-cyan-400" />
               <StatBadge label="Goal" value="Mid Control" />
            </div>
          </div>
        </div>

        {/* SIDE PANEL: ROSTER READINESS (Logistics) */}
        <div className="col-span-4 bg-[#111]/60 border border-white/5 rounded-xl p-6 backdrop-blur-sm flex flex-col">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-white font-bold uppercase tracking-widest text-sm">Roster Availability</h3>
              <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></div>
           </div>
           
           <div className="space-y-3 flex-1">
              <ReadyCheck player="IGL / Intiator" status="Ready" time="19:45" />
              <ReadyCheck player="Duelist" status="Ready" time="19:50" />
              <ReadyCheck player="Controller" status="Ready" time="19:30" />
              <ReadyCheck player="Sentinel" status="Warning" time="Late" />
              <ReadyCheck player="DPS/Flex" status="Ready" time="19:45" />
           </div>

           <button className="w-full mt-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold uppercase text-xs py-3 rounded transition-colors">
              Ping Missing Players (Discord)
           </button>
        </div>
      </div>

      {/* --- MIDDLE SECTION: "MONEYBALL" METRICS --- */}
      <div className="grid grid-cols-3 gap-6">
         {/* Custom Metric 1: Damage Delta */}
         <AnalyticsCard title="Team Damage Delta" value="+12.4" subtext="Damage dealt vs taken per round">
            <div className="w-full h-16 flex items-end gap-1 mt-4 opacity-50">
               {[40, 60, 30, 80, 55, 70, 45].map((h, i) => (
                  <div key={i} className="flex-1 bg-[#ff4655]" style={{ height: `${h}%` }}></div>
               ))}
            </div>
         </AnalyticsCard>

         {/* Custom Metric 2: Trade Efficiency */}
         <AnalyticsCard title="Trade Efficiency" value="84%" subtext="Deaths traded within 3 seconds">
             <div className="mt-4 flex items-center gap-4">
                <div className="flex-1 h-2 bg-zinc-700 rounded-full overflow-hidden">
                   <div className="h-full bg-cyan-400 w-[84%]"></div>
                </div>
                <span className="text-cyan-400 font-bold text-xl">Top 2%</span>
             </div>
         </AnalyticsCard>

         {/* Custom Metric 3: First Blood Success */}
         <AnalyticsCard title="Entry Success Rate" value="58%" subtext="Round win % after getting first kill">
             <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="bg-green-500/20 border border-green-500/50 p-2 rounded text-center">
                   <div className="text-xs text-green-400 uppercase font-bold">Atk Side</div>
                   <div className="font-black text-white text-xl">62%</div>
                </div>
                <div className="bg-red-500/20 border border-red-500/50 p-2 rounded text-center">
                   <div className="text-xs text-red-400 uppercase font-bold">Def Side</div>
                   <div className="font-black text-white text-xl">54%</div>
                </div>
             </div>
         </AnalyticsCard>
      </div>

      {/* --- BOTTOM SECTION: STRATBOOK & HOMEWORK --- */}
      <div className="grid grid-cols-12 gap-6">
         
         {/* STRATBOOK PREVIEW */}
         <div className="col-span-8 bg-[#111]/60 border border-white/5 rounded-xl p-6">
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-6 border-b border-white/5 pb-4">
               Recommended Playbook: Split
            </h3>
            <div className="grid grid-cols-3 gap-4">
               <StratCard title="Mid-Mail Fast Take" type="Pistol Round" difficulty="Easy" />
               <StratCard title="B-Heaven Smoke + Flash" type="Gun Round" difficulty="Hard" />
               <StratCard title="Sage Wall Mid (Slow)" type="Default" difficulty="Medium" />
            </div>
         </div>

         {/* LEARNING CENTER / HOMEWORK */}
         <div className="col-span-4 bg-[#ff4655] rounded-xl p-6 relative overflow-hidden group">
            <div className="relative z-10">
               <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Team Homework</h3>
               <div className="text-4xl font-black uppercase italic mb-4">Anti-Flash Drills</div>
               <p className="text-white/80 text-sm mb-6">
                  Our flash dodge rate was only 12% last match. Everyone needs to complete the "Kayo Reaction" playlist in AimLabs before tonight.
               </p>
               <button className="bg-white text-[#ff4655] font-black uppercase text-sm px-6 py-3 rounded shadow-lg hover:scale-105 transition-transform">
                  Open AimLabs Playlist
               </button>
            </div>
            {/* Decor Image */}
            <div className="absolute -right-10 -bottom-10 opacity-20 rotate-12">
               <svg className="w-64 h-64 fill-black" viewBox="0 0 100 100"><path d="M50,0 L100,50 L50,100 L0,50 Z" /></svg>
            </div>
         </div>

      </div>

    </div>
  );
}

/* --- SUB-COMPONENTS --- */

function StatBadge({ label, value, color = "text-white" }) {
   return (
      <div>
         <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-1">{label}</div>
         <div className={`text-2xl font-black ${color} uppercase`}>{value}</div>
      </div>
   )
}

function ReadyCheck({ player, status, time }) {
   const isReady = status === "Ready";
   return (
      <div className="flex items-center justify-between p-3 bg-white/5 rounded border-l-2 border-transparent hover:border-white transition-colors">
         <div>
            <div className="text-sm font-bold text-zinc-200">{player}</div>
            <div className="text-[10px] text-zinc-500 uppercase">Check-in: {time}</div>
         </div>
         <span className={`text-xs font-bold uppercase px-2 py-1 rounded ${isReady ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
            {status}
         </span>
      </div>
   )
}

function AnalyticsCard({ title, value, subtext, children }) {
   return (
      <div className="bg-[#111]/60 border border-white/5 rounded-xl p-6 backdrop-blur-sm">
         <div className="flex justify-between items-start mb-2">
            <h3 className="text-zinc-400 font-bold uppercase tracking-widest text-xs">{title}</h3>
            <svg className="w-4 h-4 fill-zinc-600" viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
         </div>
         <div className="text-4xl font-black text-white mb-1" style={{ fontFamily: 'Impact, sans-serif' }}>{value}</div>
         <div className="text-xs text-zinc-500">{subtext}</div>
         {children}
      </div>
   )
}

function StratCard({ title, type, difficulty }) {
   return (
      <div className="bg-white/5 p-4 rounded hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-[#ff4655]">
         <div className="text-xs text-[#ff4655] font-bold uppercase mb-1">{type}</div>
         <div className="font-bold text-white mb-4">{title}</div>
         <div className="flex items-center justify-between">
            <span className="text-[10px] text-zinc-500 uppercase font-bold">Diff</span>
            <span className="text-[10px] bg-zinc-800 px-2 py-1 rounded text-zinc-300 uppercase font-bold">{difficulty}</span>
         </div>
      </div>
   )
}