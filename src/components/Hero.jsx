import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const Hero = () => {

  const roles = ["Full Stack Developer", "Software Engineer", "Problem Solver", "Tech Enthusiast"];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '4rem 2rem'
      }}
    >
      {/* Fondo Animado con Orbes */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden'
      }}>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              width: `${Math.random() * 300 + 50}px`,
              height: `${Math.random() * 300 + 50}px`,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 150}, 255, ${Math.random() * 0.15 + 0.05}), transparent)`,
              filter: 'blur(40px)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              scale: [1, Math.random() * 0.5 + 1, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Grid de fondo */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(100, 150, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(100, 150, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        opacity: 0.3,
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'center'
        }}>
          {/* Columna Izquierda - Contenido Principal */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Saludo */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-secondary)',
                marginBottom: '0.5rem',
                fontWeight: '500',
                letterSpacing: '0.05em'
              }}
            >
              👋 Hola, soy
            </motion.p>

            {/* Nombre Grande */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{
                fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                fontWeight: '800',
                lineHeight: '1.1',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #fff 0%, rgba(150, 180, 255, 1) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Uriel Palomares
            </motion.h1>

            {/* Rol Rotatorio */}
            <motion.div
              style={{
                height: '60px',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <motion.h2
                key={currentRole}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                style={{
                  fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                  fontWeight: '700',
                  color: 'rgba(100, 150, 255, 1)',
                  textShadow: '0 0 30px rgba(100, 150, 255, 0.5)'
                }}
              >
                {roles[currentRole]}
              </motion.h2>
            </motion.div>

            {/* Descripción */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{
                fontSize: '1.15rem',
                lineHeight: '1.8',
                color: 'var(--text-secondary)',
                maxWidth: '600px',
                marginBottom: '2.5rem'
              }}
            >
              Ingeniero en Sistemas apasionado por crear{' '}
              <strong style={{ color: 'rgba(150, 180, 255, 1)' }}>
                experiencias digitales excepcionales
              </strong>
              . Transformo ideas complejas en soluciones elegantes mediante código limpio y eficiente.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              style={{
                display: 'flex',
                gap: '2rem',
                marginBottom: '3rem',
                flexWrap: 'wrap'
              }}
            >
              {[
                { number: "3+", label: "Años Experiencia" },
                { number: "20+", label: "Proyectos" },
                { number: "15+", label: "Tecnologías" }
              ].map((stat, index) => (
                <div key={index}>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                    style={{
                      fontSize: '2rem',
                      fontWeight: '800',
                      background: 'linear-gradient(135deg, #fff, rgba(150, 180, 255, 1))',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}
                  >
                    {stat.number}
                  </motion.div>
                  <div style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    marginTop: '0.25rem'
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Botones de Acción */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap'
              }}
            >
              {/* Botón Principal */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(100, 150, 255, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: 'linear-gradient(135deg, #5588ff, #6495ff)',
                  color: '#fff',
                  padding: '1.2rem 2.5rem',
                  borderRadius: '50px',
                  fontSize: '1rem',
                  fontWeight: '700',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  border: 'none',
                  boxShadow: '0 10px 30px rgba(100, 150, 255, 0.3)',
                  textDecoration: 'none',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <motion.span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  }}
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <span style={{ position: 'relative', zIndex: 1 }}>📧</span>
                <span style={{ position: 'relative', zIndex: 1 }}>Hablemos</span>
              </motion.a>

              {/* Botón Secundario */}
              <motion.a
                href="#"
                onClick={(e) => { e.preventDefault(); alert('CV disponible próximamente! 📄'); }}
                whileHover={{
                  scale: 1.05,
                  borderColor: 'rgba(100, 150, 255, 0.8)',
                  background: 'rgba(100, 150, 255, 0.1)'
                }}
                whileTap={{ scale: 0.95 }}
                style={{
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  color: '#fff',
                  padding: '1.2rem 2.5rem',
                  borderRadius: '50px',
                  fontSize: '1rem',
                  fontWeight: '700',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                <span>📥</span>
                <span>Descargar CV</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Columna Derecha - Visual Interactivo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              position: 'relative',
              height: '600px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {/* Círculo Principal */}
            <motion.div
              style={{
                position: 'relative',
                width: '450px',
                height: '450px',
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Anillos Orbitales */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  style={{
                    position: 'absolute',
                    inset: `${i * 30}px`,
                    border: '2px solid rgba(100, 150, 255, 0.3)',
                    borderRadius: '50%',
                    transform: `translateZ(${i * 20}px)`
                  }}
                  animate={{
                    rotate: 360,
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    rotate: { duration: 20 + i * 5, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }
                  }}
                />
              ))}

              {/* Centro Brillante */}
              <motion.div
                style={{
                  position: 'absolute',
                  inset: '100px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(100, 150, 255, 0.4), rgba(100, 150, 255, 0.1), transparent)',
                  boxShadow: '0 0 100px rgba(100, 150, 255, 0.5), inset 0 0 60px rgba(100, 150, 255, 0.3)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(100, 150, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: 'translateZ(50px)'
                }}
                animate={{
                  boxShadow: [
                    '0 0 100px rgba(100, 150, 255, 0.5)',
                    '0 0 150px rgba(100, 150, 255, 0.8)',
                    '0 0 100px rgba(100, 150, 255, 0.5)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: '3rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          zIndex: 2
        }}
      >
        <span style={{
          fontSize: '0.75rem',
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em'
        }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            width: '24px',
            height: '36px',
            border: '2px solid rgba(100, 150, 255, 0.5)',
            borderRadius: '12px',
            position: 'relative'
          }}
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              width: '4px',
              height: '8px',
              background: 'rgba(100, 150, 255, 1)',
              borderRadius: '2px',
              position: 'absolute',
              left: '50%',
              top: '6px',
              transform: 'translateX(-50%)'
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
