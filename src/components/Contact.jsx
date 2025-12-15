import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaDownload, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const socialLinks = [
        {
            name: 'GitHub',
            icon: FaGithub,
            url: 'https://github.com/urpalomares',
            color: '#fff',
            gradient: 'linear-gradient(135deg, #24292e 0%, #000 100%)'
        },
        {
            name: 'LinkedIn',
            icon: FaLinkedin,
            url: 'https://linkedin.com/in/urpalomares',
            color: '#0077b5',
            gradient: 'linear-gradient(135deg, #0077b5 0%, #00a0dc 100%)'
        },
        {
            name: 'Twitter',
            icon: FaTwitter,
            url: 'https://twitter.com/urpalomares',
            color: '#1da1f2',
            gradient: 'linear-gradient(135deg, #1da1f2 0%, #0d8bd9 100%)'
        },
        {
            name: 'Email',
            icon: FaEnvelope,
            url: 'mailto:uriel@example.com',
            color: '#ea4335',
            gradient: 'linear-gradient(135deg, #ea4335 0%, #d33426 100%)'
        }
    ];

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'El nombre es requerido';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = 'El email es requerido';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.subject.trim()) {
            newErrors.subject = 'El asunto es requerido';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'El mensaje es requerido';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });

            // Reset success message after 5 seconds
            setTimeout(() => setIsSubmitted(false), 5000);
        }, 1500);
    };

    const handleDownloadCV = () => {
        // Simulated CV download - replace with actual CV link
        console.log('Downloading CV...');
        // window.open('/path-to-cv.pdf', '_blank');
    };

    return (
        <section className="section container" id="contact" style={{
            padding: '8rem 2rem',
            position: 'relative'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="heading-lg" style={{ textAlign: 'center' }}>
                    Hablemos
                </h2>

                <p style={{
                    fontSize: '1.2rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '4rem',
                    textAlign: 'center',
                    maxWidth: '700px',
                    margin: '0 auto 4rem'
                }}>
                    ¿Tienes un proyecto en mente o simplemente quieres saludar? Estoy siempre abierto a nuevas oportunidades y colaboraciones.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '3rem',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '20px',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            padding: '2.5rem',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
                        }}
                    >
                        <form onSubmit={handleSubmit}>
                            {/* Name */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: 'var(--text-primary)',
                                    fontWeight: '600'
                                }}>
                                    Nombre
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: errors.name ? '2px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '10px',
                                        color: 'var(--text-primary)',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
                                    onBlur={(e) => e.target.style.borderColor = errors.name ? '#ef4444' : 'rgba(255, 255, 255, 0.1)'}
                                />
                                {errors.name && (
                                    <motion.span
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            display: 'block',
                                            marginTop: '0.5rem',
                                            color: '#ef4444',
                                            fontSize: '0.85rem'
                                        }}
                                    >
                                        {errors.name}
                                    </motion.span>
                                )}
                            </div>

                            {/* Email */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: 'var(--text-primary)',
                                    fontWeight: '600'
                                }}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: errors.email ? '2px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '10px',
                                        color: 'var(--text-primary)',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
                                    onBlur={(e) => e.target.style.borderColor = errors.email ? '#ef4444' : 'rgba(255, 255, 255, 0.1)'}
                                />
                                {errors.email && (
                                    <motion.span
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            display: 'block',
                                            marginTop: '0.5rem',
                                            color: '#ef4444',
                                            fontSize: '0.85rem'
                                        }}
                                    >
                                        {errors.email}
                                    </motion.span>
                                )}
                            </div>

                            {/* Subject */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: 'var(--text-primary)',
                                    fontWeight: '600'
                                }}>
                                    Asunto
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: errors.subject ? '2px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '10px',
                                        color: 'var(--text-primary)',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
                                    onBlur={(e) => e.target.style.borderColor = errors.subject ? '#ef4444' : 'rgba(255, 255, 255, 0.1)'}
                                />
                                {errors.subject && (
                                    <motion.span
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            display: 'block',
                                            marginTop: '0.5rem',
                                            color: '#ef4444',
                                            fontSize: '0.85rem'
                                        }}
                                    >
                                        {errors.subject}
                                    </motion.span>
                                )}
                            </div>

                            {/* Message */}
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: 'var(--text-primary)',
                                    fontWeight: '600'
                                }}>
                                    Mensaje
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={5}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: errors.message ? '2px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '10px',
                                        color: 'var(--text-primary)',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        resize: 'vertical',
                                        fontFamily: 'inherit',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
                                    onBlur={(e) => e.target.style.borderColor = errors.message ? '#ef4444' : 'rgba(255, 255, 255, 0.1)'}
                                />
                                {errors.message && (
                                    <motion.span
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            display: 'block',
                                            marginTop: '0.5rem',
                                            color: '#ef4444',
                                            fontSize: '0.85rem'
                                        }}
                                    >
                                        {errors.message}
                                    </motion.span>
                                )}
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                disabled={isSubmitting || isSubmitted}
                                whileHover={{ scale: isSubmitting || isSubmitted ? 1 : 1.02 }}
                                whileTap={{ scale: isSubmitting || isSubmitted ? 1 : 0.98 }}
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: isSubmitted
                                        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                                        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    border: 'none',
                                    borderRadius: '10px',
                                    color: '#fff',
                                    fontSize: '1rem',
                                    fontWeight: '700',
                                    cursor: isSubmitting || isSubmitted ? 'not-allowed' : 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {isSubmitting ? (
                                    <>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            style={{
                                                width: '20px',
                                                height: '20px',
                                                border: '2px solid #fff',
                                                borderTopColor: 'transparent',
                                                borderRadius: '50%'
                                            }}
                                        />
                                        Enviando...
                                    </>
                                ) : isSubmitted ? (
                                    <>
                                        ✓ Enviado!
                                    </>
                                ) : (
                                    <>
                                        <FaPaperPlane />
                                        Enviar Mensaje
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Social Links & CV Download */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2rem'
                        }}
                    >
                        {/* Social Links */}
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '20px',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            padding: '2.5rem',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
                        }}>
                            <h3 style={{
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                marginBottom: '1.5rem',
                                textAlign: 'center'
                            }}>
                                Encuéntrame en
                            </h3>

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: '1rem'
                            }}>
                                {socialLinks.map((social, index) => {
                                    const Icon = social.icon;
                                    return (
                                        <motion.a
                                            key={social.name}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            whileHover={{
                                                scale: 1.05,
                                                y: -5
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                            style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem',
                                                padding: '1.5rem',
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                borderRadius: '15px',
                                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                                textDecoration: 'none',
                                                transition: 'all 0.3s ease',
                                                position: 'relative',
                                                overflow: 'hidden'
                                            }}
                                        >
                                            <motion.div
                                                style={{
                                                    position: 'absolute',
                                                    inset: 0,
                                                    background: social.gradient,
                                                    opacity: 0,
                                                    transition: 'opacity 0.3s ease'
                                                }}
                                                whileHover={{ opacity: 0.2 }}
                                            />
                                            <Icon style={{
                                                fontSize: '2rem',
                                                color: social.color,
                                                position: 'relative',
                                                zIndex: 1
                                            }} />
                                            <span style={{
                                                color: 'var(--text-primary)',
                                                fontSize: '0.9rem',
                                                fontWeight: '600',
                                                position: 'relative',
                                                zIndex: 1
                                            }}>
                                                {social.name}
                                            </span>
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Download CV */}
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleDownloadCV}
                            style={{
                                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                borderRadius: '20px',
                                padding: '2rem',
                                textAlign: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 8px 32px rgba(240, 147, 251, 0.4)',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.5, 0, 0.5]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity
                                }}
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)'
                                }}
                            />
                            <FaDownload style={{
                                fontSize: '2.5rem',
                                marginBottom: '1rem',
                                color: '#fff'
                            }} />
                            <h3 style={{
                                fontSize: '1.3rem',
                                fontWeight: '700',
                                marginBottom: '0.5rem',
                                color: '#fff'
                            }}>
                                Descargar CV
                            </h3>
                            <p style={{
                                color: 'rgba(255, 255, 255, 0.9)',
                                fontSize: '0.9rem'
                            }}>
                                Obtén mi currículum completo
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
