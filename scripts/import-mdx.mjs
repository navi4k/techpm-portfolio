import fs from 'node:fs/promises';
import path from 'node:path';
import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';

const HASURA_URL = process.env.HASURA_URL || 'https://api.effipm.cloud/v1/graphql';
const HASURA_ADMIN_SECRET = process.env.HASURA_ADMIN_SECRET || 'devsecret';

function parseArgs(argv) {
  const args = {};

  for (let i = 0; i < argv.length; i += 1) {
    const current = argv[i];
    const next = argv[i + 1];

    if (current === '--slug') args.slug = next;
    if (current === '--file') args.file = next;
  }

  return args;
}

async function hasura(query, variables = {}) {
  const response = await fetch(HASURA_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-hasura-admin-secret': HASURA_ADMIN_SECRET,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Hasura HTTP ${response.status}: ${text || response.statusText}`);
  }

  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message || 'Unknown Hasura error');
  }

  return json.data;
}

async function validateMdx(raw, filePath) {
  await compile(raw, {
    remarkPlugins: [remarkGfm],
    providerImportSource: '@mdx-js/react',
  });

  console.log(`MDX validation passed: ${filePath}`);
}

async function main() {
  const { slug, file } = parseArgs(process.argv.slice(2));

  if (!slug || !file) {
    console.error('Usage: npm run import:mdx -- --slug <content-slug> --file <absolute-or-relative-path-to-file.mdx>');
    process.exit(1);
  }

  const resolvedFile = path.resolve(file);
  const raw = await fs.readFile(resolvedFile, 'utf8');
  const normalized = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  await validateMdx(normalized, resolvedFile);

  const lookupQuery = `
    query GetContentItemForImport($slug: String!) {
      content_items(where: { slug: { _eq: $slug } }, limit: 1) {
        id
        title
        slug
        content_type
        presentation_type
        published
      }
    }
  `;

  const lookup = await hasura(lookupQuery, { slug });
  const item = lookup.content_items?.[0];

  if (!item) {
    throw new Error(`No content_items row found for slug "${slug}".`);
  }

  if (item.presentation_type !== 'article') {
    console.warn(
      `Warning: slug "${slug}" is presentation_type="${item.presentation_type}". ` +
      'This importer updates blog/article content only.'
    );
  }

  const updateMutation = `
    mutation UpdateBlogContent($postId: uuid!, $content: String!) {
      update_blog_content(
        where: { post_id: { _eq: $postId } }
        _set: { content: $content }
      ) {
        affected_rows
      }
    }
  `;

  const updateResult = await hasura(updateMutation, {
    postId: item.id,
    content: normalized,
  });

  const updatedRows = updateResult.update_blog_content?.affected_rows || 0;

  if (updatedRows === 0) {
    const insertMutation = `
      mutation InsertBlogContent($postId: uuid!, $content: String!) {
        insert_blog_content_one(object: { post_id: $postId, content: $content }) {
          post_id
        }
      }
    `;

    await hasura(insertMutation, {
      postId: item.id,
      content: normalized,
    });

    console.log(`Inserted blog_content for "${item.title}" (${item.slug}).`);
  } else {
    console.log(`Updated blog_content for "${item.title}" (${item.slug}).`);
  }

  console.log(`Detail URL: http://127.0.0.1:3020/#/blog/${item.slug}`);
}

main().catch((error) => {
  console.error(`Import failed: ${error.message}`);
  process.exit(1);
});
