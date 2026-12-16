export const repositoryUrl = "https://github.com/rickylobu/bi-adventureworks-finance";
export const dataSourceUrl =
  "https://learn.microsoft.com/en-us/sql/samples/adventureworks-install-configure";

export type Language = "en" | "es";

const en = {
  documentTitle: "AdventureWorks finance portfolio",
  title: "Finance reporting on AdventureWorks, from source tables to Power BI",
  intro:
    "A portfolio project by Ricardo López Arriaga Bueno covering SQL, dimensional modeling, DAX and reporting, with every step in the open.",
  lineage: "How the data reaches the report",
  available: "Available",
  inProgress: "In progress",
  stages: {
    source: {
      name: "AdventureWorks2025",
      text: "Microsoft's public sample database, restored and checked automatically.",
      link: "About the data",
    },
    sql: {
      name: "SQL transformations",
      text: "Tables, views and tests that shape the data for analysis.",
      link: "Browse the SQL",
    },
    model: {
      name: "Semantic model",
      text: "Star schema and DAX measures, versioned as a Power BI project.",
      link: "Browse the model",
    },
    report: {
      name: "Report",
      text: "Interactive Power BI pages that answer business questions.",
      link: "Go to the report",
    },
  },
  reportTitle: "Report",
  reportFrame: "Interactive Power BI report",
  openReport: "Open the report in a new tab",
  newTab: "opens in a new tab",
  noReport:
    "The live report is not published yet. The work in progress is in the repository.",
  followWork: "Follow the work on GitHub",
  screenshots: "Screenshots",
  videos: "Walkthroughs",
  code: "Selected SQL and DAX",
  decisions: "Design decisions",
  decisionList: [
    {
      file: "0001-organizational-chart-root-and-filtering.md",
      title: "A single root for the organization chart",
      text: "How the employee hierarchy keeps one visible top when filters apply.",
    },
    {
      file: "0002-publishing-and-cicd.md",
      title: "Publishing and automated checks",
      text: "Why the site runs on GitHub Pages and what is validated on each change.",
    },
  ],
  download: "Download the Power BI file from Releases",
  source: "Source code on GitHub",
};

const es: typeof en = {
  documentTitle: "Portafolio de finanzas con AdventureWorks",
  title: "Reportes financieros sobre AdventureWorks, de las tablas de origen a Power BI",
  intro:
    "Proyecto de portafolio de Ricardo López Arriaga Bueno sobre SQL, modelado dimensional, DAX y reportes, con cada paso a la vista.",
  lineage: "Cómo llegan los datos al reporte",
  available: "Disponible",
  inProgress: "En preparación",
  stages: {
    source: {
      name: "AdventureWorks2025",
      text: "Base de datos de muestra de Microsoft, restaurada y revisada automáticamente.",
      link: "Sobre los datos",
    },
    sql: {
      name: "Transformaciones SQL",
      text: "Tablas, vistas y pruebas que preparan los datos para el análisis.",
      link: "Ver el SQL",
    },
    model: {
      name: "Modelo semántico",
      text: "Esquema en estrella y medidas DAX, versionados como proyecto de Power BI.",
      link: "Ver el modelo",
    },
    report: {
      name: "Reporte",
      text: "Páginas interactivas de Power BI que responden preguntas de negocio.",
      link: "Ir al reporte",
    },
  },
  reportTitle: "Reporte",
  reportFrame: "Reporte interactivo de Power BI",
  openReport: "Abrir el reporte en otra pestaña",
  newTab: "se abre en otra pestaña",
  noReport:
    "El reporte en vivo todavía no está publicado. El avance está en el repositorio.",
  followWork: "Seguir el avance en GitHub",
  screenshots: "Capturas",
  videos: "Recorridos en video",
  code: "SQL y DAX destacados",
  decisions: "Decisiones de diseño",
  decisionList: [
    {
      file: "0001-organizational-chart-root-and-filtering.md",
      title: "Una sola raíz para el organigrama",
      text: "Cómo la jerarquía de empleados conserva una sola cima al filtrar.",
    },
    {
      file: "0002-publishing-and-cicd.md",
      title: "Publicación y revisiones automáticas",
      text: "Por qué el sitio usa GitHub Pages y qué se valida en cada cambio (en inglés).",
    },
  ],
  download: "Descargar el archivo de Power BI desde Releases",
  source: "Código fuente en GitHub",
};

export const content: Record<Language, typeof en> = { en, es };
