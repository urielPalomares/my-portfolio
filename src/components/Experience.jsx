import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { experiences } from '../data/experienceData';

const ExperienceCard = ({ experience, index }) => {
    const cardRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    const isLeft = index % 2 === 0;

    return (
        <motion.div
            ref={cardRef}
            style={{
                opacity,
                display: 'flex',
                justifyContent: isLeft ? 'flex-start' : 'flex-end',
                marginBottom: '4rem',
                position: 'relative'
            }}
        >
            <motion.div
                initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{
                    scale: 1.05,
                    rotateY: isLeft ? 5 : -5,
                    transition: { duration: 0.3 }
                }}
                style={{
                    width: '100%',
                    maxWidth: '500px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    padding: '2rem',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                    transformStyle: 'preserve-3d',
                    perspective: '1000px'
                }}
            >
                {/* Gradient overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: experience.gradient,
                    boxShadow: `0 0 20px ${experience.gradient}`
                }} />

                {/* Icon badge */}
                <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        position: 'absolute',
                        top: '-20px',
                        right: '30px',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: experience.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
                        border: '3px solid var(--bg-color)'
                    }}
                >
                    {experience.icon}
                </motion.div>

                {/* Content */}
                <div style={{ marginTop: '1rem' }}>
                    <div style={{
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '0.5rem',
                        fontWeight: '600'
                    }}>
                        {experience.period}
                    </div>

                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        marginBottom: '0.5rem',
                        background: experience.gradient,
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        {experience.title}
                    </h3>

                    <div style={{
                        fontSize: '1.1rem',
                        color: 'var(--text-primary)',
                        marginBottom: '1rem',
                        fontWeight: '600'
                    }}>
                        {experience.company}
                    </div>

                    <p style={{
                        color: 'var(--text-secondary)',
                        lineHeight: '1.6',
                        marginBottom: '1.5rem'
                    }}>
                        {experience.description}
                    </p>

                    {/* Technologies */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.5rem'
                    }}>
                        {experience.technologies.map((tech, idx) => (
                            <motion.span
                                key={idx}
                                whileHover={{ scale: 1.1 }}
                                style={{
                                    padding: '0.4rem 0.8rem',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    borderRadius: '8px',
                                    fontSize: '0.85rem',
                                    color: 'var(--text-primary)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    fontWeight: '500'
                                }}
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* Animated particles */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    pointerEvents: 'none',
                    overflow: 'hidden'
                }}>
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            style={{
                                position: 'absolute',
                                width: '3px',
                                height: '3px',
                                borderRadius: '50%',
                                background: 'rgba(255, 255, 255, 0.5)',
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`
                            }}
                            animate={{
                                y: [0, -20, 0],
                                opacity: [0, 1, 0],
                                scale: [0, 1.5, 0]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.4
                            }}
                        />
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

const Experience = () => {
    const containerRef = useRef(null);

    return (
        <section
            ref={containerRef}
            className="section container"
            id="experience"
            style={{
                padding: '8rem 2rem',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="heading-lg" style={{
                    textAlign: 'center',
                    marginBottom: '5rem'
                }}>
                    Mi Trayectoria
                </h2>

                {/* Timeline line */}
                <div style={{
                    position: 'absolute',
                    left: '50%',
                    top: '200px',
                    bottom: '100px',
                    width: '2px',
                    background: 'linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                    transform: 'translateX(-50%)',
                    zIndex: 0
                }} />

                {/* Timeline dots */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                    {experiences.map((experience, index) => (
                        <div key={experience.id} style={{ position: 'relative' }}>
                            {/* Center dot */}
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                style={{
                                    position: 'absolute',
                                    left: '50%',
                                    top: '50px',
                                    width: '20px',
                                    height: '20px',
                                    borderRadius: '50%',
                                    background: experience.gradient,
                                    transform: 'translateX(-50%)',
                                    boxShadow: `0 0 20px ${experience.gradient}`,
                                    border: '3px solid var(--bg-color)',
                                    zIndex: 2
                                }}
                            >
                                <motion.div
                                    animate={{
                                        scale: [1, 1.5, 1],
                                        opacity: [0.5, 0, 0.5]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity
                                    }}
                                    style={{
                                        position: 'absolute',
                                        top: '50%',
                                        left: '50%',
                                        width: '100%',
                                        height: '100%',
                                        borderRadius: '50%',
                                        background: experience.gradient,
                                        transform: 'translate(-50%, -50%)'
                                    }}
                                />
                            </motion.div>

                            <ExperienceCard experience={experience} index={index} />
                        </div>
                    ))}
                </div>

                {/* Bottom text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    style={{
                        textAlign: 'center',
                        marginTop: '4rem',
                        color: 'var(--text-secondary)',
                        fontSize: '1rem'
                    }}
                >
                    Cada experiencia me ha llevado más cerca de la excelencia 🚀
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Experience;
