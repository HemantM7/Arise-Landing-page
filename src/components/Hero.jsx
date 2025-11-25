import React, {useRef, useEffect, useState} from 'react'
import {motion} from 'framer-motion'
import * as THREE from 'three'

export default function Hero({onOpenTrailer,onOpenPreorder}){
  const mount = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(()=>{
    if(!mount.current) return
    let renderer, scene, camera, frameId
    const height = 620

    const init = ()=>{
      const width = mount.current.clientWidth

      renderer = new THREE.WebGLRenderer({antialias:true, alpha:true})
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setClearColor(0x000000, 0)
      mount.current.appendChild(renderer.domElement)

      scene = new THREE.Scene()
      scene.fog = new THREE.FogExp2(0x000014, 0.0012)

      camera = new THREE.PerspectiveCamera(55, width/height, 0.1, 2000)
      camera.position.set(0, 22, 120)

      const ambient = new THREE.AmbientLight(0xffffff, 0.6)
      const point = new THREE.PointLight(0x66ccff, 1.25)
      point.position.set(40,40,60)
      scene.add(ambient, point)

      // Holographic grid
      const gridLines = []
      for(let i=-80;i<=80;i+=2){
        gridLines.push(i, -1, -80, i, -1, 80)
        gridLines.push(-80, -1, i, 80, -1, i)
      }
      const gridGeo = new THREE.BufferGeometry()
      gridGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(gridLines), 3))
      const gridMat = new THREE.LineBasicMaterial({color:0x66d9ff, transparent:true, opacity:0.06})
      const grid = new THREE.LineSegments(gridGeo, gridMat)
      grid.rotation.x = -Math.PI/2
      scene.add(grid)

      // Dynamic point cloud
      const pCount = 3000
      const pArr = new Float32Array(pCount * 3)
      for(let i=0;i<pCount;i++){
        pArr[i*3] = (Math.random()-0.5) * 400
        pArr[i*3+1] = (Math.random()-0.5) * 60
        pArr[i*3+2] = (Math.random()-0.5) * 400
      }
      const pGeo = new THREE.BufferGeometry()
      pGeo.setAttribute('position', new THREE.BufferAttribute(pArr,3))
      const pMat = new THREE.PointsMaterial({color:0x8ef0ff, size:0.9, sizeAttenuation:true, transparent:true, opacity:0.9})
      const points = new THREE.Points(pGeo, pMat)
      scene.add(points)

      // subtle glow sphere
      const sphereGeo = new THREE.SphereGeometry(6, 32, 16)
      const sphereMat = new THREE.MeshBasicMaterial({color:0x7b61ff, transparent:true, opacity:0.06})
      const sphere = new THREE.Mesh(sphereGeo, sphereMat)
      sphere.position.set(0, 8, 20)
      scene.add(sphere)

      function animate(){
        frameId = requestAnimationFrame(animate)
        grid.rotation.z += 0.0009
        points.rotation.y += 0.0008
        sphere.rotation.y += 0.0012
        renderer.render(scene, camera)
      }
      animate()

      const onResize = ()=>{
        const w = mount.current.clientWidth
        renderer.setSize(w, height)
        camera.aspect = w/height
        camera.updateProjectionMatrix()
      }
      window.addEventListener('resize', onResize)

      setReady(true)

      // cleanup
      return ()=>{
        window.removeEventListener('resize', onResize)
        cancelAnimationFrame(frameId)
        renderer.dispose()
        mount.current.removeChild(renderer.domElement)
        // dispose geometries/materials
        gridGeo.dispose()
        pGeo.dispose()
      }
    }

    const cleanup = init()
    return cleanup
  },[])

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div ref={mount} className="w-full h-[620px] relative" />

      <div className="absolute inset-0 pointer-events-none">
        <div className="max-w-6xl mx-auto h-full flex items-center justify-center px-6">
          <div className="max-w-4xl text-center pointer-events-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="badge-release">Launch 2026</div>
              <div className="text-sm text-slate-400">Limited Editions & Collector's drops</div>
            </div>

            <motion.h1 initial={{y:12, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.7, ease:'easeOut'}} className="text-6xl md:text-7xl lg:text-8xl font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#b2fbff] to-[#7b61ff] drop-shadow-2xl">SOLO-LEVELING: ARISE</motion.h1>

            <p className="mt-4 text-slate-300/80 text-lg">A cybernetic spectacle — pre-order the limited edition and join the Hunter's Vanguard.</p>

            <div className="mt-6 flex items-center justify-center gap-4">
              <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.98}} onClick={onOpenPreorder} className="btn-primary neon-outline">Pre-Order</motion.button>
              <motion.button whileHover={{scale:1.02}} onClick={onOpenTrailer} className="btn-ghost">Watch Trailer</motion.button>
            </div>

            <div className="mt-4 text-sm text-slate-400">Pre-order includes: Digital artbook, soundtrack, early beta access</div>
          </div>
        </div>

        {/* subtle scanning line */}
        <div className="scanning absolute bottom-0 left-0 right-0 z-10 opacity-60" />
      </div>
    </section>
  )
}

