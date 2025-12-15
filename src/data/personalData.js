// Base de conocimientos personal para el asistente IA
// Aquí se define toda la información sobre Uriel Palomares Elias

export const personalInfo = {
    name: "Uriel Palomares Elias",
    title: "Full Stack Developer",
    location: "México",
    email: "uriel@example.com", // Actualizar con email real

    bio: "Desarrollador Full Stack especializado en crear experiencias web modernas y escalables. Apasionado por el código limpio y las mejores prácticas de desarrollo.",

    skills: {
        frontend: [
            "React", "JavaScript/ES6+", "TypeScript", "HTML5", "CSS3",
            "Framer Motion", "Three.js", "React Three Fiber", "Tailwind CSS"
        ],
        backend: [
            "Node.js", "Express", "Python", "Django", "REST APIs",
            "GraphQL", "PostgreSQL", "MongoDB"
        ],
        tools: [
            "Git", "GitHub", "Docker", "VS Code", "Vite", "Webpack",
            "npm", "Postman", "Linux"
        ]
    },

    projects: [
        {
            name: "Portfolio Interactivo 3D",
            description: "Portfolio personal con avatar 3D interactivo y animaciones avanzadas",
            tech: ["React", "Three.js", "Framer Motion", "Vite"],
            highlights: "Sistema de asistente IA integrado, diseño moderno con glassmorphism"
        },
        {
            name: "Sistema de Gestión",
            description: "Aplicación full-stack para gestión empresarial",
            tech: ["React", "Node.js", "PostgreSQL", "Express"],
            highlights: "Dashboard en tiempo real, autenticación segura, APIs RESTful"
        }
    ],

    experience: [
        {
            role: "Full Stack Developer",
            company: "Freelance",
            period: "2023 - Presente",
            description: "Desarrollo de aplicaciones web personalizadas para diversos clientes"
        }
    ],

    interests: [
        "Inteligencia Artificial",
        "Desarrollo web moderno",
        "Animaciones y UX",
        "Código abierto",
        "Nuevas tecnologías"
    ],

    availability: "Disponible para proyectos freelance y oportunidades de colaboración"
};

// Patrones de conversación y respuestas del asistente
export const conversationPatterns = {
    greetings: {
        keywords: ["hola", "hey", "buenos días", "buenas tardes", "buenas noches", "saludos", "qué tal"],
        responses: [
            "¡Hola! 👋 Soy el asistente virtual de Uriel. ¿En qué puedo ayudarte?",
            "¡Hola! Me alegra verte por aquí. ¿Tienes alguna pregunta sobre Uriel?",
            "¡Saludos! Estoy aquí para contarte todo sobre Uriel y su trabajo. ¿Qué te gustaría saber?"
        ]
    },

    skills: {
        keywords: ["habilidades", "skills", "tecnologías", "que sabes", "qué sabes", "lenguajes", "frameworks", "herramientas", "stack"],
        responses: [
            `Uriel es un desarrollador Full Stack con experiencia en:

🎨 **Frontend**: React, JavaScript/TypeScript, Three.js, Framer Motion
⚙️ **Backend**: Node.js, Express, Python, Django, PostgreSQL
🛠️ **Herramientas**: Git, Docker, Vite, VS Code

¿Te gustaría saber más sobre alguna tecnología específica?`
        ]
    },

    projects: {
        keywords: ["proyectos", "trabajos", "portfolio", "qué has hecho", "experiencia práctica", "ejemplos"],
        responses: [
            `Uriel ha trabajado en varios proyectos interesantes:

🎯 **Portfolio Interactivo 3D**: Este sitio que estás viendo, con avatar 3D y animaciones avanzadas usando React y Three.js

💼 **Sistema de Gestión Empresarial**: Aplicación full-stack con React, Node.js y PostgreSQL, incluyendo dashboard en tiempo real

Todos sus proyectos destacan por código limpio, diseño moderno y buenas prácticas de desarrollo.`
        ]
    },

    contact: {
        keywords: ["contacto", "email", "correo", "contactar", "escribir", "mensaje", "comunicar"],
        responses: [
            `¡Uriel está disponible para nuevos proyectos! 📧

Puedes contactarlo a través de:
• La sección de contacto al final de la página
• Descarga su CV para ver todos los detalles

Está abierto a oportunidades freelance y colaboraciones interesantes.`
        ]
    },

    about: {
        keywords: ["quién eres", "sobre ti", "cuéntame", "quien es uriel", "acerca de", "biografía", "presentación"],
        responses: [
            `¡Con gusto! 😊

Uriel Palomares Elias es un **Full Stack Developer** apasionado por crear experiencias web modernas y escalables.

Su enfoque combina:
✨ Diseño visual atractivo
⚡ Rendimiento optimizado
🎯 Código limpio y mantenible
🚀 Tecnologías de vanguardia

Le encanta aprender nuevas tecnologías y está especialmente interesado en IA, animaciones web y desarrollo de experiencias de usuario únicas.`
        ]
    },

    frontend: {
        keywords: ["frontend", "react", "javascript", "css", "html", "interfaz", "ui", "diseño web"],
        responses: [
            `¡El frontend es una de las especialidades de Uriel! 💻

Domina:
• **React** - Desarrollo de aplicaciones modernas y componentes reutilizables
• **JavaScript/TypeScript** - Código robusto y tipado
• **Three.js & React Three Fiber** - Gráficos 3D interactivos
• **Framer Motion** - Animaciones fluidas y profesionales
• **CSS3** - Diseños responsive y efectos visuales avanzados

¿Quieres ver ejemplos de su trabajo frontend?`
        ]
    },

    backend: {
        keywords: ["backend", "servidor", "api", "base de datos", "node", "python", "django", "express"],
        responses: [
            `Uriel también tiene sólida experiencia en backend: ⚙️

• **Node.js & Express** - APIs RESTful escalables
• **Python & Django** - Aplicaciones web robustas
• **Bases de datos** - PostgreSQL, MongoDB
• **Autenticación** - JWT, OAuth
• **Arquitectura** - Diseño de sistemas escalables

¡Un verdadero full-stack developer!`
        ]
    },

    availability: {
        keywords: ["disponible", "contratar", "trabajar juntos", "colaborar", "oportunidad", "freelance"],
        responses: [
            `¡Sí! Uriel está disponible para nuevos proyectos 🎉

Especialmente interesado en:
✓ Proyectos freelance
✓ Colaboraciones interesantes
✓ Desarrollo full-stack
✓ Aplicaciones web modernas

Puedes contactarlo a través de la sección de contacto para discutir tu proyecto. ¡Le encanta trabajar en cosas innovadoras!`
        ]
    },

    help: {
        keywords: ["ayuda", "qué puedes hacer", "que puedes hacer", "comandos", "opciones"],
        responses: [
            `¡Puedo ayudarte con información sobre Uriel! 🤖

Puedes preguntarme sobre:
• 🎯 Sus habilidades y tecnologías
• 💼 Proyectos y experiencia
• 📧 Cómo contactarlo
• 👤 Información personal
• 🚀 Disponibilidad para proyectos

¡Adelante, pregúntame lo que quieras!`
        ]
    },

    fallback: {
        responses: [
            "Interesante pregunta 🤔 No tengo una respuesta específica para eso, pero puedo contarte sobre las habilidades de Uriel, sus proyectos, o cómo contactarlo. ¿Qué te gustaría saber?",
            "Hmm, no estoy seguro de cómo responder a eso 😅 Pero puedo ayudarte con información sobre Uriel, sus tecnologías, proyectos o formas de contacto. ¿Qué prefieres?",
            "No tengo información específica sobre eso, pero estaré encantado de contarte más sobre Uriel, su experiencia o sus proyectos. ¿Te interesa alguno de estos temas?"
        ]
    }
};

// Preguntas sugeridas para mostrar al usuario
export const suggestedQuestions = [
    "¿Qué habilidades tienes?",
    "¿Qué proyectos has hecho?",
    "¿Cómo puedo contactarte?",
    "Cuéntame sobre ti",
    "¿Estás disponible para proyectos?"
];

// Función para encontrar la mejor respuesta basada en la pregunta del usuario
export function generateResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();

    // Verificar cada patrón de conversación
    for (const [category, pattern] of Object.entries(conversationPatterns)) {
        if (category === 'fallback') continue;

        const matchesKeyword = pattern.keywords.some(keyword =>
            message.includes(keyword)
        );

        if (matchesKeyword) {
            const responses = pattern.responses;
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }

    // Si no hay coincidencia, usar respuesta fallback
    const fallbackResponses = conversationPatterns.fallback.responses;
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
}
