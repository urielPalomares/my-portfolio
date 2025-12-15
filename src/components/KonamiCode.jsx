import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const KonamiCode = () => {
    const [isActivated, setIsActivated] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    useEffect(() => {
        const handleKeyDown = (e) => {
            const key = e.key;

            if (key === konamiCode[konamiIndex]) {
                konamiIndex++;
                if (konamiIndex === konamiCode.length) {
                    setIsActivated(true);
                    setShowModal(true);
                    konamiIndex = 0;
                }
            } else {
                konamiIndex = 0;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const createConfetti = () => {
        return Array.from({ length: 50 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: -10,
            rotation: Math.random() * 360,
            color: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'][Math.floor(Math.random() * 6)]
        }));
    };

    return (
        <AnimatePresence>
            {showModal && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowModal(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.8)',
                        backdropFilter: 'blur(10px)',
                        zIndex: 10000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2rem'
                    }}
                >
                    {/* Confetti */}
                    {createConfetti().map((confetti) => (
                        <motion.div
                            key={confetti.id}
                            initial={{
                                x: `${confetti.x}vw`,
                                y: `${confetti.y}vh`,
                                rotate: confetti.rotation,
                                opacity: 1
                            }}
                            animate={{
                                y: '120vh',
                                rotate: confetti.rotation + 360,
                                opacity: 0
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                ease: 'easeIn'
                            }}
                            style={{
                                position: 'absolute',
                                width: '10px',
                                height: '10px',
                                background: confetti.color,
                                borderRadius: '2px',
                                pointerEvents: 'none'
                            }}
                        />
                    ))}

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))',
                            backdropFilter: 'blur(20px)',
                            borderRadius: '30px',
                            border: '2px solid rgba(255, 255, 255, 0.2)',
                            padding: '3rem',
                            maxWidth: '500px',
                            textAlign: 'center',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        {/* Animated background gradient */}
                        <motion.div
                            animate={{
                                background: [
                                    'linear-gradient(45deg, #667eea, #764ba2)',
                                    'linear-gradient(45deg, #f093fb, #f5576c)',
                                    'linear-gradient(45deg, #4facfe, #00f2fe)',
                                    'linear-gradient(45deg, #667eea, #764ba2)'
                                ]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity
                            }}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                opacity: 0.1,
                                pointerEvents: 'none'
                            }}
                        />

                        <motion.div
                            animate={{
                                rotate: 360
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                            style={{
                                fontSize: '5rem',
                                marginBottom: '1rem'
                            }}
                        >
                            🎮
                        </motion.div>

                        <h2 style={{
                            fontSize: '2.5rem',
                            fontWeight: '800',
                            marginBottom: '1rem',
                            background: 'linear-gradient(135deg, #667eea, #f5576c)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            ¡Easter Egg Desbloqueado!
                        </h2>

                        <p style={{
                            fontSize: '1.2rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '2rem',
                            lineHeight: '1.6'
                        }}>
                            ¡Felicidades! Encontraste el código Konami secreto. 🎉
                            <br />
                            Eres de los míos... un verdadero gamer.
                        </p>

                        <motion.button
                            onClick={() => setShowModal(false)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '1rem 2rem',
                                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                border: 'none',
                                borderRadius: '15px',
                                color: '#fff',
                                fontSize: '1rem',
                                fontWeight: '700',
                                cursor: 'pointer',
                                boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)'
                            }}
                        >
                            ¡Genial!
                        </motion.button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default KonamiCode;
