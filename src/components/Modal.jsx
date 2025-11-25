import React from 'react'

export default function Modal({open, onClose, title, children}){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#061018] glass-bg border border-white/6 rounded-xl max-w-3xl w-full p-6 z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-orbitron text-lg">{title}</h3>
          <button onClick={onClose} className="text-gray-300">Close</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  )
}
