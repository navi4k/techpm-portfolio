/**
 * DELETED: This file is no longer used in the MDX architecture.
 * Components like <Hero>, <Callout>, etc. are now standard React components
 * provided via the MDXProvider mapping.
 */
export function preprocessContent(raw: string): any {
  return { markdown: raw, directives: [] };
}
