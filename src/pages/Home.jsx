
import React, { useEffect, useState, useRef } from 'react';
import { ChevronRight, Terminal, Layers, Globe2 } from 'lucide-react';

function Home() {

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [rotation, setRotation] = useState({ x: -20, y: -45 }); // Starts at a nice viewing angle
  
  // Dragging state
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState(true);
  
  const requestRef = useRef();
  const autoRotateRef = useRef(true);
  const isDraggingRef = useRef(false);

  // Sync refs with state
  useEffect(() => {
    autoRotateRef.current = autoRotate;
    isDraggingRef.current = isDragging;
  }, [autoRotate, isDragging]);

  // Global mouse interaction (handles subtle tilt + drag rotation)
  const handleGlobalMouseMove = (e) => {
    if (!isDragging) {
      // Subtle tilt when NOT dragging
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    } else {
      // Drag rotation
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;
      
      setRotation(prev => ({
        x: prev.x - deltaY * 0.5,
        y: prev.y + deltaX * 0.5
      }));
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleGlobalMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      // Resume auto rotation after 3 seconds of inactivity
      setTimeout(() => {
        setAutoRotate(true);
      }, 3000);
    }
  };

  const handleCubeMouseDown = (e) => {
    setIsDragging(true);
    setAutoRotate(false); // Pause auto rotation while dragging
    setDragStart({ x: e.clientX, y: e.clientY });
    e.preventDefault(); // Prevent text selection
  };

  // Scroll interaction
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Continuous rotation
  useEffect(() => {
    const animate = () => {
      if (autoRotateRef.current && !isDraggingRef.current) {
        setRotation(prev => ({
          x: prev.x + 0.2,
          y: prev.y + 0.3
        }));
      }
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  // Combine rotations: Scroll adds to rotation.y, Mouse adds tilt if not dragging
  const cubeRotateX = rotation.x + (!isDragging ? mousePos.y * -20 : 0);
  const cubeRotateY = rotation.y + (!isDragging ? mousePos.x * 20 : 0) + scrollY * 0.1;
  const cubeTranslateZ = scrollY > 300 ? 300 - scrollY : 0;

  // Particles
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDuration: `${Math.random() * 10 + 10}s`,
    animationDelay: `${Math.random() * 5}s`,
  }));

  return (
    
    <div 
      className="min-h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-cyan-500/30" 
      onMouseMove={handleGlobalMouseMove}
      onMouseUp={handleGlobalMouseUp}
      onMouseLeave={handleGlobalMouseUp}
    >
      
      {/* Background Particles & Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/30 blur-[120px] rounded-full mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/30 blur-[120px] rounded-full mix-blend-screen"></div>
        
        {particles.map((p) => (
          <div 
            key={p.id}
            className="absolute w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: p.left,
              top: p.top,
              animationDuration: p.animationDuration,
              animationDelay: p.animationDelay,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-[90vh] px-6 lg:px-16 container mx-auto gap-12 pt-20 lg:pt-0">
        
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left space-y-8 max-w-2xl pointer-events-none lg:pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            Empowering the Next Generation
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Welcome to the <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500">Future</span> of Web Development
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed font-light">
            Learn, Build, and Grow as a Student Developer. Master the modern stack through interactive experiences and beautiful design.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 pointer-events-auto">
            <button className="w-full sm:w-auto px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2 cursor-pointer">
              Get Started <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-lg border border-white/10 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer">
              Explore Courses
            </button>
          </div>
        </div>

        {/* 3D Cube Container */}
        <div className="flex-1 flex justify-center items-center perspective-1200 h-125 w-full mt-10 lg:mt-0">
          <div 
            className="relative w-64 h-64 transform-style-3d cursor-grab active:cursor-grabbing"
            style={{
              transform: `translateZ(${cubeTranslateZ}px) rotateX(${cubeRotateX}deg) rotateY(${cubeRotateY}deg)`,
              transition: isDragging ? 'none' : 'transform 0.1s ease-out'
            }}
            onMouseDown={handleCubeMouseDown}
          >
            {/* Front: React */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md border-2 border-cyan-500/40 rounded-xl shadow-[0_0_30px_rgba(6,182,212,0.2)] select-none"
                 style={{ transform: 'translateZ(128px)' }}>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" className="w-20 h-20 mb-3 pointer-events-none drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]" alt="React" />
              <span className="text-cyan-400 text-2xl font-black tracking-wider">React</span>
            </div>
            
            {/* Back: Tailwind */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md border-2 border-sky-400/40 rounded-xl shadow-[0_0_30px_rgba(56,189,248,0.2)] select-none"
                 style={{ transform: 'rotateY(180deg) translateZ(128px)' }}>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" className="w-20 h-20 mb-3 pointer-events-none drop-shadow-[0_0_15px_rgba(56,189,248,0.4)]" alt="Tailwind" />
              <span className="text-sky-400 text-2xl font-black tracking-wider">Tailwind</span>
            </div>

            {/* Right: JavaScript */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md border-2 border-yellow-400/40 rounded-xl shadow-[0_0_30px_rgba(250,204,21,0.2)] select-none"
                 style={{ transform: 'rotateY(90deg) translateZ(128px)' }}>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" className="w-20 h-20 mb-3 pointer-events-none drop-shadow-[0_0_15px_rgba(250,204,21,0.4)] rounded-lg" alt="JavaScript" />
              <span className="text-yellow-400 text-2xl font-black tracking-wider">JavaScript</span>
            </div>

            {/* Left: Python */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md border-2 border-blue-500/40 rounded-xl shadow-[0_0_30px_rgba(59,130,246,0.2)] select-none"
                 style={{ transform: 'rotateY(-90deg) translateZ(128px)' }}>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" className="w-20 h-20 mb-3 pointer-events-none drop-shadow-[0_0_15px_rgba(59,130,246,0.4)]" alt="Python" />
              <span className="text-blue-500 text-2xl font-black tracking-wider">Python</span>
            </div>

            {/* Top: HTML */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md border-2 border-orange-500/40 rounded-xl shadow-[0_0_30px_rgba(249,115,22,0.2)] select-none"
                 style={{ transform: 'rotateX(90deg) translateZ(128px)' }}>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" className="w-20 h-20 mb-3 pointer-events-none drop-shadow-[0_0_15px_rgba(249,115,22,0.4)]" alt="HTML5" />
              <span className="text-orange-500 text-2xl font-black tracking-wider">HTML</span>
            </div>

            {/* Bottom: CSS */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md border-2 border-blue-400/40 rounded-xl shadow-[0_0_30px_rgba(96,165,250,0.2)] select-none"
                 style={{ transform: 'rotateX(-90deg) translateZ(128px)' }}>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" className="w-20 h-20 mb-3 pointer-events-none drop-shadow-[0_0_15px_rgba(96,165,250,0.4)]" alt="CSS3" />
              <span className="text-blue-400 text-2xl font-black tracking-wider">CSS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="relative z-10 bg-slate-900/40 border-t border-white/5 py-24">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Discover Your Path</h2>
            <p className="text-slate-400 text-lg">Master the tools and technologies that power the modern web. Choose a path that fits your goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Path 1 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300 group">
              <div className="w-14 h-14 bg-cyan-500/10 text-cyan-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Globe2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Frontend Mastery</h3>
              <p className="text-slate-400 leading-relaxed mb-6">Build beautiful, responsive, and interactive user interfaces using HTML, CSS, React, and modern styling frameworks.</p>
              <a href="#" className="inline-flex items-center text-cyan-400 font-semibold hover:text-cyan-300 transition-colors">
                Explore Frontend <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            {/* Path 2 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Terminal className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Backend Engineering</h3>
              <p className="text-slate-400 leading-relaxed mb-6">Design scalable APIs, manage databases, and handle server-side logic using Node.js, Python, or Java.</p>
              <a href="#" className="inline-flex items-center text-blue-400 font-semibold hover:text-blue-300 transition-colors">
                Explore Backend <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            {/* Path 3 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 group">
              <div className="w-14 h-14 bg-purple-500/10 text-purple-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Layers className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Full-Stack Development</h3>
              <p className="text-slate-400 leading-relaxed mb-6">Connect the dots between the frontend and backend to become a versatile, end-to-end web developer.</p>
              <a href="#" className="inline-flex items-center text-purple-400 font-semibold hover:text-purple-300 transition-colors">
                Explore Full-Stack <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Global CSS for the 3D cube */}
      <style dangerouslySetInnerHTML={{__html: `
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .perspective-1200 {
          perspective: 1200px;
        }
      `}} />
    </div>
  );
}

export default Home;

