import { FaCode, FaProjectDiagram, FaCoffee, FaUsers } from 'react-icons/fa';

export const stats = [
    {
        id: 1,
        label: "Años de Experiencia",
        value: 5,
        suffix: "+",
        icon: FaCode,
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "#667eea"
    },
    {
        id: 2,
        label: "Proyectos Completados",
        value: 50,
        suffix: "+",
        icon: FaProjectDiagram,
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        color: "#f093fb"
    },
    {
        id: 3,
        label: "Tazas de Café",
        value: 2847,
        suffix: "",
        icon: FaCoffee,
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        color: "#4facfe"
    },
    {
        id: 4,
        label: "Clientes Satisfechos",
        value: 30,
        suffix: "+",
        icon: FaUsers,
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        color: "#fa709a"
    }
];
