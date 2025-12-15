import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { stats } from '../data/statsData';

const AnimatedCounter = ({ value, suffix, duration = 2 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let startTime;
            let animationFrame;

            const animate = (currentTime) => {
                if (!startTime) startTime = currentTime;
                const progress = (currentTime - startTime) / (duration * 1000);

                if (progress < 1) {
                    setCount(Math.floor(value * progress));
                    animationFrame = requestAnimationFrame(animate);
                } else {
                    setCount(value);
                }
            };

            animationFrame = requestAnimationFrame(animate);
            return () => cancelAnimationFrame(animationFrame);
        }
    }, [isInView, value, duration]);

    return (
        <span ref={ref}>
            {count}{suffix}
        </span>
    );
};

const Stats = () => {
    return (
        <section className="section container" id="stats" style={{
            padding: '6rem 2rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="heading-lg" style={{
                    textAlign: 'center',
                    marginBottom: '4rem'
                }}>
                    En Números
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1
                                }}
                                whileHover={{
                                    y: -10,
                                    transition: { duration: 0.3 }
                                }}
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(255, 255, 255, 0.15)',
                                    padding: '2.5rem 2rem',
                                    textAlign: 'center',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    cursor: 'default',
                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
                                }}
                            >
                                {/* Background gradient effect */}
                                <motion.div
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        background: stat.gradient,
                                        opacity: 0,
                                        transition: 'opacity 0.3s ease',
                                        zIndex: 0
                                    }}
                                    whileHover={{ opacity: 0.1 }}
                                />

                                {/* Animated icon */}
                                <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    whileInView={{ scale: 1, rotate: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.1 + 0.2,
                                        type: "spring",
                                        stiffness: 200
                                    }}
                                    style={{
                                        fontSize: '3rem',
                                        color: stat.color,
                                        marginBottom: '1rem',
                                        filter: `drop-shadow(0 0 20px ${stat.color}40)`,
                                        position: 'relative',
                                        zIndex: 1
                                    }}
                                >
                                    <Icon />
                                </motion.div>

                                {/* Counter */}
                                <div style={{
                                    fontSize: '3rem',
                                    fontWeight: '800',
                                    background: stat.gradient,
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    marginBottom: '0.5rem',
                                    position: 'relative',
                                    zIndex: 1
                                }}>
                                    <AnimatedCounter
                                        value={stat.value}
                                        suffix={stat.suffix}
                                        duration={2}
                                    />
                                </div>

                                {/* Label */}
                                <p style={{
                                    color: 'var(--text-secondary)',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    position: 'relative',
                                    zIndex: 1
                                }}>
                                    {stat.label}
                                </p>

                                {/* Particles effect on hover */}
                                <motion.div
                                    style={{
                                        position: 'absolute',
                                        top: '50%',
                                        left: '50%',
                                        width: '100%',
                                        height: '100%',
                                        transform: 'translate(-50%, -50%)',
                                        pointerEvents: 'none',
                                        zIndex: 0
                                    }}
                                >
                                    {[...Array(3)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            style={{
                                                position: 'absolute',
                                                width: '4px',
                                                height: '4px',
                                                borderRadius: '50%',
                                                background: stat.color,
                                                top: '50%',
                                                left: '50%'
                                            }}
                                            animate={{
                                                x: [0, (Math.random() - 0.5) * 100],
                                                y: [0, (Math.random() - 0.5) * 100],
                                                opacity: [0, 1, 0],
                                                scale: [0, 1, 0]
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: i * 0.3
                                            }}
                                        />
                                    ))}
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    style={{
                        textAlign: 'center',
                        marginTop: '3rem',
                        color: 'var(--text-secondary)',
                        fontSize: '1rem'
                    }}
                >
                    Cada número cuenta una historia de dedicación y crecimiento 📈
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Stats;
