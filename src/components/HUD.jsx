import React, {useEffect, useRef, useState, useMemo} from 'react'

function clamp(v, a, b){ return Math.max(a, Math.min(b, v)) }

export default function HUD(){
  const [visible, setVisible] = useState(true)
  const rafRef = useRef(null)
  const lastRef = useRef(performance.now())
  const fpsHistoryRef = useRef(Array(60).fill(60))
  const [tick, setTick] = useState(0)

  useEffect(()=>{
    function frame(now){
      const delta = now - lastRef.current
      lastRef.current = now
      const fps = clamp(1000 / delta, 0, 240)
      // roll history
      const h = fpsHistoryRef.current
      h.push(Math.round(fps))
      if(h.length > 60) h.shift()
      fpsHistoryRef.current = h
      setTick(t=>t+1)
      rafRef.current = requestAnimationFrame(frame)
    }
    rafRef.current = requestAnimationFrame(frame)
    return ()=> cancelAnimationFrame(rafRef.current)
  },[])

  // derived metrics
  const fps = useMemo(()=>{
    const h = fpsHistoryRef.current
    const avg = Math.round(h.reduce((a,b)=>a+b,0)/h.length)
    return avg
  },[tick])
  const ms = useMemo(()=> (fps>0? Math.round((1000/fps)*10)/10 : 0), [fps])

  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio : 1
  const resolution = typeof window !== 'undefined' ? `${window.innerWidth}×${window.innerHeight}` : '0×0'
  const approxMemory = (performance && performance.memory) ? `${Math.round(performance.memory.usedJSHeapSize/1024/1024)} MB` : 'N/A'

  // sparkline path from history
  const sparkPath = useMemo(()=>{
    const h = fpsHistoryRef.current
    const w = 120, hpx = 36
    const max = 120
    const step = w / (h.length - 1 || 1)
    return h.map((v,i)=> `${i===0? 'M':'L'} ${Math.round(i*step)} ${Math.round(hpx - (v/max)*hpx)}`).join(' ')
  },[tick])

  // gauge values
  const gaugePct = clamp(fps/60, 0, 1)
  const gaugeColor = fps >= 50 ? 'var(--accent-cyan)' : fps >= 30 ? '#ffcc00' : '#ff5a5a'

  if(!visible) return (
    <button aria-label="Show HUD" onClick={()=>setVisible(true)} className="fixed top-4 right-4 z-60 p-2 rounded-md bg-white/5">HUD</button>
  )

  return (
    <div className="absolute top-20 right-4 z-60 text-xs text-gray-100">
      <div className="glass-strong p-3 pt-4 rounded-xl shadow-lg neon-outline hud-scroll" style={{width:260, maxHeight:'70vh', overflowY:'auto'}}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 flex items-center justify-center rounded-md bg-black/30 border border-white/6">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 12h18M3 6h18M3 18h18" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" strokeLinecap="round"/></svg>
            </div>
            <div>
              <div className="font-orbitron text-sm">PERFORMANCE</div>
              <div className="text-[11px] text-gray-300">Realtime metrics</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={()=>setVisible(false)} className="text-[12px] px-2 py-1 bg-white/3 rounded">Hide</button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Gauge */}
          <div style={{width:70,height:70}} className="flex items-center justify-center">
            <svg width="70" height="70" viewBox="0 0 70 70">
              <defs>
                <linearGradient id="g1" x1="0%" x2="100%">
                  <stop offset="0%" stopColor="var(--accent-cyan)" />
                  <stop offset="100%" stopColor="var(--accent-magenta)" />
                </linearGradient>
              </defs>
              <circle cx="35" cy="35" r="28" stroke="rgba(255,255,255,0.04)" strokeWidth="6" fill="none" />
              <circle cx="35" cy="35" r="28" stroke="url(#g1)" strokeWidth="6" fill="none" strokeLinecap="round"
                strokeDasharray={2*Math.PI*28}
                strokeDashoffset={2*Math.PI*28*(1-gaugePct)}
                transform="rotate(-90 35 35)"
                style={{transition:'stroke-dashoffset 200ms linear, stroke 200ms linear'}}
              />
              <text x="35" y="39" textAnchor="middle" fontFamily="monospace" fontSize="14" fill={gaugeColor}>{fps}</text>
            </svg>
          </div>

          {/* Right: stats + sparkline */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="hud-key">FPS</div>
              <div className="hud-value">{fps}</div>
            </div>
            <div className="mb-2">
              <svg width="120" height="36" viewBox={`0 0 120 36`} className="block">
                <path d={sparkPath} stroke="url(#spark)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <defs>
                  <linearGradient id="spark" x1="0%" x2="100%">
                    <stop offset="0%" stopColor="var(--accent-cyan)" />
                    <stop offset="100%" stopColor="var(--accent-magenta)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[12px] text-gray-300">
              <div className="text-left"><div className="hud-key">MS</div><div className="hud-value">{ms}</div></div>
              <div className="text-center"><div className="hud-key">DPR</div><div className="hud-value">{dpr}</div></div>
              <div className="text-right"><div className="hud-key">Res</div><div className="hud-value">{resolution.split('×')[0]}</div></div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <button onClick={()=>{ navigator.clipboard?.writeText(`FPS:${fps} MS:${ms} Res:${resolution}`) }} className="hud-copy w-full">Copy</button>
        </div>
      </div>
    </div>
  )
}
