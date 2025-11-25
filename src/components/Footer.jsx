import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-20 py-10 text-gray-400 bg-black/60 border-t border-white/6">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="font-orbitron text-lg text-transparent bg-clip-text bg-gradient-to-r from-[#b2fbff] to-[#7b61ff]">ARISE</div>
          <div className="text-sm text-gray-400 mt-2">© ARISE — Solo Leveling (Concept). All rights reserved.</div>
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-gray-300">Privacy</a>
          <a href="#" className="text-gray-300">Terms</a>
          <a href="#" className="text-gray-300">Support</a>
        </div>
      </div>
    </footer>
  )
}
