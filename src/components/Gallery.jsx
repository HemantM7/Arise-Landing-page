import React, {useState, useEffect, useCallback} from 'react'
import Modal from './Modal'
import { motion } from 'framer-motion'

const images = [
  {file:'sololeveling6818.jpg', title:'City Overdrive', caption:'Neon skyline over the Hunter districts', featured:true},
  {file:'sololeveling6816.jpg', title:'Prototype Frame', caption:'NEXUS-9 concept render'},
  {file:'sololeveling6824.jpg', title:'Void Drive', caption:'Core render sequence'},
  {file:'sololeveling6827.jpg', title:'Docking Bay', caption:'Carrier hangar art'},
  {file:'sololeveling6813.jpg', title:'Wasteland', caption:'Scorched battlefield'},
  {file:'sololeveling6814.jpg', title:'Interior', caption:'Command bridge mockup'},
  {file:'sololeveling6822.jpg', title:'Encounter', caption:'Cinematic combat frame'},
  {file:'sololeveling6825.jpg', title:'Skyline 2', caption:'Evening cityscape'},
  {file:'sololeveling6826.jpg', title:'Prototype Arm', caption:'Augment closeup'},
  {file:'sololeveling6828.jpg', title:'Holograph', caption:'UI hologram study'},
  {file:'photo.jpg', title:'Concept Portrait', caption:'Character study'},
  {file:'photo2.jpg', title:'Env Study', caption:'Lighting and mood'}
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
                <img src={`/images/${img.file}`} alt={img.title} className={`w-full h-full object-cover rounded-lg ${loaded[i]? 'loaded':''}`} loading="lazy" onLoad={()=>handleLoad(i)} />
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
                <img src={`/images/${images[openIdx].file}`} alt={images[openIdx].title} className="w-full h-auto rounded" />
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
