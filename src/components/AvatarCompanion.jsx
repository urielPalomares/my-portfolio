import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import avatarImage from '../assets/avatar.png';

// Gestos y mensajes del avatar
const avatarGestures = [
    {
        name: 'idle',
        message: '¡Hola! 👋'
    },
    {
        name: 'waving',
        message: '¡Bienvenido a mi portfolio!'
    },
    {
        name: 'thinking',
        message: '🤔 Pensando en código...'
    },
    {
        name: 'working',
        message: '💻 Trabajando en proyectos'
    },
    {
        name: 'celebrating',
        message: '🎉 ¡Código funcionando!'
    },
    {
        name: 'greeting',
        message: '👋 ¡Hola! Soy Uriel'
    }
];

const AvatarCompanion = ({ onChatToggle }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [currentGesture, setCurrentGesture] = useState(0);
    const [showMessage, setShowMessage] = useState(false);

    // Cycle through gestures automatically
    useEffect(() => {
        const interval = setInterval(() => {
            setShowMessage(true);
            setTimeout(() => setShowMessage(false), 3000);
            setTimeout(() => {
                setCurrentGesture((prev) => (prev + 1) % avatarGestures.length);
            }, 8000);
        }, 8000);

        setTimeout(() => setShowMessage(true), 500);
        return () => clearInterval(interval);
    }, []);

    const gesture = avatarGestures[currentGesture];

    return (
        <div
            style={{
                position: 'fixed',
                bottom: '2rem',
                right: '2rem',
                zIndex: 1000,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                pointerEvents: 'none'
            }}
        >
            {/* Speech Bubble */}
            <AnimatePresence>
                {(showMessage || isHovered) && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 10 }}
                        style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(240, 240, 240, 0.95))',
                            color: '#000',
                            padding: '0.8rem 1.2rem',
                            borderRadius: '15px',
                            borderBottomRightRadius: '0',
                            marginBottom: '1rem',
                            boxShadow: '0 8px 25px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1)',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            pointerEvents: 'auto',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {isHovered ? "¡Haz clic para chatear! 💬" : gesture.message}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Avatar Image Container */}
            <motion.div
                id="avatar-companion"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => onChatToggle && onChatToggle()}
                animate={{
                    y: [0, -8, 0]
                }}
                style={{
                    width: '180px',
                    height: '180px',
                    cursor: 'pointer',
                    pointerEvents: 'auto',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                {/* Glow effect background */}
                <motion.div
                    animate={{
                        scale: isHovered ? [1, 1.2, 1] : 1,
                        opacity: isHovered ? [0.5, 0.8, 0.5] : 0.3
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(100, 150, 255, 0.4), rgba(100, 150, 255, 0) 70%)',
                        filter: 'blur(20px)',
                        zIndex: 0
                    }}
                />

                {/* Avatar Image */}
                <motion.img
                    src={avatarImage}
                    alt="Avatar"
                    animate={{
                        rotate: isHovered ? [0, 5, -5, 0] : 0
                    }}
                    transition={{
                        duration: 0.5,
                        ease: "easeInOut"
                    }}
                    style={{
                        width: '140px',
                        height: '140px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: isHovered
                            ? '4px solid rgba(100, 150, 255, 0.8)'
                            : '3px solid rgba(100, 150, 255, 0.5)',
                        boxShadow: isHovered
                            ? '0 8px 32px rgba(100, 150, 255, 0.6), 0 0 0 8px rgba(100, 150, 255, 0.1)'
                            : '0 4px 20px rgba(100, 150, 255, 0.4), 0 0 0 4px rgba(100, 150, 255, 0.1)',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        zIndex: 1
                    }}
                />

                {/* Decorative ring */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: isHovered ? [1, 1.1, 1] : 1
                    }}
                    transition={{
                        rotate: {
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        },
                        scale: {
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }
                    }}
                    style={{
                        position: 'absolute',
                        width: '160px',
                        height: '160px',
                        borderRadius: '50%',
                        border: '2px dashed rgba(100, 150, 255, 0.3)',
                        zIndex: 0
                    }}
                />

                {/* Particle effects on hover */}
                {isHovered && (
                    <>
                        {[...Array(8)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{
                                    opacity: [0, 1, 0],
                                    scale: [0, 1, 0],
                                    x: Math.cos((i * Math.PI * 2) / 8) * 80,
                                    y: Math.sin((i * Math.PI * 2) / 8) * 80
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    delay: i * 0.1
                                }}
                                style={{
                                    position: 'absolute',
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    background: 'rgba(100, 150, 255, 0.6)',
                                    boxShadow: '0 0 10px rgba(100, 150, 255, 0.8)'
                                }}
                            />
                        ))}
                    </>
                )}
            </motion.div>

            {/* Gesture Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                style={{
                    marginTop: '0.8rem',
                    fontSize: '0.65rem',
                    color: 'var(--text-secondary)',
                    pointerEvents: 'none',
                    textAlign: 'center',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontWeight: '600',
                    background: 'rgba(100, 150, 255, 0.1)',
                    padding: '0.3rem 0.6rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(100, 150, 255, 0.3)'
                }}
            >
                {gesture.name}
            </motion.div>
        </div>
    );
};

export default AvatarCompanion;
