// Compatibility exports keep existing detail pages and page titles unchanged.
export { projects, featuredProjects, categories, getProjectCategories, getProjectRoute } from './content/projects';
export type { Project } from './content/projects';

export { articles } from './content/journal-articles';
export const readingTime = (body: string[]) => Math.max(1, Math.ceil(body.join(' ').split(/\s+/).length / 200));
// Add verified URLs and a resume in public/ when available. Null values render honest placeholders.
export const profile = {
 github: 'https://github.com/MrHim0thy',
 linkedin: 'https://www.linkedin.com/in/kian-thomasbeer/',
 email: 'kianthomasbeer@gmail.com',
 resume: '/Kian_Thomasbeer_Resume.pdf',
};
