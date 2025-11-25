import React, {useState, useEffect, useCallback} from 'react'
import Modal from './Modal'
import { motion } from 'framer-motion'

const images = [
  {file:'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80', title:'City Overdrive', caption:'Neon skyline over the Hunter districts', featured:true},
  {file:'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=800&q=80', title:'Prototype Frame', caption:'NEXUS-9 concept render'},
  {file:'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&q=80', title:'Void Drive', caption:'Core render sequence'},
  {file:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80', title:'Docking Bay', caption:'Carrier hangar art'},
  {file:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80', title:'Wasteland', caption:'Scorched battlefield'},
  {file:'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&q=80', title:'Interior', caption:'Command bridge mockup'},
  {file:'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&q=80', title:'Encounter', caption:'Cinematic combat frame'},
  {file:'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80', title:'Skyline 2', caption:'Evening cityscape'},
  {file:'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80', title:'Prototype Arm', caption:'Augment closeup'},
  {file:'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&q=80', title:'Holograph', caption:'UI hologram study'},
  {file:'https://images.unsplash.com/photo-1581822261290-991b38693d1b?w=800&q=80', title:'Concept Portrait', caption:'Character study'},
  {file:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80', title:'Env Study', caption:'Lighting and mood'}
]

export default function Gallery(){
  const [openIdx, setOpenIdx] = useState(-1)
  const [loaded, setLoaded] = useState({})

  const onKey = useCallback((e)=>{
    if(openIdx < 0) return
    if(e.key === 'Escape') setOpenIdx(-1)
    if(e.key === 'ArrowLeft') setOpenIdx(i => Math.max(0, i-1))
    if(e.key === 'ArrowRight') setOpenIdx(i => Math.min(images.length-1, i+1))
  },[openIdx])

  useEffect(()=>{
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[onKey])

  function handleLoad(idx){
    setLoaded(s=> ({...s, [idx]: true}))
  }

  return (
    <section id="gallery" className="section-md">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="font-orbitron text-2xl mb-4">Gallery</h2>

        <div className="gallery-grid">
          {images.map((img, i)=> (
            <motion.button key={img.file}
              whileHover={{scale:1.03}}
              whileTap={{scale:0.98}}
              initial={{opacity:0, y:10}}
              animate={{opacity:1, y:0}}
              transition={{delay: i*0.03}}
              onClick={()=>setOpenIdx(i)}
              className={`gallery-item ${img.featured? 'featured':''}`}
              style={img.featured? {gridColumn: 'span 2', gridRow: 'span 2'}: {}}
            >
              <div className="gallery-media">
                <img src={img.file} alt={img.title} className={`w-full h-full object-cover rounded-lg ${loaded[i]? 'loaded':''}`} loading="lazy" onLoad={()=>handleLoad(i)} />
                <div className="gallery-overlay">
                  <div>
                    <div className="font-semibold text-white">{img.title}</div>
                    <div className="text-sm text-gray-200/80 mt-1">{img.caption}</div>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <Modal open={openIdx >= 0} onClose={()=>setOpenIdx(-1)} title={openIdx>=0? images[openIdx].title : ''}>
          {openIdx >= 0 && (
            <div className="w-full flex flex-col items-center gap-4">
              <div className="relative w-full max-w-[900px]">
                <img src={images[openIdx].file} alt={images[openIdx].title} className="w-full h-auto rounded" />
                <button aria-label="Prev" onClick={()=> setOpenIdx(i => Math.max(0, i-1)) } className="modal-arrow left">‹</button>
                <button aria-label="Next" onClick={()=> setOpenIdx(i => Math.min(images.length-1, i+1)) } className="modal-arrow right">›</button>
              </div>
              <div className="text-center text-sm text-gray-300">{images[openIdx].caption}</div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  )
}
