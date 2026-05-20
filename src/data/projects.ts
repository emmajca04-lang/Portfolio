export interface CaseStudyPanel {
  id: number;
  title: string;
  description: string;
  image: string;
  tag?: string;
}

export interface ProjectDetail {
  label: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  year: string;
  shortDescription: string;
  description: string;
  cover: string;
  tags: string[];
  category: "digital" | "editorial";
  mockupImage?: string;
  details: ProjectDetail[];
  caseStudyPanels?: CaseStudyPanel[];
}

export const projects: Project[] = [
  {
    id: "simpsons-quote-app",
    title: "App de frases de Los Simpson",
    slug: "simpsons-quote-app",
    year: "2025",
    shortDescription: "Aplicación web en React y TypeScript centrada en componentes, estado e interfaz adaptable.",
    description:
      "Aplicación interactiva desarrollada con React y TypeScript que obtiene y muestra citas aleatorias de Los Simpson. El proyecto se centra en la estructura de componentes, la gestión de estado y una interfaz clara construida con Tailwind y shadcn/ui. Se priorizan la claridad visual, la reutilización y la adaptación a distintos tamaños de pantalla.",
    cover: "/imagenes/MockupSimpson.jpg",
    tags: ["React", "TypeScript", "Tailwind", "shadcn/ui"],
    category: "digital",
    mockupImage: "/imagenes/MockupSimpson.jpg",
    details: [
      {
        label: "Objetivo",
        items: ["Practicar una aplicación React organizada por componentes, estado y vistas reutilizables."],
      },
      {
        label: "Mi aportación",
        items: ["Diseñé la interfaz, estructuré las pantallas y trabajé la navegación entre contenido, tarjetas y detalles."],
      },
      {
        label: "Herramientas",
        items: ["React", "TypeScript", "Tailwind", "shadcn/ui"],
      },
      {
        label: "Aprendizaje",
        items: ["Mejoré la gestión de estado, la composición de componentes y la adaptación responsive."],
      },
    ],
    caseStudyPanels: [
      {
        id: 1,
        title: "Portada",
        description: "Portada principal con llamada a la acción destacada y botón para guardar citas icónicas.",
        image: "/imagenes/simpsons/SimPage1.png",
        tag: "Portada",
      },
      {
        id: 2,
        title: "Página informativa",
        description: "Tarjetas apiladas con los personajes, filtros y microinteracciones tipo arcade.",
        image: "/imagenes/simpsons/SimPage2.png",
        tag: "Información",
      },
      {
        id: 3,
        title: "Tarjetas de personajes",
        description: "Sección dedicada a variables de color, botones animados y varios temas claro/oscuro.",
        image: "/imagenes/simpsons/SimPage3.png",
        tag: "Sistema UI",
      },
      {
        id: 4,
        title: "Información de personajes",
        description: "Vista centrada en fichas de personaje, jerarquía visual y detalles de interfaz.",
        image: "/imagenes/simpsons/SimPage4.png",
        tag: "Detalle",
      },
    ],
  },
  {
    id: "batman-vehicles",
    title: "Vehículos de Batman",
    slug: "batman-vehicles",
    year: "2025",
    shortDescription: "Landing page responsive centrada en composición visual, estructura modular y navegación clara.",
    description:
      "Página conceptual centrada en la exploración de sistemas de maquetación mediante Flexbox y Grid. El proyecto trabaja la jerarquía visual, el espaciado y la modularidad, manteniendo una estructura adaptable en distintos tamaños de pantalla. El foco principal está en la claridad de la navegación y la organización visual.",
    cover: "/imagenes/batman/BatmanMockup.jpg",
    tags: ["Maquetación", "CSS", "Tailwind"],
    category: "digital",
    mockupImage: "/imagenes/batman/BatmanMockup.jpg",
    details: [
      {
        label: "Objetivo",
        items: ["Crear una landing responsive con una jerarquía visual clara y una composición dinámica."],
      },
      {
        label: "Mi aportación",
        items: ["Organicé el contenido en secciones, diseñé las tarjetas y resolví la estructura con Grid y Flexbox."],
      },
      {
        label: "Herramientas",
        items: ["HTML", "CSS", "Tailwind", "Responsive design"],
      },
      {
        label: "Aprendizaje",
        items: ["Reforcé criterios de espaciado, ritmo visual y adaptación de una composición a distintos tamaños."],
      },
    ],
    caseStudyPanels: [
      {
        id: 1,
        title: "Portada",
        description: "Sección principal con degradados inspirados en la batseñal y botones de llamada a la acción en ángulo.",
        image: "/imagenes/batman/BatPage1.png",
        tag: "",
      },
      {
        id: 2,
        title: "Muestra de vehículos",
        description: "Cuadrícula responsive que destaca tarjetas del Batmóvil, el Batwing y la motocicleta.",
        image: "/imagenes/batman/BatPage2.png",
        tag: "Cuadrícula",
      },
      {
        id: 3,
        title: "Navegación visual interactiva",
        description: "Diseño tipo acordeón para especificaciones con contornos neón al pasar el cursor.",
        image: "/imagenes/batman/BatPage3.png",
        tag: "Detalles",
      },
    ],
  },
  {
    id: "editorial-1",
    title: "Tyler, The Creator",
    slug: "editorial-revista-am",
    year: "2024",
    shortDescription: "Proyecto editorial inspirado en el universo visual de Tyler, The Creator.",
    description:
      "Proyecto experimental que combina tipografía expresiva, composiciones dinámicas y referencias retro. El diseño explora ritmo, contraste y decisiones tipográficas como herramienta narrativa. Una traducción visual del imaginario musical al lenguaje editorial.",
    cover: "/imagenes/tyler/TylerMockup.png",
    tags: ["Editorial", "Impreso", "InDesign"],
    category: "editorial",
    details: [
      {
        label: "Objetivo",
        items: ["Traducir un universo musical y visual a una pieza editorial con identidad propia."],
      },
      {
        label: "Mi aportación",
        items: ["Desarrollé la dirección visual, las composiciones, el tratamiento tipográfico y la narrativa de la revista."],
      },
      {
        label: "Herramientas",
        items: ["InDesign", "Photoshop", "Retícula editorial", "Composición tipográfica"],
      },
      {
        label: "Aprendizaje",
        items: ["Exploré cómo la tipografía, el color y el ritmo de página pueden comunicar personalidad y tono."],
      },
    ],
    caseStudyPanels: [
      {
        id: 1,
        title: "Maquetaciones",
        description: "Tipografía gruesa con texturas retro y paleta saturada inspirada en Flower Boy.",
        image: "/imagenes/tyler/TylerMockup1.jpg",
        tag: "Portada",
      },
      {
        id: 2,
        title: "Doble página fotográfica",
        description: "Collage con recortes y cuadrículas diagonales que guían la lectura.",
        image: "/imagenes/tyler/Tyler2.png",
        tag: "Doble página",
      },
      {
        id: 3,
        title: "Tipografía experimental",
        description: "Sistema de codificación por color para letras, citas y capitulares.",
        image: "/imagenes/tyler/Tyler3.png",
        tag: "Sistema",
      },
    ],
  },
  {
    id: "editorial-2",
    title: "La Propiedad Intelectual",
    slug: "editorial-informatico-storytelling",
    year: "2025",
    shortDescription: "Proyecto editorial de análisis sobre propiedad intelectual aplicado al ámbito creativo.",
    description:
      "Una pieza editorial que traduce un tema legal complejo a un formato claro y visual. El proyecto organiza conceptos clave (derechos morales y patrimoniales, cesiones, licencias, plagio, uso legítimo y créditos) mediante jerarquía tipográfica, módulos y recursos gráficos para facilitar lectura, estudio y consulta. Pensado como material informativo y kit de herramientas para perfiles creativos que publican, diseñan o editan.",
    cover: "/imagenes/propiedad/PropiedadMockup0.png",
    tags: ["Revista", "Impreso", "InDesign"],
    category: "editorial",
    details: [
      {
        label: "Objetivo",
        items: ["Convertir información legal compleja en una publicación clara, visual y fácil de consultar."],
      },
      {
        label: "Mi aportación",
        items: ["Organicé los temas, jerarquicé el contenido y diseñé módulos visuales para facilitar la lectura."],
      },
      {
        label: "Herramientas",
        items: ["InDesign", "Ilustración vectorial", "Jerarquía editorial", "Maquetación"],
      },
      {
        label: "Aprendizaje",
        items: ["Practiqué cómo sintetizar información densa y hacerla más accesible desde el diseño."],
      },
    ],
    caseStudyPanels: [
      {
        id: 1,
        title: "Maquetaciones",
        description: "Ilustraciones en vector con anotaciones manuscritas.",
        image: "/imagenes/propiedad/PropiedadMockup1.jpg",
        tag: "Ilustración",
      },
      {
        id: 2,
        title: "Texturas",
        description: "Texturas impresas y superposiciones para dar sensación táctil.",
        image: "/imagenes/propiedad/PropiedadMockup2.jpg",
        tag: "Materialidad",
      },
    ],
  },
  {
    id: "editorial-3",
    title: "El lenguaje de las flores",
    slug: "editorial-atlas-interactivo",
    year: "2025",
    shortDescription: "Atlas botánico experimental con narrativa visual e interacción.",
    description:
      "Proyecto editorial interactivo en formato EPUB que explora el simbolismo de las flores mediante narrativa visual, texto poético y elementos interactivos. El proyecto combina composición editorial, navegación digital y recursos multimedia para crear una experiencia de lectura inmersiva y contemplativa donde imagen, emoción e interacción se integran en un mismo entorno.",
    cover: "/imagenes/flowers/FlowerMockup0.png",
    tags: ["Infografía", "Narrativa visual"],
    category: "editorial",
    details: [
      {
        label: "Objetivo",
        items: ["Crear un EPUB interactivo que combine lectura editorial, simbolismo floral y experiencia digital."],
      },
      {
        label: "Mi aportación",
        items: ["Diseñé la narrativa visual, la composición de páginas y los recursos interactivos y multimedia."],
      },
      {
        label: "Herramientas",
        items: ["EPUB", "InDesign", "Narrativa visual", "Recursos multimedia"],
      },
      {
        label: "Aprendizaje",
        items: ["Trabajé la relación entre imagen, emoción e interacción dentro de un formato de lectura digital."],
      },
    ],
    caseStudyPanels: [
      {
        id: 1,
        title: "Animaciones",
        description: "Visualización circular que relaciona aromas con estaciones.",
        image: "/imagenes/flowers/Flower1.png",
        tag: "Visualización de datos",
      },
      {
        id: 2,
        title: "Glosario botánico",
        description: "Tipografías serif y sans combinadas con anotaciones científicas.",
        image: "/imagenes/flowers/Flower2.png",
        tag: "Editorial",
      },
      {
        id: 3,
        title: "Poemas visuales",
        description: "Combinación de fotografía macro y versos intervenidos.",
        image: "/imagenes/flowers/Flower3.png",
        tag: "Poesía",
      },
    ],
  },
];
