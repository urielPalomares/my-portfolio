import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateResponse, suggestedQuestions } from '../data/personalData';
import avatarImage from '../assets/avatar.png';

const ChatAssistant = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Mensaje de bienvenida al abrir el chat
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            const welcomeMessage = {
                id: Date.now(),
                text: "¡Hola! 👋 Soy el asistente virtual de Uriel. Puedo contarte sobre sus habilidades, proyectos y experiencia. ¿En qué puedo ayudarte?",
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages([welcomeMessage]);
        }
    }, [isOpen]);

    // Auto-scroll al último mensaje
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Focus en input cuando se abre el chat
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    const handleSendMessage = async (messageText = inputValue) => {
        if (!messageText.trim()) return;

        // Agregar mensaje del usuario
        const userMessage = {
            id: Date.now(),
            text: messageText,
            sender: 'user',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // Simular tiempo de escritura del bot (más realista)
        setTimeout(() => {
            const botResponse = {
                id: Date.now() + 1,
                text: generateResponse(messageText),
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 800);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleSuggestionClick = (question) => {
        handleSendMessage(question);
    };

    const handleResetConversation = () => {
        const welcomeMessage = {
            id: Date.now(),
            text: "¡Hola! 👋 Soy el asistente virtual de Uriel. Puedo contarte sobre sus habilidades, proyectos y experiencia. ¿En qué puedo ayudarte?",
            sender: 'bot',
            timestamp: new Date()
        };
        setMessages([welcomeMessage]);
        setInputValue('');
        setIsTyping(false);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem'
                }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        width: '100%',
                        maxWidth: '600px',
                        height: '80vh',
                        maxHeight: '700px',
                        background: 'linear-gradient(135deg, rgba(20, 20, 40, 0.95), rgba(10, 10, 30, 0.95))',
                        borderRadius: '20px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden'
                    }}
                >
                    {/* Header */}
                    <div style={{
                        padding: '1.5rem',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        background: 'rgba(255, 255, 255, 0.03)'
                    }}>
                        <img
                            src={avatarImage}
                            alt="Avatar"
                            style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                border: '2px solid rgba(100, 150, 255, 0.5)',
                                boxShadow: '0 4px 12px rgba(100, 150, 255, 0.3)'
                            }}
                        />
                        <div style={{ flex: 1 }}>
                            <h3 style={{
                                margin: 0,
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                color: '#fff'
                            }}>
                                Asistente Virtual
                            </h3>
                            <p style={{
                                margin: 0,
                                fontSize: '0.85rem',
                                color: 'rgba(255, 255, 255, 0.6)',
                                marginTop: '0.2rem'
                            }}>
                                Pregúntame sobre Uriel
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            style={{
                                background: 'rgba(255, 255, 255, 0.1)',
                                border: 'none',
                                borderRadius: '8px',
                                width: '36px',
                                height: '36px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'rgba(255, 255, 255, 0.8)',
                                fontSize: '1.2rem',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = 'rgba(255, 100, 100, 0.3)';
                                e.target.style.color = '#fff';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                e.target.style.color = 'rgba(255, 255, 255, 0.8)';
                            }}
                        >
                            ✕
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        {messages.map((message) => (
                            <motion.div
                                key={message.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{
                                    display: 'flex',
                                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start'
                                }}
                            >
                                <div style={{
                                    maxWidth: '80%',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '12px',
                                    background: message.sender === 'user'
                                        ? 'linear-gradient(135deg, #5588ff, #6495ff)'
                                        : 'rgba(255, 255, 255, 0.08)',
                                    color: '#fff',
                                    fontSize: '0.9rem',
                                    lineHeight: '1.5',
                                    whiteSpace: 'pre-line',
                                    wordBreak: 'break-word',
                                    boxShadow: message.sender === 'user'
                                        ? '0 4px 12px rgba(85, 136, 255, 0.3)'
                                        : 'none'
                                }}>
                                    {message.text}
                                </div>
                            </motion.div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'flex-start'
                                }}
                            >
                                <div style={{
                                    padding: '0.75rem 1rem',
                                    borderRadius: '12px',
                                    background: 'rgba(255, 255, 255, 0.08)',
                                    display: 'flex',
                                    gap: '0.3rem'
                                }}>
                                    {[0, 1, 2].map((i) => (
                                        <motion.div
                                            key={i}
                                            animate={{
                                                scale: [1, 1.3, 1],
                                                opacity: [0.5, 1, 0.5]
                                            }}
                                            transition={{
                                                duration: 0.8,
                                                repeat: Infinity,
                                                delay: i * 0.2
                                            }}
                                            style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '50%',
                                                background: 'rgba(255, 255, 255, 0.6)'
                                            }}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Suggested Questions */}
                        {messages.length === 1 && !isTyping && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.5rem',
                                    marginTop: '0.5rem'
                                }}
                            >
                                <p style={{
                                    fontSize: '0.75rem',
                                    color: 'rgba(255, 255, 255, 0.5)',
                                    margin: 0,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    Preguntas sugeridas:
                                </p>
                                {suggestedQuestions.map((question, index) => (
                                    <motion.button
                                        key={index}
                                        whileHover={{ scale: 1.02, x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleSuggestionClick(question)}
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            border: '1px solid rgba(255, 255, 255, 0.1)',
                                            borderRadius: '8px',
                                            padding: '0.6rem 1rem',
                                            color: 'rgba(255, 255, 255, 0.8)',
                                            fontSize: '0.85rem',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                            transition: 'all 0.2s'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                            e.target.style.borderColor = 'rgba(100, 150, 255, 0.5)';
                                            e.target.style.color = '#fff';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                                            e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                            e.target.style.color = 'rgba(255, 255, 255, 0.8)';
                                        }}
                                    >
                                        {question}
                                    </motion.button>
                                ))}
                            </motion.div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div style={{
                        padding: '1.5rem',
                        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                        background: 'rgba(255, 255, 255, 0.03)'
                    }}>
                        <div style={{
                            display: 'flex',
                            gap: '0.75rem',
                            alignItems: 'center'
                        }}>
                            {/* Botón de Reset - Nueva Conversación */}
                            <motion.button
                                onClick={handleResetConversation}
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: '0 8px 25px rgba(100, 150, 255, 0.4)'
                                }}
                                whileTap={{ scale: 0.95 }}
                                title="Nueva conversación"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(100, 150, 255, 0.2), rgba(100, 150, 255, 0.1))',
                                    border: '1px solid rgba(100, 150, 255, 0.4)',
                                    borderRadius: '10px',
                                    padding: '0.75rem 1.2rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    cursor: 'pointer',
                                    color: 'rgba(150, 180, 255, 1)',
                                    fontSize: '0.85rem',
                                    fontWeight: '600',
                                    transition: 'all 0.3s ease',
                                    flexShrink: 0,
                                    whiteSpace: 'nowrap'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, rgba(100, 150, 255, 0.3), rgba(100, 150, 255, 0.2))';
                                    e.target.style.borderColor = 'rgba(100, 150, 255, 0.6)';
                                    e.target.style.color = '#fff';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, rgba(100, 150, 255, 0.2), rgba(100, 150, 255, 0.1))';
                                    e.target.style.borderColor = 'rgba(100, 150, 255, 0.4)';
                                    e.target.style.color = 'rgba(150, 180, 255, 1)';
                                }}
                            >
                                <motion.span
                                    animate={{ rotate: 360 }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    style={{ fontSize: '1rem', display: 'flex' }}
                                >
                                    🔄
                                </motion.span>
                                <span>Nueva</span>
                            </motion.button>
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Escribe tu pregunta..."
                                style={{
                                    flex: 1,
                                    padding: '0.75rem 1rem',
                                    borderRadius: '10px',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    color: '#fff',
                                    fontSize: '0.9rem',
                                    outline: 'none',
                                    transition: 'all 0.2s'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = 'rgba(100, 150, 255, 0.5)';
                                    e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                                }}
                            />
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSendMessage()}
                                disabled={!inputValue.trim()}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '10px',
                                    border: 'none',
                                    background: inputValue.trim()
                                        ? 'linear-gradient(135deg, #5588ff, #6495ff)'
                                        : 'rgba(255, 255, 255, 0.1)',
                                    color: '#fff',
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
                                    transition: 'all 0.2s',
                                    opacity: inputValue.trim() ? 1 : 0.5
                                }}
                            >
                                Enviar
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ChatAssistant;
