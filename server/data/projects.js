const projects = [
    {
        id: "filemind",
        category: "Artificial Intelligence",
        title: "FileMind AI",
        description: "An AI-powered local file organizer with semantic search and intelligent file-move planning.",
        details: "FileMind scans folders, extracts file information, stores metadata and helps users find and organize files using semantic retrieval and intelligent move suggestions.",
        techStack: ["Python", "FastAPI", "SQLite", "React", "Electron", "Sentence Transformers"],
        image: "/assets/programming-workspace.webp",
        link: "https://github.com/namankvin/AI-File-Organizer",
        liveLink: ""
    },
    {
        id: "threatlens",
        category: "Cybersecurity",
        title: "ThreatLens",
        description: "A real-time phishing and malicious website detection Chrome extension.",
        details: "ThreatLens evaluates active websites using URL patterns, webpage content, redirect behaviour, JavaScript signals and threat-intelligence information to identify suspicious websites.",
        techStack: ["Chrome Extension", "FastAPI", "Python", "Threat Intelligence APIs"],
        image: "/assets/cybersecurity.png",
        link: "https://github.com/namankvin/Website-Phishing-Detector",
        liveLink: ""
    },
    {
        id: "spintt",
        category: "Full-Stack Development",
        title: "Spintt Sports Academy Management Platform",
        description: "A full-stack platform for tournaments, coaching, bookings, sales tracking and administrative operations.",
        details: "The platform supports tournament scheduling, coaching management, table booking, payment records, authentication and separate administrator and user flows.",
        techStack: ["Next.js", "MongoDB", "Mongoose", "NextAuth", "Tailwind CSS"],
        image: "/assets/spin-tt-image.png",
        link: "https://github.com/namankvin/Spin-TT-Project",
        liveLink: "https://spin-tt-project.onrender.com/"
    }
];

export default projects;
