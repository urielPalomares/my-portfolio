import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState } from 'react';

const projects = [
    {
        title: "E-Commerce Platform",
        description: "Plataforma completa con pasarela de pagos, gestión de inventario en tiempo real y analytics avanzados",
        tags: ["React", "Node.js", "Stripe", "Redis"],
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        accentColor: "#667eea",
        year: "2024",
        pattern: "🛒💳📦🔔"
    },
    {
        title: "AI Content Studio",
        description: "Generador de contenido impulsado por IA con procesamiento de lenguaje natural y múltiples formatos",
        tags: ["Python", "TensorFlow", "React", "FastAPI"],
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        accentColor: "#f093fb",
        year: "2024",
        pattern: "🤖✨📝💡"
    },
    {
        title: "Real-Time Analytics",
        description: "Dashboard interactivo con visualización de datos en tiempo real y reportes automatizados",
        tags: ["React", "D3.js", "WebSocket", "PostgreSQL"],
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        accentColor: "#4facfe",
        year: "2024",
        pattern: "📊📈💹🎯"
    },
    {
        title: "Social Hub",
        description: "Red social con mensajería instantánea, stories, live streaming y sistema de notificaciones",
        tags: ["React Native", "Node.js", "MongoDB", "AWS"],
        gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        accentColor: "#43e97b",
        year: "2023",
        pattern: "💬📱🎥🌐"
    },
    {
        title: "Cloud Infrastructure",
        description: "Gateway para microservicios con Kubernetes, load balancing y monitoreo automatizado",
        tags: ["Docker", "K8s", "GraphQL", "Terraform"],
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        accentColor: "#fa709a",
        year: "2024",
        pattern: "☁️🔧⚡🚀"
    },
    {
        title: "Task Flow Manager",
        description: "Sistema de productividad con colaboración en tiempo real, automatizaciones y integraciones",
        tags: ["Vue.js", "Express", "Socket.io", "Redis"],
        gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
        accentColor: "#30cfd0",
        year: "2023",
        pattern: "✅📋⚙️🔄"
    }
];

const ProjectCard3D = ({ project, index }) => {
    const [isHovered, setIsHovered] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        setIsHovered(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                perspective: '1000px',
                height: '100%'
            }}
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                    position: 'relative',
                    height: '100%',
                    borderRadius: '24px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.06))',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    boxShadow: isHovered
                        ? `0 30px 60px ${project.accentColor}40, 0 0 0 1px ${project.accentColor}30`
                        : '0 10px 30px rgba(0, 0, 0, 0.3)',
                    transition: 'box-shadow 0.3s ease'
                }}
                whileHover={{ scale: 1.02 }}
            >
                {/* Gradient Background con patrón */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '140px',
                    background: project.gradient,
                    opacity: isHovered ? 1 : 0.9,
                    transition: 'opacity 0.3s ease'
                }}>
                    {/* Patrón de emojis flotantes */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        fontSize: '2rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                        opacity: 0.2,
                        userSelect: 'none'
                    }}>
                        {project.pattern.split('').map((emoji, i) => (
                            <motion.span
                                key={i}
                                animate={{
                                    y: [0, -10, 0],
                                    rotate: [0, 5, -5, 0]
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: i * 0.2
                                }}
                            >
                                {emoji}
                            </motion.span>
                        ))}
                    </div>

                    {/* Año badge */}
                    <div style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        padding: '0.4rem 0.8rem',
                        borderRadius: '15px',
                        background: 'rgba(255, 255, 255, 0.95)',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: project.accentColor,
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        {project.year}
                    </div>
                </div>

                {/* Contenido principal */}
                <div style={{
                    position: 'relative',
                    marginTop: '140px',
                    padding: '1.5rem',
                    zIndex: 1
                }}>
                    {/* Título */}
                    <h3 style={{
                        fontSize: '1.4rem',
                        fontWeight: '700',
                        marginBottom: '1rem',
                        background: `linear-gradient(135deg, #fff, ${project.accentColor})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        {project.title}
                    </h3>

                    {/* Descripción */}
                    <p style={{
                        fontSize: '0.9rem',
                        lineHeight: '1.6',
                        color: 'rgba(255, 255, 255, 0.8)',
                        marginBottom: '1.5rem',
                        minHeight: '60px'
                    }}>
                        {project.description}
                    </p>

                    {/* Tags */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                        marginBottom: '1.5rem'
                    }}>
                        {project.tags.map((tag, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 + i * 0.05 }}
                                whileHover={{ scale: 1.1, y: -2 }}
                                style={{
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '10px',
                                    background: `${project.accentColor}20`,
                                    border: `1px solid ${project.accentColor}40`,
                                    fontSize: '0.75rem',
                                    fontWeight: '600',
                                    color: project.accentColor,
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                {tag}
                            </motion.span>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '0.75rem'
                    }}>
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: `0 8px 20px ${project.accentColor}60` }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                border: 'none',
                                background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor}dd)`,
                                color: '#fff',
                                fontSize: '0.9rem',
                                fontWeight: '700',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}
                            onClick={() => alert('Demo próximamente!')}
                        >
                            <span>🚀</span>
                            <span>Ver Demo</span>
                        </motion.button>

                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                background: `${project.accentColor}20`,
                                borderColor: project.accentColor
                            }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                border: '2px solid rgba(255, 255, 255, 0.2)',
                                background: 'rgba(255, 255, 255, 0.05)',
                                color: '#fff',
                                fontSize: '0.9rem',
                                fontWeight: '700',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}
                            onClick={() => alert('Código próximamente!')}
                        >
                            <span>💻</span>
                            <span>Código</span>
                        </motion.button>
                    </div>
                </div>

                {/* Efecto de luz en hover */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: `radial-gradient(circle at ${x.get() + 50}% ${y.get() + 50}%, ${project.accentColor}20, transparent 60%)`,
                        pointerEvents: 'none',
                        transition: 'opacity 0.3s ease'
                    }}
                />

                {/* Borde brillante animado */}
                <motion.div
                    animate={{
                        rotate: 360
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        inset: '-2px',
                        borderRadius: '24px',
                        background: `conic-gradient(from 0deg, transparent, ${project.accentColor}, transparent)`,
                        opacity: isHovered ? 0.5 : 0,
                        transition: 'opacity 0.3s ease',
                        pointerEvents: 'none',
                        zIndex: -1
                    }}
                />
            </motion.div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section className="section container" id="projects" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Fondo decorativo */}
            <div style={{
                position: 'absolute',
                top: '10%',
                right: '-10%',
                width: '500px',
                height: '500px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(100, 150, 255, 0.1), transparent)',
                filter: 'blur(80px)',
                pointerEvents: 'none'
            }} />

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", duration: 0.8 }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.6rem 1.5rem',
                            background: 'linear-gradient(135deg, rgba(100, 150, 255, 0.2), rgba(100, 150, 255, 0.1))',
                            border: '2px solid rgba(100, 150, 255, 0.4)',
                            borderRadius: '50px',
                            marginBottom: '2rem',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 8px 32px rgba(100, 150, 255, 0.3)'
                        }}
                    >
                        <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            style={{ fontSize: '1.5rem' }}
                        >
                            💼
                        </motion.span>
                        <span style={{
                            fontSize: '0.9rem',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            background: 'linear-gradient(135deg, #fff, rgba(150, 180, 255, 1))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>
                            Portafolio Destacado
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        style={{
                            fontSize: 'clamp(2rem, 5vw, 3rem)',
                            fontWeight: '800',
                            marginBottom: '1.5rem',
                            background: 'linear-gradient(135deg, #fff 0%, rgba(150, 180, 255, 1) 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            lineHeight: '1.2'
                        }}
                    >
                        Proyectos que Marcan<br />la Diferencia
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        style={{
                            fontSize: '1.05rem',
                            color: 'rgba(255, 255, 255, 0.7)',
                            maxWidth: '700px',
                            margin: '0 auto',
                            lineHeight: '1.8'
                        }}
                    >
                        Soluciones innovadoras que combinan tecnología de vanguardia con diseño excepcional
                    </motion.p>
                </div>

                {/* Grid de proyectos con efecto 3D */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: '2rem',
                    marginBottom: '3rem'
                }}>
                    {projects.map((project, index) => (
                        <ProjectCard3D key={index} project={project} index={index} />
                    ))}
                </div>

                {/* CTA Final */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    style={{
                        textAlign: 'center',
                        padding: '3rem 2rem',
                        borderRadius: '30px',
                        background: 'linear-gradient(135deg, rgba(100, 150, 255, 0.15), rgba(100, 150, 255, 0.05))',
                        border: '2px solid rgba(100, 150, 255, 0.3)',
                        backdropFilter: 'blur(20px)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {/* Partículas decorativas */}
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            style={{
                                position: 'absolute',
                                width: '100px',
                                height: '100px',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(100, 150, 255, 0.3), transparent)',
                                filter: 'blur(20px)',
                                left: `${i * 20}%`,
                                top: `${i % 2 === 0 ? '20%' : '80%'}`,
                            }}
                            animate={{
                                y: [0, -20, 0],
                                opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.4
                            }}
                        />
                    ))}

                    <h3 style={{
                        fontSize: '2rem',
                        fontWeight: '700',
                        marginBottom: '1rem',
                        position: 'relative',
                        zIndex: 1
                    }}>
                        ¿Listo para crear algo único?
                    </h3>

                    <p style={{
                        fontSize: '1.05rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        marginBottom: '2rem',
                        position: 'relative',
                        zIndex: 1
                    }}>
                        Transformemos tu visión en realidad con tecnología de última generación
                    </p>

                    <motion.a
                        href="#contact"
                        whileHover={{
                            scale: 1.05,
                            boxShadow: '0 20px 60px rgba(100, 150, 255, 0.5)'
                        }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '1.2rem 2.5rem',
                            borderRadius: '50px',
                            background: 'linear-gradient(135deg, #5588ff, #6495ff)',
                            color: '#fff',
                            fontSize: '1rem',
                            fontWeight: '700',
                            textDecoration: 'none',
                            boxShadow: '0 15px 40px rgba(100, 150, 255, 0.4)',
                            position: 'relative',
                            zIndex: 1,
                            overflow: 'hidden',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <motion.span
                            animate={{ rotate: [0, 20, -20, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            style={{ fontSize: '1.3rem' }}
                        >
                            🚀
                        </motion.span>
                        <span>Iniciar Proyecto</span>
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            →
                        </motion.span>
                    </motion.a>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Projects;
