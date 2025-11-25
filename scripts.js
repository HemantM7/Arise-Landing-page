// scripts.js — Particle background, parallax, and small interactive behaviors
// Make this file safe to run under Node (it is browser-only). Exit early when no DOM.
if (typeof window === 'undefined' || typeof document === 'undefined'){
    // Running in Node / non-browser environment — nothing to do.
    // This prevents accidental `node scripts.js` crashes.
    // eslint-disable-next-line no-console
    console.log('scripts.js: no DOM available, exiting.');
} else (function(){
    // Hero background image from data attribute
    const heroBg = document.querySelector('.hero-bg');
    if(heroBg){
        const src = heroBg.dataset.bg;
        heroBg.style.backgroundImage = src ? `url('${src}')` : '';
    }

    // Canvas particle fallback (keeps subtle ambient particles)
    const canvas = document.getElementById('particle-canvas');
    let ctx, w, h, particles;

    function resizeCanvas(){
        if(!canvas) return;
        w = canvas.width = canvas.clientWidth;
        h = canvas.height = canvas.clientHeight;
        if(!particles) initParticles();
    }

    function initParticles(){
        particles = [];
        const count = Math.round((w*h)/70000); // density
        for(let i=0;i<count;i++){
            particles.push({
                x: Math.random()*w,
                y: Math.random()*h,
                r: 0.6+Math.random()*2.6,
                vx: (Math.random()-0.5)*0.2,
                vy: -0.05 - Math.random()*0.25,
                hue: 180 + Math.random()*120
            });
        }
    }

    function drawParticles(){
        if(!ctx) return;
        ctx.clearRect(0,0,w,h);
        particles.forEach(p=>{
            p.x += p.vx;
            p.y += p.vy;
            if(p.y < -10) { p.y = h + 10; p.x = Math.random()*w }
            if(p.x < -20) p.x = w + 20;
            if(p.x > w + 20) p.x = -20;
            const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*8);
            const colorA = `hsla(${p.hue},90%,60%,0.08)`;
            const colorB = `hsla(${p.hue+30},90%,55%,0.012)`;
            g.addColorStop(0,colorA);
            g.addColorStop(1,colorB);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
            ctx.fill();
        });
    }

    // Parallax effect for hero bg
    function onScroll(){
        const hero = document.getElementById('hero');
        if(!hero || !heroBg) return;
        const rect = hero.getBoundingClientRect();
        const offset = Math.max(-rect.top,0);
        // up to 24px translate for parallax feel
        heroBg.style.transform = `translateY(${offset*0.085}px) scale(1.02)`;
    }

    // Simple FPS counter updater
    let lastTime = performance.now();
    let frames = 0;
    function fpsTick(){
        frames++;
        const now = performance.now();
        if(now - lastTime >= 1000){
            const el = document.getElementById('hud-fps');
            if(el) el.textContent = frames;
            frames = 0; lastTime = now;
        }
        requestAnimationFrame(fpsTick);
    }

    // THREE.js enhanced background (grid + particles) — uses CDN if available
    function initThree(container){
        if(typeof THREE === 'undefined') return null;
        const scene = new THREE.Scene();
        const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        container.appendChild(renderer.domElement);

        const camera = new THREE.PerspectiveCamera(50, container.clientWidth/container.clientHeight, 0.1, 2000);
        camera.position.set(0, 0, 400);

        // Ambient fog-like light
        const ambient = new THREE.AmbientLight(0xffffff, 0.15);
        scene.add(ambient);

        // Grid lines (wireframe plane)
        const grid = new THREE.Group();
        const gridMat = new THREE.LineBasicMaterial({color:0x00f0ff, transparent:true, opacity:0.06});
        const size = 1600;
        const step = 120;
        for(let i=-size;i<=size;i+=step){
            const geomH = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-size,i,0), new THREE.Vector3(size,i,0)]);
            const geomV = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(i,-size,0), new THREE.Vector3(i,size,0)]);
            grid.add(new THREE.Line(geomH, gridMat));
            grid.add(new THREE.Line(geomV, gridMat));
        }
        grid.rotation.x = -Math.PI/2.8;
        grid.position.z = -200;
        scene.add(grid);

        // Points cloud
        const particleCount = 1200;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        for(let i=0;i<particleCount;i++){
            const i3 = i*3;
            positions[i3] = (Math.random()-0.5)*1200;
            positions[i3+1] = (Math.random()-0.5)*400;
            positions[i3+2] = (Math.random()-0.5)*1200 - 400;
            const hue = 0.6 + Math.random()*0.4;
            colors[i3] = hue;
            colors[i3+1] = 0.6;
            colors[i3+2] = 1.0;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const material = new THREE.PointsMaterial({size:4, vertexColors:false, color:0xa6fff8, transparent:true, opacity:0.12});
        const points = new THREE.Points(geometry, material);
        scene.add(points);

        // Animation
        function onResize(){
            renderer.setSize(container.clientWidth, container.clientHeight);
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
        }

        window.addEventListener('resize', onResize);

        let t = 0;
        function animate(){
            t += 0.002;
            grid.rotation.z = t*0.06;
            points.rotation.y = t*0.04;
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }
        animate();
        return {scene, camera, renderer, points, grid};
    }

    // Hook canvas and start everything
    function start(){
        // Canvas fallback
        if(canvas){
            ctx = canvas.getContext('2d');
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas);
            (function loop(){ drawParticles(); requestAnimationFrame(loop); })();
        }

        // init FPS
        fpsTick();

        // Parallax
        window.addEventListener('scroll', onScroll, {passive:true});
        onScroll();

        // Try to initialize three.js if library is loaded
        const glContainer = document.getElementById('gl-container');
        if(glContainer){
            // Load three.js dynamically if not present
            if(typeof THREE === 'undefined'){
                const s = document.createElement('script');
                s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r152/three.min.js';
                s.onload = ()=> initThree(glContainer);
                document.head.appendChild(s);
            } else {
                initThree(glContainer);
            }
        }

        // CTA interactions
        const pre = document.getElementById('preorder-cta');
        const primary = document.getElementById('primary-cta');
        [pre, primary].forEach(btn=>{
            if(!btn) return;
            btn.addEventListener('click', ()=>{
                btn.classList.add('clicked');
                setTimeout(()=>btn.classList.remove('clicked'),600);
            });
        });

        // Timeline horizontal drag scroll UX
        const timeline = document.getElementById('timeline-horizontal');
        if(timeline){
            let isDown=false,startX,scrollLeft;
            timeline.addEventListener('mousedown', (e)=>{ isDown=true; timeline.classList.add('dragging'); startX=e.pageX - timeline.offsetLeft; scrollLeft=timeline.scrollLeft; });
            timeline.addEventListener('mouseleave', ()=>{ isDown=false; timeline.classList.remove('dragging'); });
            timeline.addEventListener('mouseup', ()=>{ isDown=false; timeline.classList.remove('dragging'); });
            timeline.addEventListener('mousemove', (e)=>{ if(!isDown) return; e.preventDefault(); const x=e.pageX - timeline.offsetLeft; const walk=(x-startX)*1.6; timeline.scrollLeft = scrollLeft - walk; });
        }
    }

    // Initialize when DOM ready
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

})();
