import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import AvatarCompanion from './components/AvatarCompanion';
import ChatAssistant from './components/ChatAssistant';
import CustomCursor from './components/CustomCursor';
import ThemeToggle from './components/ThemeToggle';
import KonamiCode from './components/KonamiCode';

// Componente de partículas flotantes global
const FloatingParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      pointerEvents: 'none',
      zIndex: 0
    }}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.3)',
            boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)'
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Konami Code Easter Egg */}
      <KonamiCode />

      {/* Background dinámico fijo para toda la página */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        overflow: 'hidden'
      }}>
        {/* Gradiente base */}
        <div className="background-gradient" />

        {/* Gradiente rotatorio */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle at 30% 50%, rgba(100, 100, 255, 0.15) 0%, transparent 50%)',
          animation: 'rotate 20s linear infinite'
        }} />

        {/* Orbe animado 1 */}
        <motion.div
          style={{
            position: 'absolute',
            top: '10%',
            right: '10%',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Orbe animado 2 */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '20%',
            left: '5%',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(150, 150, 255, 0.15) 0%, transparent 70%)',
            filter: 'blur(50px)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Orbe animado 3 - centro */}
        <motion.div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(200, 200, 255, 0.08) 0%, transparent 70%)',
            filter: 'blur(80px)'
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Grid de fondo sutil */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          opacity: 0.5
        }} />

        {/* Partículas flotantes */}
        <FloatingParticles />
      </div>

      {/* Avatar Companion */}
      <AvatarCompanion onChatToggle={() => setIsChatOpen(true)} />

      {/* Chat Assistant */}
      <ChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: '1.5rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        background: scrolled ? 'rgba(5, 5, 5, 0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none'
      }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem', letterSpacing: '0.05em' }}>UPE.</div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#stats" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Stats</a>
          <a href="#skills" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Skills</a>
          <a href="#experience" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Experiencia</a>
          <a href="#projects" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Proyectos</a>
          <a href="#certifications" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Certificaciones</a>
          <a href="#testimonials" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Testimonios</a>
          <a href="#contact" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Contacto</a>
        </div>
      </nav>

      {/* Main Sections */}
      <main>
        <Hero />
        <Stats />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer */}
      <footer style={{
        padding: '2rem',
        textAlign: 'center',
        borderTop: '1px solid var(--border)',
        color: 'var(--text-secondary)',
        fontSize: '0.8rem',
        position: 'relative',
        zIndex: 1
      }}>
        © {new Date().getFullYear()} Uriel Palomares Elias. Todos los derechos reservados.
      </footer>
    </div>
  );
}

export default App;
