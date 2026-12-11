/** Prefix a public file path with the site's base path ("/" locally, "/work-portfolio/" on GitHub Pages). */
export const asset = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, '')
