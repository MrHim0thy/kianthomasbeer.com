# Curiosity Journal essays

The current journal is an editorial carousel, replacing the old example lesson dashboard. All three supplied essays live in `src/content/journal-articles.ts`, in entry order. Add another object there with a unique slug, entry number, title, category, description, cover path, accessible image description and complete body paragraphs. Prefix section headings with `## `. Reading time is calculated at 200 words per minute. Carousel, index, page titles and article navigation share this collection.

Optimized cover copies are in `public/images/journal`; the supplied originals remain untouched. The Monument Collective logo copy trims transparent margins without recoloring the artwork. The page uses no new dependencies, external fonts or generated images.

The legacy lesson importer/validation tools are retained separately for compatibility, but their example content and analytics component were removed. They do not populate the new essay carousel. Publish future essays through the article collection above.
