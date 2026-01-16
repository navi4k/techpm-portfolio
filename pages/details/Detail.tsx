import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Loader2, AlertCircle } from 'lucide-react';
import { useTheme } from '../../components/ThemeContext.tsx';
import { getThemeStyles } from '../../constants.ts';
import BlogRenderer from '../../components/BlogRenderer.tsx';
import CarouselRenderer from '../../components/CarouselRenderer.tsx';
import { queryHasura } from '../../lib/hasura.ts';

const ASSET_BASE_URL = 'https://assets.effipm.cloud';

const DetailPage: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();
  const { slug: slugParam, id: idParam } = useParams();
  const slug = slugParam || idParam;

  const [post, setPost] = useState<any | null>(null);
  const [rawMDX, setRawMDX] = useState<string | null>(null);
  const [slides, setSlides] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      if (!slug) {
        setError('Missing content identifier.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const metaQuery = `
          query GetContentItem($slug: String!) {
            content_items(where: { slug: { _eq: $slug } }) {
              id
              title
              slug
              subtitle
              cover_image
              content_type
              presentation_type
              published_at
              created_at
            }
          }
        `;
        const metaData = await queryHasura(metaQuery, { slug });

        if (!metaData?.content_items?.length) {
          throw new Error(`The requested content "${slug}" was not found.`);
        }

        const card = metaData.content_items[0];
        const { id: postId, presentation_type } = card;

        // STEP 1 Bypass: We take the content directly from DB without calling any preprocessing.
        if (presentation_type === 'article') {
          const blogQuery = `
            query GetBlogContent($postId: uuid!) {
              blog_content(where: { post_id: { _eq: $postId } }) {
                content
              }
            }
          `;
          const blogData = await queryHasura(blogQuery, { postId });
          const mdx = blogData?.blog_content?.[0]?.content || '# No content found.';
          
          setRawMDX(mdx);
          setPost(card);
        }

        if (presentation_type === 'carousel') {
          const carouselQuery = `
            query GetCarouselSlides($postId: uuid!) {
              carousel_slides(
                where: { content_item_id: { _eq: $postId } }
                order_by: { sort_order: asc }
              ) {
                image
                title
                subtitle
              }
            }
          `;
          const carouselData = await queryHasura(carouselQuery, { postId });

          setPost(card);
          if (carouselData?.carousel_slides) {
            setSlides(
              carouselData.carousel_slides.map((s: any) =>
                s.image.startsWith('http')
                  ? s.image
                  : `${ASSET_BASE_URL}/${s.image}`
              )
            );
          }
        }
      } catch (err: any) {
        console.error('Retrieval Error:', err);
        setError(err.message || 'An unexpected error occurred during rendering.');
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [slug]);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${styles.bg}`}>
        <div className="flex flex-col items-center gap-4">
          <Loader2 className={`w-12 h-12 animate-spin ${styles.accent}`} />
          <p className={`text-xs font-bold uppercase tracking-widest ${styles.text}`}>Accessing Content Core...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center ${styles.bg}`}>
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <p className={`${styles.textMuted} mb-6 text-center max-w-md px-4`}>{error}</p>
        <button
          onClick={() => navigate(-1)}
          className={styles.buttonSecondary}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-28 pb-20 px-6 transition-colors duration-500 ${styles.bg}`}>
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className={`mb-12 flex items-center gap-2 font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-all ${styles.text}`}
        >
          <ChevronLeft size={18} /> Previous
        </button>

        {post.presentation_type === 'carousel' ? (
          <CarouselRenderer post={post} slides={slides} />
        ) : (
          <BlogRenderer
            post={{ ...post, sort_date: post.published_at || post.created_at }}
            content={rawMDX}
          />
        )}
      </div>
    </div>
  );
};

export default DetailPage;