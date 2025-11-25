import React from 'react'
import { motion } from 'framer-motion'

const products = [
  {id:1,title:'Limited Edition Steelbook',price:'$49.99',img:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80'},
  {id:2,title:'Soundtrack (Digital)',price:'$9.99',img:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80'},
  {id:3,title:'NEXUS-9 Skin',price:'$14.99',img:'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=800&q=80'}
]

export default function Store(){
  return (
    <section id="store" className="section-md">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="font-orbitron text-2xl mb-4">Store</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map(p=> (
            <div key={p.id} className="glass-bg rounded-xl overflow-hidden hover:scale-[1.01] transition-transform">
              <div className="h-44 bg-gray-900/30 relative">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute top-3 left-3 badge-release/mini">{p.title.includes('Limited')? 'Limited':'Digital'}</div>
              </div>
              <div className="p-4">
                <div className="font-semibold">{p.title}</div>
                <div className="text-gray-300 mt-2">{p.price}</div>
                <div className="mt-4 flex gap-2">
                  <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={()=> alert(`Added ${p.title} to cart (placeholder).`)} className="btn-primary flex-1">Add to Cart</motion.button>
                  <motion.button whileHover={{scale:1.02}} onClick={()=> alert(`View ${p.title}`)} className="btn-ghost">Details</motion.button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
