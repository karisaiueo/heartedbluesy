import { cache } from 'react';
import { createClient } from '@/lib/supabase/server';
import { normalizeContent } from '@/lib/card-content';

function withNormalizedContent(card) {
  if (!card) return null;
  return { ...card, content: normalizeContent(card.content) };
}

/**
 * Reads a card by slug. RLS only returns published cards to anonymous
 * visitors; an authenticated admin also sees drafts (used by the preview).
 */
export const getCardBySlug = cache(async (slug) => {
  if (!slug) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('cards')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw error;
  return withNormalizedContent(data);
});

export const getCardById = cache(async (id) => {
  if (!id) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('cards')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return withNormalizedContent(data);
});

export async function listCards() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('cards')
    .select('id, slug, title, description, is_published, created_at, updated_at')
    .order('updated_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}
