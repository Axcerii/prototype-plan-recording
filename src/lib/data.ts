export const projects = [
    {
        id: 1,
        title: "Neon Nights",
        genre: "Court Métrage",
        description: "Une histoire noir cyberpunk dans New Tokyo en 2084. On suit un chasseur de tête spécialisé dans la traque... d'IA.",
        needs: {
            equipment: ["RED Komodo", "Lentilles de nuit", "Machine à fumée"],
            crew: ["Cameraman non-borgne", "Directeur de la photographie", "Directeur VFX"]
        },
        recruited: [
            { name: "Leeroy Jenkins (Créateur du projet)", role: "Fonceur" },
            { name: "Mike Wazowski", role: "Cameraman Borgne" }
        ],
        applicants: [
            { name: "Alex Rivera", role: "Directeur VFX" },
            { name: "Sam Smith", role: "Directeur de la photographie" }
        ]
    },
    {
        id: 2,
        title: "The Last Harvest",
        genre: "Long Métrage",
        description: "Un groupe de musiciens se retrouve face à un dilemme moral quand ils doivent choisir entre devenir agriculteurs et la musique.",
        needs: {
            equipment: ["Sony FX6", "Drone"],
            crew: ["Sound Recordist", "Drone Operator"]
        },
        recruited: [
            { name: "Elena Rossi (Créatrice du projet)", role: "Producer" }
        ],
        applicants: [
            { name: "John Doe", role: "Sound Recordist" }
        ]
    },
    {
        id: 3,
        title: "Echoes of Silence",
        genre: "Long Métrage",
        description: "Une entrée dans le crâne d'un homme politique. Ses cauchemars, ses regrets, ses douleurs.",
        needs: {
            equipment: ["Arri Alexa Mini", "Boom Mic", "Lighting Kit"],
            crew: ["Boom Operator", "Makeup Artist"]
        },
        recruited: [
            { name: "David Lynch (Créateur du projet)", role: "Writer/Director" }
        ],
        applicants: []
    }
];
