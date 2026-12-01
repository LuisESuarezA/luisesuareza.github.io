export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      allProjects: "All Projects",
    },
    hero: {
      role: "Data Scientist",
      tagline: "Turning data into decisions through analytics, automation, and AI.",
      viewExperience: "View experience",
      resume: "Resume",
      contact: "Contact",
    },
    about: {
      title: "About Me",
      summary:
        "Data scientist with a strong analytical foundation and hands-on experience in the analysis, control, and automation of data processes. Interested in applying my ability to interpret information and generate recommendations to support the continuous improvement of policies and practices within a specialized team.",
      moreInfo:
        "I enjoy learning about technology and how it can be used to solve problems. I love challenges that help me surpass my limits and explore new areas of knowledge.",
      location: "Mexico City",
      languages: [
        { id: 1, name: "Spanish", level: "Native" },
        { id: 2, name: "English", level: "Fluent" },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          id: 1,
          role: "Data & TI Coordinator",
          company: "IAB Mexico",
          location: "Mexico City",
          period: "Feb 2025 — Present",
          highlights: [
            "Develop data solutions for internal and external consumption, supporting research and surveys for digital advertisement studies.",
            "Design data strategies that help non-technical users make better decisions.",
            "Coordinate initiatives that foster a data-driven culture, including tools that accelerate adoption.",
          ],
        },
        {
          id: 2,
          role: "Data Science Intern",
          company: "MD Partners",
          location: "Mexico City",
          period: "Aug 2024 — Nov 2024",
          highlights: [
            "Explored new technologies for financial solutions, especially LLMs and AutoML for web-based applications.",
            "Built an AI feature that summarizes financial statements using multiple LLMs.",
            "Developed an automated training feature to classify financial statement movements.",
          ],
        },
        {
          id: 3,
          role: "System Development Intern",
          company: "ITAM Communication Office",
          location: "Mexico City",
          period: "Feb 2024 — Nov 2024",
          highlights: [
            "Administered and implemented databases focused on analysis and decision-making.",
            "Built automated ETL pipelines for web metrics reporting.",
            "Developed API-based web solutions for real-time event attendance monitoring.",
            "Maintained web services and report-generating systems.",
          ],
        },
      ],
    },
    education: {
      title: "Education",
      degree: "Bachelor in Data Science",
      school: "Instituto Tecnológico Autónomo de México (ITAM)",
      location: "Mexico City",
      period: "Graduated Nov 2025",
      gradeLabel: "Grade",
      grade: "9/10",
      courseworkTitle: "Relevant coursework",
      coursework: [
        "Data Structures and Algorithms",
        "Machine Learning",
        "Artificial Intelligence",
        "Advanced Data Structures",
        "Relational and Non-Relational Databases",
        "Data Mining",
        "Chatbots and Automated Learning",
        "Parallel Computing",
        "Data Architecture",
        "Introduction to Web Development",
      ],
      certificationsTitle: "Certifications",
      certificationsIntro: "Credentials that support cloud and analytics work.",
      certifications: [
        {
          id: 1,
          name: "AWS Academy Graduate – Data Engineering",
          issuer: "Amazon Web Services (AWS)",
          date: "May 2025",
        },
        {
          id: 2,
          name: "AWS Academy Graduate – Cloud Foundations",
          issuer: "Amazon Web Services (AWS)",
          date: "March 2025",
        },
        {
          id: 3,
          name: "Digital Marketing Professional Fundamentals",
          issuer: "IAB México",
          date: "August 2026",
        },
      ],
    },
    skills: {
      title: "Skills",
      downloadResume: "Download résumé",
      categories: [
        {
          id: 1,
          title: "Data & Analytics",
          skills: ["Python", "R", "SQL (Advanced)", "MongoDB", "Cassandra (CQL)"],
        },
        {
          id: 2,
          title: "Cloud & Engineering",
          skills: ["AWS", "Docker", "Git", "Bash", "ETL Pipelines"],
        },
        {
          id: 3,
          title: "AI & Advanced Analytics",
          skills: ["Machine Learning", "AutoML", "LLMs", "Data Exploration"],
        },
        {
          id: 4,
          title: "Web Development",
          skills: ["React", "TypeScript", "Node.js", "HTML/CSS"],
        },
      ],
    },
    projects: {
      title: "Projects",
      subtitle:
        "Selected work in trading systems, AI, data platforms, and automation.",
      allProjects: "All Projects",
      empty: "Oops, you do not have any GitHub projects yet...",
      viewOnGithub: "View on GitHub",
      liveDemo: "Live Demo",
      featured: {
        DayTradingBot: {
          title: "Day Trading Bot",
          description:
            "Reinforcement-learning trading environment with Alpaca market data, Stable-Baselines3 agents, and portfolio performance visualization.",
          tags: ["Python", "RL", "Alpaca", "Finance"],
        },
        IA: {
          title: "AI Course Projects",
          description:
            "Code and documentation from ITAM’s Artificial Intelligence course — experiments and applied AI coursework.",
          tags: ["Python", "AI", "ITAM"],
        },
        proyectoNoSqlo2023: {
          title: "REST Countries NoSQL",
          description:
            "Non-relational database project that explores and models country data through the REST Countries API.",
          tags: ["Python", "NoSQL", "APIs"],
        },
        gitActions: {
          title: "GitHub Actions Tutorial",
          description:
            "Hands-on tutorial for building automated CI workflows with GitHub Actions — widely reused by classmates.",
          tags: ["Python", "CI/CD", "GitHub Actions"],
        },
      },
    },
    interests: {
      title: "Interests",
      items: [
        {
          id: 1,
          title: "Music",
          description: "A lifelong melomaniac — music is part of every day.",
          image: "notasMusicales",
        },
        {
          id: 2,
          title: "Film & TV",
          description: "Series, movies, and especially sitcoms keep me inspired.",
          image: "filmLogo",
        },
        {
          id: 3,
          title: "Science",
          description:
            "Curious about how the world works through scientific discovery.",
          image: "matraz",
        },
        {
          id: 4,
          title: "Data",
          description: "Passionate about using data to solve real-world problems.",
          image: "datos",
        },
      ],
    },
    writing: {
      title: "Writing",
      articleTitle: "Ransomware y la computación cuántica",
      articleDescription:
        "An article on quantum computing as a tool in the fight against ransomware.",
      readMore: "Read on LinkedIn",
    },
    contact: {
      title: "Contact",
      heading: "Let's talk",
      blurb:
        "Open to data science, analytics, and AI-driven product opportunities.",
      emailCta: "Prefer email? Reach me directly and I'll get back to you soon.",
      emailButton: "Email",
      name: "Name",
      namePlaceholder: "Your name",
      nameInvalid: "Name must be at least one character.",
      email: "Email address",
      emailPlaceholder: "someone@something.com",
      emailInvalid: "Please enter a valid email.",
      message: "Message",
      messagePlaceholder: "Your message...",
      messageInvalid: "Please provide a valid message.",
      submit: "Submit",
      success: "Success! I will contact you soon.",
    },
    footer: {
      rights: "All rights reserved",
    },
    allProjectsPage: {
      title: "All Projects",
      search: "Project name",
    },
    documentTitle: "Data Scientist",
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      experience: "Experiencia",
      education: "Educación",
      skills: "Habilidades",
      projects: "Proyectos",
      contact: "Contacto",
      allProjects: "Todos los proyectos",
    },
    hero: {
      role: "Científico de Datos",
      tagline:
        "Convierto datos en decisiones mediante analítica, automatización e inteligencia artificial.",
      viewExperience: "Ver experiencia",
      resume: "CV",
      contact: "Contacto",
    },
    about: {
      title: "Sobre mí",
      summary:
        "Científico de datos con una base fuerte en análisis estadístico y analítico, experiencia en análisis, control y automatización de procesos de datos. Interesado en ocupar mis habilidades y conocimiento en la resolución de problemas variados con soluciones analíticas y basadas en datos.",
      moreInfo:
        "Disfruto aprender sobre tecnología y cómo usarla para resolver problemas. Me motivan los retos que me ayudan a superar mis límites y explorar nuevas áreas de conocimiento.",
      location: "Ciudad de México",
      languages: [
        { id: 1, name: "Español", level: "Nativo" },
        { id: 2, name: "Inglés", level: "Fluido" },
      ],
    },
    experience: {
      title: "Experiencia",
      items: [
        {
          id: 1,
          role: "Coordinador de Datos & TI",
          company: "IAB Mexico",
          location: "Ciudad de México",
          period: "Feb 2025 — Actualidad",
          highlights: [
            "Desarrollo de soluciones de datos para consumo interno y externo. Investigaciones y encuestas para estudios de publicidad digital.",
            "Desarrollo de estrategias de datos para uso interno orientadas a mejorar la toma de decisiones de usuarios no técnicos.",
            "Coordinación de iniciativas para fomentar una cultura basada en datos, incluyendo el diseño e implementación de herramientas para acelerar su adopción.",
          ],
        },
        {
          id: 2,
          role: "Data Science Intern",
          company: "Akton Partners",
          location: "Ciudad de México",
          period: "Ago 2024 — Nov 2024",
          highlights: [
            "Exploré tecnologías para soluciones financieras, en particular LLMs y AutoML en aplicaciones web.",
            "Desarrollé una función de resúmenes de estados financieros con IA, usando varios LLMs, en una aplicación web financiera.",
            "Desarrollé una función de entrenamiento automatizado para clasificar tipos de movimientos en estados financieros dentro de una aplicación web.",
          ],
        },
        {
          id: 3,
          role: "System Development Intern",
          company: "Oficina de Comunicación del ITAM",
          location: "Ciudad de México",
          period: "Feb 2024 — Nov 2024",
          highlights: [
            "Administré e implementé bases de datos, con énfasis en el análisis y la exploración de datos para apoyar la toma de decisiones.",
            "Desarrollé procesos ETL automatizados para generar reportes de análisis de métricas web.",
            "Desarrollé soluciones web con APIs que conectan distintas aplicaciones para monitorear la asistencia a eventos en tiempo real.",
            "Di mantenimiento a servicios web en operación y a sistemas de generación de reportes.",
          ],
        },
      ],
    },
    education: {
      title: "Educación",
      degree: "Licenciatura en Ciencia de Datos",
      school: "Instituto Tecnológico Autónomo de México (ITAM)",
      location: "Ciudad de México",
      period: "Graduado nov 2025",
      gradeLabel: "Calificación",
      grade: "9/10",
      courseworkTitle: "Cursos relevantes",
      coursework: [
        "Estructuras de Datos y Algoritmos",
        "Aprendizaje de Máquina",
        "Inteligencia Artificial",
        "Estructuras de Datos Avanzadas",
        "Bases de Datos Relacionales y No Relacionales",
        "Minería de Datos",
        "Chatbots y Aprendizaje Automatizado",
        "Cómputo Paralelo",
        "Arquitectura de Datos",
        "Introducción al Desarrollo Web",
      ],
      certificationsTitle: "Certificaciones",
      certificationsIntro:
        "Credenciales que respaldan el trabajo en nube y analítica.",
      certifications: [
        {
          id: 1,
          name: "AWS Academy Graduate – Data Engineering",
          issuer: "Amazon Web Services (AWS)",
          date: "Mayo 2025",
        },
        {
          id: 2,
          name: "AWS Academy Graduate – Cloud Foundations",
          issuer: "Amazon Web Services (AWS)",
          date: "Marzo 2025",
        },
        {
          id: 3,
          name: "Fundamentos de Marketing Digital",
          issuer: "IAB México",
          date: "Agosto 2026",
        },
      ],
    },
    skills: {
      title: "Habilidades",
      downloadResume: "Descargar CV",
      categories: [
        {
          id: 1,
          title: "Análisis y Estadística",
          skills: ["Python", "R", "SQL (Advanced)", "MongoDB", "Cassandra (CQL)"],
        },
        {
          id: 2,
          title: "Ingeniería de Datos",
          skills: ["AWS", "Docker", "Git", "Bash", "ETL Pipelines"],
        },
        {
          id: 3,
          title: "Analítica avanzada e IA",
          skills: ["Aprendizaje de Máquina", "AutoML", "LLMs"],
        },
        {
          id: 4,
          title: "Desarrollo Web",
          skills: ["React", "TypeScript", "Node.js", "HTML/CSS"],
        },
      ],
    },
    projects: {
      title: "Proyectos",
      subtitle:
        "Selección de trabajo en sistemas de trading, IA, plataformas de datos y automatización.",
      allProjects: "Todos los proyectos",
      empty: "Aún no hay proyectos de GitHub para mostrar...",
      viewOnGithub: "Ver en GitHub",
      liveDemo: "Demo en vivo",
      featured: {
        DayTradingBot: {
          title: "Bot de Day Trading",
          description:
            "Entorno de trading con aprendizaje por refuerzo, datos de mercado de Alpaca, agentes de Stable-Baselines3 y visualización del portafolio.",
          tags: ["Python", "RL", "Alpaca", "Finanzas"],
        },
        IA: {
          title: "Proyectos de IA",
          description:
            "Código y documentación del curso de Inteligencia Artificial del ITAM — experimentos y aplicaciones de IA.",
          tags: ["Python", "IA", "ITAM"],
        },
        proyectoNoSqlo2023: {
          title: "REST Countries NoSQL",
          description:
            "Proyecto de bases de datos no relacionales que explora y modela datos de países con la REST Countries API.",
          tags: ["Python", "NoSQL", "APIs"],
        },
        gitActions: {
          title: "Tutorial de GitHub Actions",
          description:
            "Tutorial práctico para crear flujos de CI automatizados con GitHub Actions — ampliamente reutilizado por compañeros.",
          tags: ["Python", "CI/CD", "GitHub Actions"],
        },
      },
    },
    interests: {
      title: "Intereses",
      items: [
        {
          id: 1,
          title: "Música",
          description: "Melómano de toda la vida — la música es parte de cada día.",
          image: "notasMusicales",
        },
        {
          id: 2,
          title: "Cine y TV",
          description:
            "Me encantan las series y películas, especialmente las sitcoms.",
          image: "filmLogo",
        },
        {
          id: 3,
          title: "Ciencia",
          description:
            "Curioso por entender el mundo a través del descubrimiento científico.",
          image: "matraz",
        },
        {
          id: 4,
          title: "Datos",
          description:
            "Apasionado por usar datos para resolver problemas del mundo real.",
          image: "datos",
        },
      ],
    },
    writing: {
      title: "Escritura",
      articleTitle: "Ransomware y la computación cuántica",
      articleDescription:
        "Un artículo sobre la computación cuántica como herramienta para luchar contra el ransomware.",
      readMore: "Leer en LinkedIn",
    },
    contact: {
      title: "Contacto",
      heading: "Hablemos",
      blurb:
        "Abierto a oportunidades en ciencia de datos, analítica y productos impulsados por IA.",
      emailCta:
        "¿Prefieres correo? Escríbeme directamente y te responderé pronto.",
      emailButton: "Enviar correo a",
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      nameInvalid: "El nombre debe tener al menos un carácter.",
      email: "Correo electrónico",
      emailPlaceholder: "alguien@ejemplo.com",
      emailInvalid: "Ingresa un correo válido.",
      message: "Mensaje",
      messagePlaceholder: "Tu mensaje...",
      messageInvalid: "Escribe un mensaje válido.",
      submit: "Enviar",
      success: "¡Listo! Te contactaré pronto.",
    },
    footer: {
      rights: "Todos los derechos reservados",
    },
    allProjectsPage: {
      title: "Todos los proyectos",
      search: "Nombre del proyecto",
    },
    documentTitle: "Científico de Datos",
  },
};

export function getResumeUrl(lang) {
  return lang === "es"
    ? `${process.env.PUBLIC_URL}/resume-es.pdf`
    : `${process.env.PUBLIC_URL}/resume.pdf`;
}
