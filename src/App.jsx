import React from 'react'
import Hero from './components/Hero'
import Features from './components/Features'
import Timeline from './components/Timeline'
import Navbar from './components/Navbar'
import Modal from './components/Modal'
import Community from './components/Community'
import Gallery from './components/Gallery'
import Store from './components/Store'
import HUD from './components/HUD'
import Footer from './components/Footer'
import {useState} from 'react'

export default function App(){
  const [openTrailer, setOpenTrailer] = useState(false)
  const [openPreorder, setOpenPreorder] = useState(false)

  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <Navbar onOpenTrailer={()=>setOpenTrailer(true)} onOpenPreorder={()=>setOpenPreorder(true)} />
      <HUD />
      <Hero onOpenTrailer={()=>setOpenTrailer(true)} onOpenPreorder={()=>setOpenPreorder(true)} />

      <main className="max-w-[1200px] mx-auto px-6">
        <section className="section-md">
          <h2 className="font-orbitron text-3xl mb-3">Game Overview</h2>
          <p className="text-gray-300">An immersive single-player campaign with cinematic set pieces, deep customization, and emergent combat systems.</p>
        </section>
        <Features />
        <Timeline />

        <Community />
        <Gallery />
        <Store />
      </main>

      <Footer />

      <Modal open={openTrailer} onClose={()=>setOpenTrailer(false)} title="Trailer">
        <div className="aspect-w-16 aspect-h-9">
          <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Trailer" frameBorder="0" allowFullScreen className="w-full h-full" />
        </div>
      </Modal>

      <Modal open={openPreorder} onClose={()=>setOpenPreorder(false)} title="Pre-Order">
        <div className="space-y-4">
          <p>Pre-order the limited edition to receive exclusive skins, early access, and the soundtrack.</p>
          <button className="btn-primary">Proceed to Checkout</button>
        </div>
      </Modal>
    </div>
  )
}
