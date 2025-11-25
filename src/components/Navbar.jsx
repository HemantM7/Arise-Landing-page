import React, {useState, useEffect} from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar({onOpenTrailer, onOpenPreorder}){
  const [open, setOpen] = useState(false)

  useEffect(()=>{
    const onKey = (e)=>{ if(e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[])

  const links = [
    {label:'Home', href:'#home'},
    {label:'Features', href:'#features'},
    {label:'Timeline', href:'#timeline'},
    {label:'Community', href:'#community'},
    {label:'Store', href:'#store'},
  ]

  return (
    <header className="site-navbar glass-strong fixed top-4 left-0 right-0 z-[60] px-6">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="text-xl font-orbitron tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#b2fbff] to-[#7b61ff]">ARISE</div>
          <nav className="hidden md:flex items-center gap-4">
            {links.map(l=> (
              <a key={l.href} href={l.href} className="text-sm text-gray-300 hover:text-white transition">{l.label}</a>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={onOpenTrailer} className="btn-ghost">Trailer</button>
          <button onClick={onOpenPreorder} className="btn-primary">Pre-Order</button>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="text-gray-300 hover:text-white">Discord</a>
          <a href="#" className="text-gray-300 hover:text-white">Twitter</a>
        </div>

        <div className="md:hidden">
          <button aria-label="Open menu" onClick={()=>setOpen(v=>!v)} className="p-2 rounded-md bg-white/5 backdrop-blur-sm">
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1h20M1 7h20M1 13h20" stroke="#cdeffd" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
        <AnimatePresence>
        {open && (
        <motion.div initial={{opacity:0, y:16}} animate={{opacity:1, y:0}} exit={{opacity:0, y:12}} transition={{duration:0.28}} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col p-6">
          <div className="flex items-center justify-between">
            <div className="text-lg font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-[#b2fbff] to-[#7b61ff]">ARISE</div>
            <button onClick={()=>setOpen(false)} className="text-gray-300">Close</button>
          </div>
          <nav className="mt-8 flex flex-col gap-4">
            {links.map(l=> (
              <a key={l.href} href={l.href} onClick={()=>setOpen(false)} className="text-2xl text-gray-200">{l.label}</a>
            ))}
          </nav>
          <div className="mt-auto flex gap-3">
            <button onClick={()=>{ setOpen(false); onOpenTrailer() }} className="btn-ghost w-full">Watch Trailer</button>
            <button onClick={()=>{ setOpen(false); onOpenPreorder() }} className="btn-primary w-full">Pre-Order</button>
          </div>
        </motion.div>
        )}
        </AnimatePresence>
    </header>
  )
}
