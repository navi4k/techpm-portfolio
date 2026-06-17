# Portfolio Content Guide

This document is the single source of truth for adding portfolio content.

It covers:
- content types
- insert order
- SQL templates
- MDX import flow
- image rules
- common mistakes

## Content Model

The site supports 2 render formats:

- `article`
- `carousel`

Use them like this:

- `Posts / Articles` -> `presentation_type = article`
- `Slide Decks` -> `presentation_type = carousel`
- `Infographics` -> `presentation_type = carousel`

Top-level site mapping:

- `Insights` -> internal `ui_section = blog`
- `Case Studies` -> internal `ui_section = work`

Content bucket mapping:

- `content_type = blog` for Insights
- `content_type = work` for Case Studies

## Required Tables

- `content_items`
- `blog_content`
- `carousel_slides`
- `content_item_sections`

## Insert Order

### For an article

1. `content_items`
2. `blog_content`
3. `content_item_sections`

### For a carousel

1. `content_items`
2. `carousel_slides`
3. `content_item_sections`

## Correct Type Combinations

### Insights article

- `content_type = 'blog'`
- `presentation_type = 'article'`
- `ui_section = 'blog'`

### Insights carousel

- `content_type = 'blog'`
- `presentation_type = 'carousel'`
- `ui_section = 'blog'`

### Case study article

- `content_type = 'work'`
- `presentation_type = 'article'`
- `ui_section = 'work'`

### Case study carousel

- `content_type = 'work'`
- `presentation_type = 'carousel'`
- `ui_section = 'work'`

## SQL Templates

### 1. Insert an article

```sql
insert into content_items (
  id,
  title,
  slug,
  subtitle,
  cover_image,
  content_type,
  presentation_type,
  published,
  published_at,
  created_at
)
values (
  gen_random_uuid(),
  'AI Governance for Delivery Leaders',
  'ai-governance-delivery-leaders',
  'Practical governance patterns for auditable AI delivery.',
  'portfolioassets/portfoliocontent/blogs/ai-governance-delivery-leaders/cover.jpg',
  'blog',
  'article',
  true,
  now(),
  now()
)
returning id;
```

Use the returned `id` as `post_id`:

```sql
insert into blog_content (
  post_id,
  content
)
values (
  'PUT_CONTENT_ITEM_ID_HERE',
  '# Article Title

## Section

Your MDX content here...'
);
```

Map it to Insights:

```sql
insert into content_item_sections (
  content_item_id,
  ui_section
)
values (
  'PUT_CONTENT_ITEM_ID_HERE',
  'blog'
);
```

### 2. Insert a carousel

```sql
insert into content_items (
  id,
  title,
  slug,
  subtitle,
  cover_image,
  content_type,
  presentation_type,
  published,
  published_at,
  created_at
)
values (
  gen_random_uuid(),
  'Visual Resume',
  'visual-resume',
  'Senior Technical Project Manager - 25+ Years at a Glance',
  'portfolioassets/portfoliocontent/carousels/visual-resume/cover.jpg',
  'blog',
  'carousel',
  true,
  now(),
  now()
)
returning id;
```

Use the returned `id` in slide rows:

```sql
insert into carousel_slides (
  content_item_id,
  sort_order,
  image,
  title,
  subtitle
)
values
(
  'PUT_CONTENT_ITEM_ID_HERE',
  1,
  'portfolioassets/portfoliocontent/carousels/visual-resume/slide1.jpg',
  'Slide 1',
  null
),
(
  'PUT_CONTENT_ITEM_ID_HERE',
  2,
  'portfolioassets/portfoliocontent/carousels/visual-resume/slide2.jpg',
  'Slide 2',
  null
),
(
  'PUT_CONTENT_ITEM_ID_HERE',
  3,
  'portfolioassets/portfoliocontent/carousels/visual-resume/slide3.jpg',
  'Slide 3',
  null
);
```

Map it to Insights:

```sql
insert into content_item_sections (
  content_item_id,
  ui_section
)
values (
  'PUT_CONTENT_ITEM_ID_HERE',
  'blog'
);
```

## Update Templates

### Update an existing cover image

```sql
update content_items
set cover_image = 'portfolioassets/portfoliocontent/carousels/visual-resume/cover.jpg'
where slug = 'visual-resume';
```

### Move an item to Insights

```sql
update content_items
set content_type = 'blog'
where slug = 'your-slug';

update content_item_sections
set ui_section = 'blog'
where content_item_id = 'PUT_CONTENT_ITEM_ID_HERE';
```

### Move an item to Case Studies

```sql
update content_items
set content_type = 'work'
where slug = 'your-slug';

update content_item_sections
set ui_section = 'work'
where content_item_id = 'PUT_CONTENT_ITEM_ID_HERE';
```

## Image Rules

- `content_items.cover_image` drives the listing card image
- `carousel_slides.image` drives the actual slide image
- paths must match storage exactly
- filename case matters
- extension matters: `.jpg` vs `.jpeg` vs `.webp`

Examples:

- `portfolioassets/portfoliocontent/carousels/vibe-vs-spec/cover.jpg`
- `portfolioassets/portfoliocontent/carousels/vibe-vs-spec/slide1.webp`

If the card image is broken but the deck opens:
- check `cover_image`

If the deck is blank:
- check `carousel_slides.image`

## MDX Article Rules

Article bodies are stored in `blog_content.content`.

Supported content:
- headings
- bold / italic
- lists
- links
- images
- tables
- callouts
- centered blocks
- key points blocks

### Supported custom blocks

```mdx
<Callout type="info">
Important note here.
</Callout>
```

```mdx
<KeyPoints>
  <ul>
    <li>Point one</li>
    <li>Point two</li>
  </ul>
</KeyPoints>
```

```mdx
<Image
  src="https://assets.effipm.cloud/portfolioassets/portfoliocontent/blogs/example/cover.jpg"
  size="large"
/>
```

```mdx
<Center>
Centered content
</Center>
```

### Markdown table format

```md
| Module | What It Does |
| --- | --- |
| Command Center | Real-time operational dashboard |
| Access Control | Badge management and access levels |
```

## Safe MDX Import

Use the importer instead of copy/paste.

### CLI

```bash
npm run import:mdx -- --slug your-slug --file "C:\full\path\to\article.mdx"
```

### Interactive utility

Run:

```bat
import-mdx.bat
```

That utility:
- opens a file picker
- asks for the slug
- validates MDX
- updates `blog_content.content`

## Minimum DB Setup Before MDX Import

You must already have a `content_items` row with:

- `slug`
- `presentation_type = article`
- `content_type = blog` or `work`

Recommended:

- `title`
- `subtitle`
- `cover_image`
- `published = true`

If you want it visible on the correct page, also create:

- a `content_item_sections` row
- `ui_section = blog` for Insights
- `ui_section = work` for Case Studies

The importer writes:

- `blog_content.post_id = content_items.id`
- `blog_content.content = your mdx file body`

## Quick Checklists

### New article checklist

1. Upload images
2. Insert `content_items`
3. Insert `blog_content`
4. Insert `content_item_sections`
5. Open the article page
6. Verify cover image, content formatting, and routing

### New carousel checklist

1. Upload cover image
2. Upload all slides
3. Insert `content_items`
4. Insert `carousel_slides`
5. Insert `content_item_sections`
6. Open the listing page
7. Open the detail page
8. Verify card image and all slide images

## Common Mistakes

- wrong `content_type`
- wrong `ui_section`
- `presentation_type` set wrong
- `cover_image` path wrong
- `carousel_slides.image` path wrong
- `cover.jpg` vs `cover.jpeg`
- `carousel` vs `carousels`
- item published in DB but not mapped in `content_item_sections`

## Useful Project Files

- [resumeData.ts](C:\ai-workspace\projects\techpm-portfolio\data\resumeData.ts)
- [siteImages.ts](C:\ai-workspace\projects\techpm-portfolio\data\siteImages.ts)
- [import-mdx.mjs](C:\ai-workspace\projects\techpm-portfolio\scripts\import-mdx.mjs)
- [import-mdx.bat](C:\ai-workspace\projects\techpm-portfolio\import-mdx.bat)
- [BlogRenderer.tsx](C:\ai-workspace\projects\techpm-portfolio\components\BlogRenderer.tsx)
- [mdxComponents.tsx](C:\ai-workspace\projects\techpm-portfolio\components\mdxComponents.tsx)
- [preprocessContent.ts](C:\ai-workspace\projects\techpm-portfolio\lib\preprocessContent.ts)
