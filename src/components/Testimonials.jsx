import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';
import { testimonials } from '../data/testimonialsData';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);

        return () => clearInterval(timer);
    }, []);

    const handlePrevious = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const handleNext = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const currentTestimonial = testimonials[currentIndex];

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    return (
        <section className="section container" id="testimonials" style={{
            padding: '8rem 2rem',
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
                    marginBottom: '3rem'
                }}>
                    Lo Que Dicen de Mí
                </h2>

                <div style={{
                    maxWidth: '900px',
                    margin: '0 auto',
                    position: 'relative'
                }}>
                    {/* Main carousel */}
                    <div style={{
                        position: 'relative',
                        minHeight: '400px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <AnimatePresence initial={false} custom={direction} mode="wait">
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.2 }
                                }}
                                style={{
                                    position: 'absolute',
                                    width: '100%'
                                }}
                            >
                                <div style={{
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '30px',
                                    border: '1px solid rgba(255, 255, 255, 0.15)',
                                    padding: '3rem',
                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    {/* Gradient overlay */}
                                    <div style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        height: '4px',
                                        background: currentTestimonial.gradient
                                    }} />

                                    {/* Quote icon */}
                                    <div style={{
                                        fontSize: '4rem',
                                        opacity: 0.1,
                                        position: 'absolute',
                                        top: '2rem',
                                        left: '2rem',
                                        fontFamily: 'Georgia, serif'
                                    }}>
                                        "
                                    </div>

                                    {/* Avatar and stars */}
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        marginBottom: '2rem'
                                    }}>
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.2, type: "spring" }}
                                            style={{
                                                width: '100px',
                                                height: '100px',
                                                borderRadius: '50%',
                                                background: currentTestimonial.gradient,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '3rem',
                                                marginBottom: '1rem',
                                                boxShadow: `0 8px 30px ${currentTestimonial.gradient}50`,
                                                border: '4px solid var(--bg-color)'
                                            }}
                                        >
                                            {currentTestimonial.avatar}
                                        </motion.div>

                                        {/* Stars */}
                                        <div style={{
                                            display: 'flex',
                                            gap: '0.3rem',
                                            marginBottom: '1rem'
                                        }}>
                                            {[...Array(currentTestimonial.rating)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, scale: 0 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: 0.3 + i * 0.1 }}
                                                >
                                                    <FaStar style={{
                                                        color: '#fbbf24',
                                                        fontSize: '1.2rem'
                                                    }} />
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Testimonial text */}
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.4 }}
                                        style={{
                                            fontSize: '1.1rem',
                                            lineHeight: '1.8',
                                            color: 'var(--text-primary)',
                                            textAlign: 'center',
                                            marginBottom: '2rem',
                                            fontStyle: 'italic',
                                            position: 'relative',
                                            zIndex: 1
                                        }}
                                    >
                                        "{currentTestimonial.text}"
                                    </motion.p>

                                    {/* Author info */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        style={{
                                            textAlign: 'center'
                                        }}
                                    >
                                        <div style={{
                                            fontSize: '1.2rem',
                                            fontWeight: '700',
                                            marginBottom: '0.3rem',
                                            background: currentTestimonial.gradient,
                                            backgroundClip: 'text',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent'
                                        }}>
                                            {currentTestimonial.name}
                                        </div>
                                        <div style={{
                                            color: 'var(--text-secondary)',
                                            fontSize: '0.95rem'
                                        }}>
                                            {currentTestimonial.role} @ {currentTestimonial.company}
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation buttons */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '1rem',
                        marginTop: '3rem'
                    }}>
                        <motion.button
                            onClick={handlePrevious}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                backdropFilter: 'blur(10px)',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <FaChevronLeft style={{ color: 'var(--text-primary)' }} />
                        </motion.button>

                        {/* Dots indicator */}
                        <div style={{
                            display: 'flex',
                            gap: '0.5rem'
                        }}>
                            {testimonials.map((_, index) => (
                                <motion.div
                                    key={index}
                                    onClick={() => {
                                        setDirection(index > currentIndex ? 1 : -1);
                                        setCurrentIndex(index);
                                    }}
                                    whileHover={{ scale: 1.2 }}
                                    style={{
                                        width: currentIndex === index ? '30px' : '10px',
                                        height: '10px',
                                        borderRadius: '5px',
                                        background: currentIndex === index
                                            ? testimonials[index].gradient
                                            : 'rgba(255, 255, 255, 0.3)',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease'
                                    }}
                                />
                            ))}
                        </div>

                        <motion.button
                            onClick={handleNext}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                backdropFilter: 'blur(10px)',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <FaChevronRight style={{ color: 'var(--text-primary)' }} />
                        </motion.button>
                    </div>

                    {/* Progress bar */}
                    <motion.div
                        style={{
                            width: '100%',
                            height: '2px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            marginTop: '2rem',
                            borderRadius: '2px',
                            overflow: 'hidden'
                        }}
                    >
                        <motion.div
                            key={currentIndex}
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 6, ease: 'linear' }}
                            style={{
                                height: '100%',
                                background: currentTestimonial.gradient,
                                borderRadius: '2px'
                            }}
                        />
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Testimonials;
