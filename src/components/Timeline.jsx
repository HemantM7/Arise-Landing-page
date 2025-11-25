import React from 'react'

export default function Timeline(){
  const nodes = [
    {year:2087,label:'Shardfall — First Contact'},
    {year:2093,label:'Prototype Augments Deployed'},
    {year:2026,label:'ARISE — Pre-Order Live', highlight:true},
    {year:2027,label:'Season 1 — Campaign'}
  ]
  return (
    <section id="timeline" className="section-md">
      <h2 className="font-orbitron text-2xl mb-4">Lore & Release</h2>
      <div className="overflow-x-auto py-4">
        <div className="flex gap-4 min-w-[800px]">
          {nodes.map(n=> (
            <div key={n.year} className={`p-4 rounded-xl transition transform hover:-translate-y-1 ${n.highlight? 'bg-gradient-to-r from-accent-cyan to-accent-magenta text-black':'glass-bg'}`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-black/30 flex items-center justify-center border border-white/6 font-bold">{n.year}</div>
                <div>
                  <div className="font-semibold">{n.label}</div>
                  <div className="text-xs text-gray-400">{n.year}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
