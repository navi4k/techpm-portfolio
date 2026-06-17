/**
 * Normalize database-stored MDX before runtime evaluation.
 *
 * Some imported records were flattened into long single-line strings, which
 * breaks block markdown such as headings and horizontal rules. This helper
 * restores line breaks around common markdown and MDX block patterns so the
 * renderer can parse them correctly.
 */
export function preprocessContent(raw: string): string {
  if (!raw) return raw;

  let normalized = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // Some DB editors/importers persist escaped newlines literally.
  normalized = normalized.replace(/\\r\\n/g, '\n').replace(/\\r/g, '\n').replace(/\\n/g, '\n');

  // Ensure common MDX block tags sit on their own lines.
  normalized = normalized.replace(/\s*(<\/?(?:Callout|Center|KeyPoints)\b[^>]*>)\s*/g, '\n$1\n');
  normalized = normalized.replace(/\s*(<Image\b[^>]*\/>)\s*/g, '\n$1\n');
  normalized = normalized.replace(/\s*(<\/?(?:ul|ol|li)\b[^>]*>)\s*/g, '\n$1\n');

  // Restore standalone horizontal rules when imported content was flattened,
  // but do not touch markdown table separator rows such as `| --- | --- |`.
  normalized = normalized.replace(/(^|[^\|])\s---\s($|[^\|])/gm, (_match, before, after) => {
    return `${before}\n\n---\n\n${after}`;
  });
  normalized = normalized.replace(/\s+(#{1,6}\s)/g, '\n\n$1');

  // Restore flattened markdown tables imported as a single paragraph. We only
  // touch segments that clearly contain a GFM separator row and multiple pipes.
  normalized = normalized
    .split('\n\n')
    .map((segment) => {
      const trimmed = segment.trim();
      const pipeCount = (trimmed.match(/\|/g) || []).length;
      const hasTableSeparator = /\|[-:\s]+\|[-|:\s]*/.test(trimmed) || /\|\|\|?---\|/.test(trimmed);

      const lines = trimmed.split('\n').map((line) => line.trim()).filter(Boolean);
      const looksLikeValidMarkdownTable =
        lines.length >= 2 &&
        lines[0].startsWith('|') &&
        lines[1].startsWith('|') &&
        /^\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(lines[1]) &&
        lines.slice(2).every((line) => line.startsWith('|'));

      if (looksLikeValidMarkdownTable) {
        return segment;
      }

      if (pipeCount < 6 || !hasTableSeparator) {
        return segment;
      }

      let restored = trimmed;

      // Common flattened form from DB imports:
      // Heading text | col a | col b |||---|---|| row a | row b || row c | row d
      restored = restored.replace(/\s*\|\|\|?\s*(\|?[-:\s|]+)\s*\|\|/g, '\n|$1|\n');
      restored = restored.replace(/\s*\|\|\s*/g, ' |\n| ');

      // If a heading or label was glued to the header row, split before the first row.
      restored = restored.replace(/^(.+?)\s+\|([^|\n]+)\|([^|\n]+)\|\s*\n\|/s, (_match, lead, col1, col2) => {
        const leadText = lead.trim();
        const headerRow = `| ${col1.trim()} | ${col2.trim()} |`;
        return `${leadText}\n\n${headerRow}\n|`;
      });

      return restored;
    })
    .join('\n\n');

  // Make sure bolded label lines and body text don't collapse into one block.
  normalized = normalized.replace(/(\*\*[^*]+\*\*)\s+(?=[A-Z<])/g, '$1\n\n');

  // Collapse excessive whitespace without stripping meaningful blank lines.
  normalized = normalized.replace(/\n{3,}/g, '\n\n');

  return normalized.trim();
}
