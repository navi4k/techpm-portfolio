import { useState, useEffect } from 'react';
import { CARDS_DATA, TIMELINE_DATA, TESTIMONIALS_DATA } from '../constants.ts';
import { queryHasura } from '../lib/hasura.ts';

const ASSET_BASE_URL = 'https://assets.effipm.cloud';

function isAllowedForSection(section: string, item: any) {
  if (section === 'blog') {
    // Insights should only show content explicitly modeled as blog/insight content.
    // Carousel visuals are still supported here, but they should also use content_type='blog'.
    return item.content_type === 'blog';
  }

  if (section === 'work') {
    return item.content_type === 'work';
  }

  return true;
}

export function usePortfolioData(section: string = 'blog') {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFromDb, setIsFromDb] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const sectionQuery = `
          query GetSectionItemIds($section: String!) {
            content_item_sections(where: { ui_section: { _eq: $section } }) {
              content_item_id
            }
          }
        `;

        const sectionData = await queryHasura(sectionQuery, { section });
        
        // If no items are mapped to this section in DB, use local data
        if (!sectionData || !sectionData.content_item_sections || sectionData.content_item_sections.length === 0) {
           handleFallback(section);
           return;
        }

        const itemIds = sectionData.content_item_sections.map((s: any) => s.content_item_id);

        const itemsQuery = `
          query GetContentItemsByIds($ids: [uuid!]!) {
            content_items(
              where: { 
                id: { _in: $ids },
                published: { _eq: true }
              },
              order_by: { published_at: desc_nulls_last, created_at: desc }
            ) {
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

        const itemsData = await queryHasura(itemsQuery, { ids: itemIds });
        
        // If DB has items, map them. 
        // Logic check: if "featured" only has 1 item, it's better to fallback to curated local list of 5
        if (itemsData && itemsData.content_items && itemsData.content_items.length > 0) {
          const filteredItems = itemsData.content_items.filter((item: any) =>
            isAllowedForSection(section, item)
          );

          if (section === 'featured' && filteredItems.length < 3) {
             handleFallback(section);
             return;
          }

          const mappedItems = filteredItems.map((item: any) => {
            return {
              id: item.id,
              title: item.title,
              subtitle: item.subtitle,
              slug: item.slug,
              category: item.content_type.charAt(0).toUpperCase() + item.content_type.slice(1),
              imagePlaceholder: item.cover_image ? `${ASSET_BASE_URL}/${item.cover_image}` : '',
              link: item.content_type === 'blog' ? `/blog/${item.slug}` : `/details/${item.slug}`,
              presentation_type: item.presentation_type,
              sort_date: item.published_at || item.created_at,
              quote: item.subtitle,
              author: item.title,
              role: item.content_type === 'blog' ? 'Tech Insights' : 'Executive Leadership',
              company: item.title,
              years: item.published_at ? new Date(item.published_at).getFullYear().toString() : 'Current',
              points: [item.subtitle]
            };
          });

          if (mappedItems.length > 0) {
            setItems(mappedItems);
            setIsFromDb(true);
          } else {
            handleFallback(section);
          }
        } else {
          handleFallback(section);
        }

      } catch (err: any) {
        console.warn(`Portfolio Data Fetch Error (${section}):`, err.message);
        setError(err.message);
        handleFallback(section);
      } finally {
        setLoading(false);
      }
    }

    function handleFallback(section: string) {
      if (section === 'work') {
        setItems(CARDS_DATA.filter(c => c.category === 'Work'));
      } else if (section === 'blog') {
        setItems(CARDS_DATA.filter(c => c.category === 'Blog'));
      } else if (section === 'featured') {
        // Return all high-level curated cards for the home page Key Areas
        setItems(CARDS_DATA);
      } else if (section === 'timeline') {
        // Map local timeline data to the structure the component expects
        setItems(TIMELINE_DATA.map(t => ({
          ...t,
          years: t.year,
          points: [t.description]
        })));
      } else if (section === 'testimonials') {
        setItems(TESTIMONIALS_DATA);
      } else {
        setItems([]);
      }
    }

    fetchData();
  }, [section]);

  return { items, loading, error, isFromDb };
}
