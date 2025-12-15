import { motion } from 'framer-motion';
import { FaReact, FaAngular, FaVuejs, FaNodeJs, FaPhp, FaBootstrap, FaCss3Alt, FaPython, FaGitAlt, FaDocker } from 'react-icons/fa';
import { SiLaravel, SiBulma, SiMaterialdesign, SiTypescript, SiPostgresql, SiMongodb, SiExpress, SiTailwindcss, SiJavascript, SiNextdotjs, SiReact, SiVite } from 'react-icons/si';

// Organizamos las skills en 3 filas para el carrusel
const skillRows = [
    // Primera fila - se mueve de derecha a izquierda
    [
        { name: "React", icon: <FaReact />, color: "#61DAFB" },
        { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
        { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
        { name: "Vue.js", icon: <FaVuejs />, color: "#4FC08D" },
        { name: "Angular", icon: <FaAngular />, color: "#DD0031" },
        { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
        { name: "Vite", icon: <SiVite />, color: "#646CFF" },
    ],
    // Segunda fila - se mueve de izquierda a derecha
    [
        { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
        { name: "Express", icon: <SiExpress />, color: "#ffffff" },
        { name: "Python", icon: <FaPython />, color: "#3776AB" },
        { name: "PHP", icon: <FaPhp />, color: "#777BB4" },
        { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "#4169E1" },
        { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
    ],
    // Tercera fila - se mueve de derecha a izquierda
    [
        { name: "Tailwind", icon: <SiTailwindcss />, color: "#06B6D4" },
        { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
        { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952B3" },
        { name: "Materialize", icon: <SiMaterialdesign />, color: "#E91E63" },
        { name: "Bulma", icon: <SiBulma />, color: "#00D1B2" },
        { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
        { name: "Docker", icon: <FaDocker />, color: "#2496ED" },
    ]
];

const SkillCarousel = ({ skills, direction = 'left', index }) => {
    // Duplicamos los skills para crear el efecto infinito
    const duplicatedSkills = [...skills, ...skills];

    return (
        <div style={{
            overflow: 'hidden',
            marginBottom: '1.5rem',
            position: 'relative'
        }}>
            <motion.div
                style={{
                    display: 'flex',
                    gap: '1.5rem',
                    width: 'fit-content'
                }}
                animate={{
                    x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%']
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {duplicatedSkills.map((skill, idx) => (
                    <motion.div
                        key={`${skill.name}-${idx}`}
                        whileHover={{
                            background: `linear-gradient(135deg, ${skill.color}40, ${skill.color}20)`,
                            borderColor: skill.color,
                            boxShadow: `0 12px 35px ${skill.color}50`
                        }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '1rem 1.5rem',
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '15px',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            whiteSpace: 'nowrap',
                            cursor: 'default',
                            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <span style={{
                            fontSize: '1.5rem',
                            color: skill.color,
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            {skill.icon}
                        </span>
                        <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            {skill.name}
                        </span>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

const Skills = () => {
    return (
        <section className="section container" id="skills" style={{ overflow: 'hidden' }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="heading-lg" style={{
                    marginBottom: '3rem',
                    textAlign: 'center'
                }}>
                    Tecnologías y Herramientas
                </h2>

                <div style={{
                    position: 'relative',
                    padding: '2rem 0'
                }}>
                    {/* Carruseles con direcciones alternadas */}
                    {skillRows.map((row, index) => (
                        <SkillCarousel
                            key={index}
                            skills={row}
                            direction={index % 2 === 0 ? 'left' : 'right'}
                            index={index}
                        />
                    ))}
                </div>

                {/* Texto adicional */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    style={{
                        textAlign: 'center',
                        marginTop: '3rem',
                        color: 'var(--text-secondary)',
                        fontSize: '1rem'
                    }}
                >
                    Siempre aprendiendo y explorando nuevas tecnologías 🚀
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Skills;
