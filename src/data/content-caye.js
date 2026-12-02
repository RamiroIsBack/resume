// Content for /equipo/caye (Caye Ruiz). Same shape as content.js; the app picks one or the other through
// src/data/people.js. Lists this page doesn't use are left empty and their sections are hidden.

export const profile = {
  id: "caye",
  name: "Caye Ruiz",
  jobTitle: "Software engineering",
  jobTitle_es: "Software e ingeniería",
  jobTitle2: "with AI · Android",
  jobTitle2_es: "con IA · Android",
  city: "Elche",
  country: "Alicante, Spain",
  country_es: "Alicante, España",
  map: {
    lat: 38.2669,
    lng: -0.6983,
    url: "https://www.google.com/maps/place/Elche,+Alicante/@38.2669,-0.6983,13z",
  },
  portraitOrientation: "portrait",
};

export const introPic = {
  nombre: "introPic",
  urlPic: "/images/cv/hero-caye.webp",
  width: 1200,
  height: 630,
};

export const summaryPic = {
  nombre: "summaryPic",
  urlPic: "/images/cv/caye-portrait.webp",
  width: 799,
  height: 1000,
  bio: "Around 20 years building software, in Spain, Switzerland and Finland.\nI'm a senior Android engineer: architecture, code quality and apps that stay healthy release after release. For almost seven years I led the Android app of Kivra in Finland end to end, with over 99.9 % crash-free sessions and monthly releases.\nI've also founded and run a tech company, coached teams of 30+ developers and mentored people from junior to senior.\nToday I work from Elche as an independent consultant (Bitdesal) and, within Cauce IA, I bring the software engineering side: solid architecture, automated testing and AI-assisted workflows for reviews, scaffolding and documentation.",
  bio_es: "Unos 20 años construyendo software, en España, Suiza y Finlandia.\nSoy ingeniero Android senior: arquitectura, calidad de código y apps que siguen sanas release tras release. Durante casi siete años lideré de punta a punta la app Android de Kivra en Finlandia, con más del 99,9 % de sesiones sin fallos y releases mensuales.\nTambién he fundado y dirigido una empresa tecnológica, he hecho de coach para equipos de más de 30 desarrolladores y he acompañado a personas de junior a senior.\nHoy trabajo desde Elche como consultor independiente (Bitdesal) y, dentro de Cauce IA, aporto la parte de ingeniería de software: arquitectura sólida, testing automático y flujos asistidos por IA para revisión, scaffolding y documentación.",
};

export const sideBar = {
  nombre: "sideBar",
  urlArrowClose: "/images/cv/arrow-close.svg",
  urlArrowOpen: "/images/cv/arrow-open.webp",
};

export const copyList = [introPic, summaryPic, sideBar];

// ─── SKILLS (rendered as "stack" cards: no percentage bars) ──────────────────

export const servicesList = [
  {
    nombre: "AndroidEngineering",
    nombreToShow: "Android & software engineering",
    nombreToShow_es: "Android e ingeniería de software",
    type: "stack",
    tools: [
      { icon: "📱", name: "Kotlin · Java", category: "Languages", category_es: "Lenguajes", desc: "Android in production for over a decade, from SDKs to consumer apps.", desc_es: "Android en producción durante más de una década, de SDKs a apps de consumo." },
      { icon: "🧩", name: "Jetpack Compose", category: "UI", category_es: "UI", desc: "Modern declarative UI, Coroutines and Flow.", desc_es: "UI declarativa moderna, Coroutines y Flow." },
      { icon: "🏛️", name: "Clean Architecture", category: "Architecture", category_es: "Arquitectura", desc: "MVVM, modular apps and SDK / API design.", desc_es: "MVVM, apps modulares y diseño de SDK / API." },
      { icon: "✅", name: "Testing · BDD", category: "Quality", category_es: "Calidad", desc: "Automated tests from unit to UI, behaviour-driven specs.", desc_es: "Tests automáticos de unidad a UI, especificaciones BDD." },
      { icon: "🚀", name: "CI/CD", category: "Delivery", category_es: "Entrega", desc: "GitHub Actions and Jenkins pipelines; monthly releases for seven years.", desc_es: "Pipelines con GitHub Actions y Jenkins; releases mensuales durante siete años." },
      { icon: "🤖", name: "AI-assisted engineering", name_es: "Ingeniería asistida por IA", category: "AI", category_es: "IA", desc: "AI in the workflow for code review, scaffolding and documentation.", desc_es: "IA en el flujo de trabajo para revisión de código, scaffolding y documentación." },
      { icon: "🧑‍🏫", name: "Team scaling · mentoring", name_es: "Escalado de equipos · mentoring", category: "People", category_es: "Personas", desc: "Competence coach for 30+ developers; mentoring from junior to senior.", desc_es: "Competence coach de más de 30 desarrolladores; mentoring de junior a senior." },
    ],
  },
  {
    nombre: "Languages",
    nombreToShow: "Languages",
    nombreToShow_es: "Idiomas",
    type: "stack",
    tools: [
      { icon: "💬", name: "Spanish", name_es: "Español", category: "Native", category_es: "Nativo", desc: "", desc_es: "" },
      { icon: "💬", name: "English", name_es: "Inglés", category: "C1", category_es: "C1", desc: "", desc_es: "" },
      { icon: "💬", name: "Finnish", name_es: "Finlandés", category: "B2", category_es: "B2", desc: "", desc_es: "" },
      { icon: "💬", name: "Valencian / Catalan", name_es: "Valenciano / catalán", category: "B1", category_es: "B1", desc: "", desc_es: "" },
    ],
  },
];

// No project cards on this page (section hidden).
export const worksList = [];
export const aiProjectsList = [];
export const collaboratorsList = [];
export const talksList = [];

// ─── TIMELINE ────────────────────────────────────────────────────────────────
// Row-based timeline (see TimeLineContainer): one row per year mark, with an optional work item
// (left column) and studies item (right column). Most recent first.

export const timeLineList = [];

export const timeLineRows = [
  {
    year: "2025",
    work: {
      nombre: "Independent Android consultant — Bitdesal",
      nombre_es: "Consultor Android independiente — Bitdesal",
      description: "Elche. Senior Android architecture, code quality and AI-assisted workflows for review, scaffolding and documentation.",
      description_es: "Elche. Arquitectura Android senior, calidad de código y flujos con IA para revisión, scaffolding y documentación.",
      fechaInicio: "10/2025",
      fechaFin: "today",
      fechaFin_es: "actualidad",
      urlLink: "https://bitdesal.com/",
      urlPic: "",
    },
  },
  {
    year: "2019",
    work: {
      nombre: "Lead Android Developer — Kivra",
      nombre_es: "Lead Android Developer — Kivra",
      description: "Espoo, Finland. Owned the Finnish app end to end: over 99.9 % crash-free sessions, monthly releases for seven years, 100K+ downloads. Mentored a junior developer to senior.",
      description_es: "Espoo, Finlandia. App finlandesa de punta a punta: más del 99,9 % de sesiones sin fallos, releases mensuales durante siete años y más de 100K descargas. Mentor de un junior hasta senior.",
      fechaInicio: "05/2019",
      fechaFin: "09/2025",
      urlLink: "falta",
      urlPic: "",
    },
  },
  {
    year: "2017",
    work: {
      nombre: "Senior Software Developer — Optiscan Group",
      nombre_es: "Senior Software Developer — Optiscan Group",
      description: "Helsinki. Java for industrial logistics; proof of concept for AI parcel scanning (OCR and computer vision).",
      description_es: "Helsinki. Java para logística industrial; prueba de concepto de escaneo de paquetes con IA (OCR y visión).",
      fechaInicio: 2017,
      fechaFin: 2019,
      urlLink: "falta",
      urlPic: "",
    },
  },
  {
    year: "2015",
    work: {
      nombre: "Senior Web Developer & Competence Coach — Frosmo",
      nombre_es: "Senior Web Developer y Competence Coach — Frosmo",
      description: "Helsinki. Web development and coaching for the engineering team.",
      description_es: "Helsinki. Desarrollo web y coaching del equipo de ingeniería.",
      fechaInicio: 2015,
      fechaFin: 2017,
      urlLink: "falta",
      urlPic: "",
    },
  },
  {
    year: "2013",
    work: {
      nombre: "Lead Android Developer — Sankarimedia",
      nombre_es: "Lead Android Developer — Sankarimedia",
      description: "Helsinki. Set up CI/CD and automated testing from scratch.",
      description_es: "Helsinki. CI/CD y tests automáticos desde cero.",
      fechaInicio: 2013,
      fechaFin: 2014,
      urlLink: "falta",
      urlPic: "",
    },
  },
  {
    year: "2011",
    work: {
      nombre: "Founder & CTO — Awimbawe",
      nombre_es: "Fundador y CTO — Awimbawe",
      description: "Madrid. Co-founded a software company and led its technology.",
      description_es: "Madrid. Cofundador de una empresa de software y responsable de su tecnología.",
      fechaInicio: 2011,
      fechaFin: 2013,
      urlLink: "falta",
      urlPic: "",
    },
  },
  {
    year: "2009",
    work: {
      nombre: "Software Engineer (Lead) — Sicpa Security Solutions",
      nombre_es: "Software Engineer (Lead) — Sicpa Security Solutions",
      description: "Madrid / Lausanne. One of the five founding engineers of the Spanish hub; high-speed Track & Trace systems.",
      description_es: "Madrid / Lausana. Uno de los cinco ingenieros fundadores del hub español; Track & Trace de alta velocidad.",
      fechaInicio: 2009,
      fechaFin: 2013,
      urlLink: "falta",
      urlPic: "",
    },
  },
  {
    year: "2007",
    work: {
      nombre: "Web Developer — Comeks",
      nombre_es: "Web Developer — Comeks",
      description: "Helsinki.",
      description_es: "Helsinki.",
      fechaInicio: 2007,
      fechaFin: 2008,
      urlLink: "falta",
      urlPic: "",
    },
  },
  {
    year: "2006",
    work: {
      nombre: "Solution Architect — Entropia",
      nombre_es: "Solution Architect — Entropia",
      description: "Helsinki.",
      description_es: "Helsinki.",
      fechaInicio: 2006,
      fechaFin: 2009,
      urlLink: "falta",
      urlPic: "",
    },
  },
  {
    year: "2000",
    studies: {
      nombre: "Computer Engineering (Software Engineering)",
      nombre_es: "Ingeniería Informática (Ingeniería del Software)",
      description: "Universidad Alfonso X el Sabio, Madrid.",
      description_es: "Universidad Alfonso X el Sabio, Madrid.",
      fechaInicio: 2000,
      fechaFin: 2006,
      urlLink: "falta",
      urlPic: "/images/cv/tl-university.webp",
    },
  },
];

// ─── FOOTER (no phone number on this page) ───────────────────────────────────

export const footerList = [
  {
    nombre: "gMaps",
    urlLink: "https://www.google.com/maps/place/Elche,+Alicante/@38.2669,-0.6983,13z",
    urlPic: "/images/caye.webp",
  },
  {
    nombre: "email",
    urlLink: "caye@bitdesal.com",
    urlPic: "/images/cv/icon-mail.webp",
  },
  {
    nombre: "web",
    urlLink: "https://bitdesal.com/",
    label: "bitdesal.com",
    urlPic: "/images/cv/icon-web.svg",
  },
  {
    nombre: "booking",
    urlLink: "https://cal.com/bitdesal/30min",
    urlPic: "/images/cv/icon-calendar.svg",
  },
  {
    nombre: "linkedIn",
    urlLink: "https://www.linkedin.com/in/cayeruiz",
    urlPic: "/images/cv/icon-linkedin.webp",
  },
  {
    nombre: "gitHub",
    urlLink: "https://github.com/caye-bitdesal",
    urlPic: "/images/cv/icon-github.webp",
  },
];
