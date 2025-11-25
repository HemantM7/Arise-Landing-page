import React from 'react'
import {motion} from 'framer-motion'

export default function Features(){
  const items = [
    {title:'Augmentations',desc:'Customizable tech-tree with visible, in-world effects.', icon:'🧬'},
    {title:'Ship Combat',desc:'Bridge-level tactics paired with fast-paced skirmishes.', icon:'🚀'},
    {title:'Holographic UI',desc:'In-game interfaces that react to player choices and environment.', icon:'✨'},
    {title:'Procedural Dungeons',desc:'Endless mission variants with emergent encounters and loot.', icon:'🕳️'}
  ]
  return (
    <section id="features" className="section-md">
      <h2 className="font-orbitron text-2xl mb-4">Key Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((it, idx)=> (
          <motion.div key={it.title} initial={{opacity:0, y:10}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: idx*0.08}} whileHover={{scale:1.025, y:-6, rotateX:1.2}} className="glass-bg p-6 rounded-xl feature-card">
            <div className="text-5xl mb-3">{it.icon}</div>
            <h3 className="font-semibold mb-2 text-lg">{it.title}</h3>
            <p className="text-gray-300 text-sm">{it.desc}</p>
            <div className="mt-4">
              <a href="#" className="text-accent-cyan hover:underline">Learn more →</a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
