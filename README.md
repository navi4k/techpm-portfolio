<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1vZNzSlmR8urNAfW1gAON98VQZr4l6Fil

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Safe MDX Import

Use the importer instead of copy/paste when loading article content into Hasura.

1. Save the article as a `.mdx` file.
2. Make sure the target `content_items.slug` already exists in Hasura.
3. Run:
   `npm run import:mdx -- --slug your-slug --file "C:\full\path\to\article.mdx"`

Or use the interactive utility from the project root:
`import-mdx.bat`

That utility:
- opens a file picker
- asks for the slug
- runs the importer for you

What it does:
- validates the file as MDX with GFM table support
- normalizes line endings safely
- updates the matching `blog_content.content`
- inserts `blog_content` if the row does not exist yet

Use this for article/blog content only.

### Minimum DB setup before import

You must already have a `content_items` row with:
- `slug` = the slug you will enter
- `presentation_type = article`
- `published = true` or `false` is okay for import, but it must be `true` to appear on the site
- `content_type = blog` for Insights or `work` for Case Studies

Optional but recommended:
- `title`
- `subtitle`
- `cover_image`
- a `content_item_sections` row mapping it to `blog` or `work`

The importer writes the article body into:
- `blog_content.content`

It links by:
- `blog_content.post_id = content_items.id`
