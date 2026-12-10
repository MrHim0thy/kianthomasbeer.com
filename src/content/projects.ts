// One source of truth for project cards, ordering, filters, and detail metadata.
export const categories = ['All', 'Data & Analytics', 'Technology', 'Research', 'Creative', 'Personal', 'Machine Learning', 'Predictive Analytics'];
export interface ProjectIllustration {
  src: string;
  alt: string;
  width: number;
  height: number;
  background?: string;
}
export interface Project {
  slug: string;
  title: string;
  description: string;
  category: string;
  categories: string[];
  tools: string[];
  number: string;
  kind: string;
  illustration?: ProjectIllustration;
  // Controls both public listings. Unpublished entries retain their data and detail routes.
  published?: boolean;
  featuredOnHome?: boolean;
  displayOrder: number;
  problem?: string;
  approach?: string;
  results?: string;
  institution?: string;
  year?: number;
  overview?: string;
}
// Add new entries here. Lower displayOrder values appear first.
const projectEntries: Project[] = [
  {slug:'world-plate-chronicles',title:'World Plate Chronicles',description:'Exploring food, culture and creativity through cooking, photography and culinary storytelling.',category:'Creative',categories:['Creative','Personal'],tools:['Cooking','Photography','Content Creation'],number:'07',kind:'world-plate',published:true,featuredOnHome:false,displayOrder:7,illustration:{src:'/images/world-plate/thumbnail.webp',alt:'Actual home-cooked paella with the World Plate Chronicles globe-and-plate logo',width:1600,height:900}},
  {
    slug: 'predicting-customer-loyalty',
    title: 'Predicting Customer Loyalty',
    description: "Can a customer's purchasing behavior predict whether they'll come back? Comparing statistical and machine learning models to understand customer retention using real-world retail transactions.",
    category: 'Machine Learning',
    categories: ['Machine Learning', 'Predictive Analytics'],
    tools: ['Python', 'R', 'scikit-learn', 'PyTorch', 'Statistical Modeling'],
    number: '06',
    kind: 'customer-loyalty',
    published: true,
    displayOrder: 6,
    year: 2025,
    illustration: { src: '/images/projects/customer-loyalty.jpg', alt: 'Textured shopping cart with blue bars and a line graph; conceptual illustration, not measured project data', width: 1672, height: 941, background: 'var(--surface)'  },
  },
  {
    slug: 'math-everyday',
    title: 'Math Everyday: Visual Stories of Daily Life',
    description: 'Everyday routines become visual stories of proportion, rhythm, language, and time—with original R figures and source transparency notes.',
    category: 'Creative',
    categories: ['Creative', 'Data & Analytics', 'Personal'],
    tools: ['R', 'ggplot2', 'wordcloud2', 'treemapify'],
    number: '05',
    kind: 'math-everyday',
    illustration: { src: '/images/projects/math-everyday.jpg', alt: 'Textured blue-and-mustard donut chart, line graph, and treemap; illustrative, not measured data', width: 1671, height: 941, background: 'var(--page-bg)'  },
    displayOrder: 5,
  },
  {
    "slug": "virginia-air-quality",
    "title": "Air Pollution & Respiratory ER Visits",
    "description": "Investigating how particulate matter, seasonality, and socioeconomic factors relate to respiratory emergency department visits across Virginia.",
    "category": "Data & Analytics",
    "categories": [
      "Data & Analytics",
      "Research"
    ],
    "tools": [
      "R",
      "Statistical Modeling",
      "Geospatial Analysis"
    ],
    "number": "04",
    "kind": "air-quality",
    "year": 2026,
    illustration: { src: '/images/projects/virginia-air-quality.jpg', alt: 'Textured burgundy Virginia silhouette with industrial smokestacks and a line graph; illustrative, not a data map', width: 1671, height: 941, background: '#edeaff' },
    "institution": "University of Virginia",
    "overview": "Project overview coming soon. Documentation for this completed statistics capstone will be added here.",
    "displayOrder": 1
  },
  {
    "slug": "business-intelligence",
    published: false,
    "title": "Business Intelligence & Forecasting",
    "category": "Data & Analytics",
    "number": "01",
    "kind": "forecast",
    "description": "Turning complex data into a clearer view of what comes next.",
    "tools": [
      "Python",
      "SQL",
      "Forecasting"
    ],
    "problem": "This project focuses on data cleaning, forecasting, and business reporting.",
    "approach": "Python and SQL support the data preparation and forecasting workflow. A detailed account of the source data, models, and reporting process will be added here.",
    "results": "Results and validated outcomes have not yet been provided.",
    "categories": [
      "Data & Analytics"
    ],
    "displayOrder": 2
  },
  {
    "slug": "what-makes-a-hit-song",
    illustration: { src: '/images/projects/hit-song.jpg', alt: 'Textured vinyl record, sage bars, and cream audio waveform; illustrative, not measured music data', width: 1671, height: 941, background: '#0b0e13' },
    "title": "What Makes a Hit Song?",
    "category": "Research",
    "number": "02",
    "kind": "music",
    "description": "An exploration of music, popularity, and the patterns behind the charts.",
    "tools": [
      "R",
      "Visualization",
      "Music analytics"
    ],
    "problem": "Explore music analytics across Spotify, Billboard, and YouTube.",
    "approach": "The project uses R and data visualization to investigate music popularity. Dataset details and analytical methods are awaiting documentation.",
    "results": "Findings and validated outcomes have not yet been provided.",
    "categories": [
      "Research"
    ],
    "displayOrder": 3
  },
  {
    "slug": "neurodecide",
    published: false,
    "title": "NeuroDecide",
    "category": "Technology",
    "number": "03",
    "kind": "neuro",
    "description": "Connecting assessment data to a more thoughtful reporting workflow.",
    "tools": [
      "Automation",
      "Statistics",
      "Reporting"
    ],
    "problem": "Assessment processing involves scoring, statistical analysis, and client report generation.",
    "approach": "This project concerns automated assessment processing and reporting. Implementation details and Kian’s specific contributions will be added when supplied.",
    "results": "Results and validated outcomes have not yet been provided.",
    "categories": [
      "Technology"
    ],
    "displayOrder": 4
  }
];

// Derive routes from the slug so a route never drifts from its project ID.
export const getProjectRoute = (project: Project) => `/projects/${project.slug}`;
export const getProjectCategories = (project: Project) => project.categories;
export const projects = [...projectEntries].sort((a, b) => a.displayOrder - b.displayOrder);
// New projects are listed by default. Set published: false to keep one out of all listing filters.
// Every safe slug resolves through the existing /projects/:slug detail route.
export function getPublishedProjects(collection: readonly Project[]) {
  return collection.filter(project => project.published !== false && typeof project.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug))
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
export const publishedProjects = getPublishedProjects(projects);
// Selected Work grows with the published collection, showing at most six entries.
export const featuredProjects = publishedProjects.filter(project => project.featuredOnHome !== false).slice(0, 6);
