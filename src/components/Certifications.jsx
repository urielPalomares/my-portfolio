import { motion } from 'framer-motion';
import { useState } from 'react';
import { certifications, categories } from '../data/certificationsData';

const Certifications = () => {
    const [selectedCategory, setSelectedCategory] = useState('Todos');

    const filteredCertifications = selectedCategory === 'Todos'
        ? certifications
        : certifications.filter(cert => cert.category === selectedCategory);

    return (
        <section className="section container" id="certifications" style={{
            padding: '8rem 2rem',
            position: 'relative'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="heading-lg" style={{
                    textAlign: 'center',
                    marginBottom: '2rem'
                }}>
                    Certificaciones
                </h2>

                <p style={{
                    textAlign: 'center',
                    color: 'var(--text-secondary)',
                    marginBottom: '3rem',
                    fontSize: '1.1rem'
                }}>
                    Certificaciones que validan mi experiencia y conocimiento
                </p>

                {/* Category filters */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '1rem',
                    marginBottom: '4rem'
                }}>
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '0.75rem 1.5rem',
                                borderRadius: '25px',
                                background: selectedCategory === category
                                    ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))'
                                    : 'rgba(255, 255, 255, 0.05)',
                                border: selectedCategory === category
                                    ? '2px solid rgba(255, 255, 255, 0.3)'
                                    : '1px solid rgba(255, 255, 255, 0.1)',
                                color: selectedCategory === category
                                    ? 'var(--text-primary)'
                                    : 'var(--text-secondary)',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                cursor: 'pointer',
                                backdropFilter: 'blur(10px)',
                                transition: 'all 0.3s ease',
                                boxShadow: selectedCategory === category
                                    ? '0 4px 20px rgba(255, 255, 255, 0.2)'
                                    : 'none'
                            }}
                        >
                            {category}
                        </motion.button>
                    ))}
                </div>

                {/* Certifications grid */}
                <motion.div
                    layout
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '2rem',
                        maxWidth: '1200px',
                        margin: '0 auto'
                    }}
                >
                    {filteredCertifications.map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{
                                y: -10,
                                rotateY: 5,
                                transition: { duration: 0.3 }
                            }}
                            style={{
                                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '20px',
                                border: '1px solid rgba(255, 255, 255, 0.15)',
                                padding: '2rem',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                                transformStyle: 'preserve-3d',
                                perspective: '1000px'
                            }}
                        >
                            {/* Top gradient bar */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '4px',
                                background: cert.gradient
                            }} />

                            {/* Badge icon */}
                            <motion.div
                                whileHover={{ rotate: 360, scale: 1.2 }}
                                transition={{ duration: 0.6 }}
                                style={{
                                    fontSize: '3rem',
                                    marginBottom: '1rem',
                                    textAlign: 'center',
                                    filter: `drop-shadow(0 0 10px ${cert.gradient})`
                                }}
                            >
                                {cert.badge}
                            </motion.div>

                            {/* Content */}
                            <h3 style={{
                                fontSize: '1.2rem',
                                fontWeight: '700',
                                marginBottom: '0.5rem',
                                textAlign: 'center',
                                color: 'var(--text-primary)'
                            }}>
                                {cert.name}
                            </h3>

                            <p style={{
                                color: 'var(--text-secondary)',
                                fontSize: '0.9rem',
                                textAlign: 'center',
                                marginBottom: '0.5rem'
                            }}>
                                {cert.issuer}
                            </p>

                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '0.5rem',
                                marginBottom: '1rem'
                            }}>
                                <span style={{
                                    padding: '0.3rem 0.8rem',
                                    background: cert.gradient,
                                    borderRadius: '12px',
                                    fontSize: '0.8rem',
                                    fontWeight: '600',
                                    color: '#000'
                                }}>
                                    {cert.category}
                                </span>
                                <span style={{
                                    color: 'var(--text-secondary)',
                                    fontSize: '0.85rem'
                                }}>
                                    {cert.date}
                                </span>
                            </div>

                            {/* Shine effect on hover */}
                            <motion.div
                                style={{
                                    position: 'absolute',
                                    top: '-50%',
                                    left: '-50%',
                                    width: '200%',
                                    height: '200%',
                                    background: 'linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
                                    pointerEvents: 'none',
                                    opacity: 0
                                }}
                                whileHover={{ opacity: 1, x: '100%', y: '100%' }}
                                transition={{ duration: 0.6 }}
                            />

                            {/* Pulsing glow */}
                            <motion.div
                                animate={{
                                    boxShadow: [
                                        `0 0 20px ${cert.gradient}00`,
                                        `0 0 40px ${cert.gradient}40`,
                                        `0 0 20px ${cert.gradient}00`
                                    ]
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity
                                }}
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    borderRadius: '20px',
                                    pointerEvents: 'none'
                                }}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Empty state */}
                {filteredCertifications.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{
                            textAlign: 'center',
                            color: 'var(--text-secondary)',
                            padding: '4rem 2rem',
                            fontSize: '1.1rem'
                        }}
                    >
                        No se encontraron certificaciones en esta categoría
                    </motion.div>
                )}

                {/* Bottom text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    style={{
                        textAlign: 'center',
                        marginTop: '4rem',
                        color: 'var(--text-secondary)',
                        fontSize: '1rem'
                    }}
                >
                    El aprendizaje continuo es la clave del éxito 🏆
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Certifications;
