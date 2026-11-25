export interface CaseStudyPanel {
  id: number;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  tag?: string;
}

export interface ProjectDetail {
  label: string;
  items: string[];
}

export interface CaseStudySection {
  title: string;
  description?: string;
  panels?: number[];
  layout?: "split";
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  year?: string;
  shortDescription: string;
  description: string;
  cover: string;
  coverAlt?: string;
  tags: string[];
  category: "digital" | "editorial";
  type?: string;
  tools?: string[];
  mockupImage?: string;
  heroPanel?: number;
  projectUrl?: string;
  epubUrl?: string;
  details: ProjectDetail[];
  caseStudyPanels?: CaseStudyPanel[];
  caseStudySections?: CaseStudySection[];
}

const sentiresImages = "/imagenes/archivo-de-los-sentires";
const remImages = "/imagenes/rem";

export const projects: Project[] = [
  {
    id: "archivo-de-los-sentires",
    slug: "archivo-de-los-sentires",
    title: "Archivo de los Sentires",
    year: "2026",
    shortDescription: "Un archivo emocional en pixel art que se recorre a través de tres habitaciones y un poema final.",
    description:
      "Archivo de los Sentires es mi Trabajo de Fin de Grado en Bellas Artes. Es una obra web interactiva inspirada en los videojuegos narrativos y el pixel art. Desde una sala central, puedes recorrer tres registros emocionales a tu ritmo y descubrir escenas ilustradas, diálogos y pequeñas interacciones. Una habitación oculta cierra el recorrido con un poema.",
    cover: `${sentiresImages}/LakeFinal.jpeg`,
    coverAlt: "Escena ilustrada del lago",
    tags: ["TFG", "Pixel art", "Narrativa interactiva"],
    category: "digital",
    type: "Obra web interactiva · Trabajo de Fin de Grado",
    tools: ["Figma", "HTML", "CSS", "JavaScript", "p5.js"],
    heroPanel: 3,
    projectUrl: "https://emmajca04-lang.github.io/archivo-de-los-sentires/",
    details: [
      { label: "Objetivo", items: ["Representar estados emocionales como espacios que se pueden explorar."] },
      {
        label: "Diseño y desarrollo",
        items: ["Creé el concepto, los escenarios, la interfaz y las interacciones. Diseñé el prototipo en Figma y desarrollé la web con HTML, CSS y JavaScript (p5.js)"],
      },
      { label: "Herramientas", items: ["Figma, HTML, CSS, JavaScript y p5.js."] },
      { label: "Resultado", items: ["Una experiencia web con tres registros y una sala final que se desbloquea durante el recorrido."] },
    ],
    caseStudyPanels: [
      {
        id: 1,
        title: "Portada",
        description: "Pantalla de entrada al archivo.",
        image: `${sentiresImages}/CoverFinal.jpeg`,
        imageAlt: "Logotipo de Archivo de los Sentires en la pantalla de entrada",
      },
      {
        id: 2,
        title: "Sala de acceso",
        description: "Las puertas dan acceso a los registros.",
        image: `${sentiresImages}/HubFinal.jpeg`,
        imageAlt: "Cuatro puertas en la sala de acceso al archivo",
      },
      {
        id: 3,
        title: "El lago",
        description: "El primer registro explora la calma y la introspección.",
        image: `${sentiresImages}/LakeFinal.jpeg`,
        imageAlt: "Escena ilustrada del lago",
      },
      {
        id: 4,
        title: "La flor",
        description: "Interacción con los pétalos en el registro del lago.",
        image: `${sentiresImages}/FloweFinal.jpeg`,
        imageAlt: "Flor con pétalos interactivos",
      },
      {
        id: 5,
        title: "La cafetería",
        description: "El segundo registro evoca la nostalgia y el agotamiento.",
        image: `${sentiresImages}/DinerFinal.jpeg`,
        imageAlt: "Interior de una cafetería con lluvia tras los cristales",
      },
      {
        id: 6,
        title: "Preparar café",
        description: "Minijuego para servir café y añadir azúcar.",
        image: `${sentiresImages}/CoffeeFinal.jpeg`,
        imageAlt: "Taza, cafetera y azúcar en el minijuego del café",
      },
      {
        id: 7,
        title: "Las vallas",
        description: "El tercer registro explora la saturación visual.",
        image: `${sentiresImages}/BillboardsFinal.jpeg`,
        imageAlt: "Vallas publicitarias bajo un cielo estrellado",
      },
      {
        id: 8,
        title: "El televisor",
        description: "Interacción con el televisor del tercer registro.",
        image: `${sentiresImages}/TvFinal.jpeg`,
        imageAlt: "Televisor antiguo en la interfaz del tercer registro",
      },
      {
        id: 9,
        title: "El poema",
        description: "Texto que cierra el recorrido por el archivo.",
        image: `${sentiresImages}/PoemFinal.jpeg`,
        imageAlt: "Poema en la pantalla final del archivo",
      },
    ],
    caseStudySections: [
      {
        title: "Entrada al archivo",
        description: "Desde la sala central, las puertas dan acceso a tres registros emocionales ilustrados en pixel art.",
        panels: [1, 2],
      },
      {
        title: "Calma e introspección",
        description: "En el registro del lago se puede interactuar con los pétalos de una flor.",
        panels: [4],
        layout: "split",
      },
      { title: "Nostalgia y agotamiento", panels: [5, 6] },
      { title: "Saturación visual", panels: [7, 8] },
      {
        title: "La sala final",
        description: "Una habitación oculta cierra el recorrido con un poema.",
        panels: [9],
      },
    ],
  },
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
  {
    id: "rem",
    title: "REM · Diseño editorial e interactivo",
    slug: "rem",
    shortDescription: "Proyecto sobre los sueños que reúne un libro experimental, una edición en EPUB y una experiencia de realidad aumentada.",
    description:
      "REM explora el mundo de los sueños a través de un libro físico, una publicación en EPUB y una experiencia de realidad aumentada desarrollada con Unity y Vuforia. El libro combina tipografía, imágenes, transparencias, capas de color y páginas recortadas para convertir la lectura en una experiencia visual y material",
    cover: `${remImages}/image00024.jpeg`,
    coverAlt: "Doble página de Terrores Nocturnos con una lámina translúcida",
    tags: ["Diseño editorial", "EPUB", "Realidad aumentada"],
    category: "editorial",
    type: "Proyecto editorial e interactivo",
    tools: ["Unity", "Vuforia"],
    heroPanel: 2,
    epubUrl: "/documentos/rem.epub",
    details: [
      { label: "Libro físico", items: ["Publicación experimental sobre el mundo de los sueños."] },
      { label: "Recursos visuales", items: ["Tipografía, imágenes, transparencias, capas de color y páginas recortadas."] },
      { label: "Publicación digital", items: ["Edición en formato EPUB."] },
      { label: "Realidad aumentada", items: ["Experiencia desarrollada con Unity y Vuforia."] },
    ],
    caseStudyPanels: [
      {
        id: 1,
        title: "Libro y estuche",
        description: "El estuche con forma de almohada se creó para el libro y remite al tema de los sueños.",
        image: `${remImages}/fotolibro05.png`,
        imageAlt: "Libro negro con una estrella blanca junto a su estuche con forma de almohada",
      },
      {
        id: 2,
        title: "Terrores Nocturnos",
        description: "Una lámina translúcida deja ver las imágenes de la doble página.",
        image: `${remImages}/image00024.jpeg`,
        imageAlt: "Una mano levanta la lámina de Terrores Nocturnos",
      },
      {
        id: 3,
        title: "Página roja recortada",
        description: "Los recortes dejan entrever la página inferior.",
        image: `${remImages}/image00014.jpeg`,
        imageAlt: "Trama roja troquelada sobre una página ilustrada",
      },
      {
        id: 4,
        title: "Lámina roja intercalada",
        description: "La lámina roja transparente está intercalada entre las páginas. No lleva impresión y modifica el color de lo que se ve debajo.",
        image: `${remImages}/image00016.jpeg`,
        imageAlt: "Lámina roja transparente sin impresión sobre una página del libro",
      },
      {
        id: 5,
        title: "Cita reflejada",
        description: "El reflejo de la cita procede del papel de efecto espejo de la página contigua.",
        image: `${remImages}/image00017.jpeg`,
        imageAlt: "Cita reflejada en el papel de efecto espejo de la página contigua",
      },
    ],
    caseStudySections: [
      {
        title: "El libro físico",
        description: "La publicación experimental combina tipografía, imágenes, transparencias y páginas recortadas para explorar el mundo de los sueños.",
        panels: [1],
        layout: "split",
      },
      { title: "Recortes y transparencias", panels: [3, 4] },
      { title: "Papel de efecto espejo", panels: [5], layout: "split" },
      {
        title: "EPUB y realidad aumentada",
        description: "El proyecto se completa con una edición digital en EPUB y una experiencia de realidad aumentada desarrollada con Unity y Vuforia.",
      },
    ],
  },
];
