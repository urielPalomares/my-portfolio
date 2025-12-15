import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [trail, setTrail] = useState([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });

            // Add to trail
            setTrail(prev => [...prev.slice(-10), { x: e.clientX, y: e.clientY, id: Date.now() }]);
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.style.cursor === 'pointer'
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    // Don't render on touch devices
    if ('ontouchstart' in window) {
        return null;
    }

    return (
        <>
            {/* Hide default cursor */}
            <style>
                {`
                    * {
                        cursor: none !important;
                    }
                `}
            </style>

            {/* Trail particles */}
            {trail.map((point, index) => (
                <motion.div
                    key={point.id}
                    style={{
                        position: 'fixed',
                        left: point.x,
                        top: point.y,
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        background: `rgba(${isHovering ? '102, 126, 234' : '255, 255, 255'}, ${0.5 - index * 0.05})`,
                        pointerEvents: 'none',
                        zIndex: 9998,
                        transform: 'translate(-50%, -50%)'
                    }}
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.6 }}
                />
            ))}

            {/* Main cursor */}
            <motion.div
                animate={{
                    x: mousePosition.x - 10,
                    y: mousePosition.y - 10,
                    scale: isHovering ? 1.5 : 1
                }}
                transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 28
                }}
                style={{
                    position: 'fixed',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: `2px solid ${isHovering ? '#667eea' : '#fff'}`,
                    pointerEvents: 'none',
                    zIndex: 9999,
                    mixBlendMode: 'difference'
                }}
            />

            {/* Inner dot */}
            <motion.div
                animate={{
                    x: mousePosition.x - 2,
                    y: mousePosition.y - 2,
                    scale: isHovering ? 0 : 1
                }}
                transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 28
                }}
                style={{
                    position: 'fixed',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: '#fff',
                    pointerEvents: 'none',
                    zIndex: 9999
                }}
            />
        </>
    );
};

export default CustomCursor;
