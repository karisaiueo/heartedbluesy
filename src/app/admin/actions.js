'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/admin';
import {
  CARD_SLUG_PATTERN,
  DEFAULT_CONTENT,
  normalizeContent,
  sectionHref,
  SECTION_PATHS,
} from '@/lib/card-content';
import { slugify } from '@/lib/slug';
import { getSiteOrigin } from '@/lib/site-url';

const MAX_TITLE = 120;
const MAX_DESCRIPTION = 500;
const MAX_CONTENT_BYTES = 300_000;

function friendlyAuthError(message) {
  const text = String(message ?? '').toLowerCase();

  if (text.includes('invalid login credentials')) {
    return 'Email atau password salah.';
  }
  if (text.includes('email not confirmed')) {
    return 'Email belum dikonfirmasi. Cek inbox kamu lalu coba lagi.';
  }
  if (text.includes('user already registered')) {
    return 'Email ini sudah terdaftar. Silakan login.';
  }
  if (text.includes('password should be')) {
    return 'Password minimal 6 karakter.';
  }
  if (text.includes('unable to validate email')) {
    return 'Format email tidak valid.';
  }
  if (text.includes('signups not allowed')) {
    return 'Pendaftaran sedang ditutup.';
  }

  return message || 'Terjadi kesalahan. Coba lagi.';
}

function revalidateCard(slug) {
  if (!slug) return;

  revalidatePath('/admin');
  for (const key of Object.keys(SECTION_PATHS)) {
    revalidatePath(sectionHref(slug, key));
  }
  revalidatePath(`/c/${slug}`);
}

export async function signInAction(_prevState, formData) {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    return { error: 'Email dan password wajib diisi.' };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: friendlyAuthError(error.message) };
  }

  // If this is a fresh project and no admin exists yet, the first signed-in
  // user claims the admin seat. Existing admins are unaffected.
  await supabase.rpc('claim_admin');

  const { data: isAdmin } = await supabase.rpc('is_admin');

  if (!isAdmin) {
    await supabase.auth.signOut();
    return {
      error:
        'Akun ini bukan admin. Admin pertama harus membuat akun lewat halaman setup.',
    };
  }

  revalidatePath('/admin');
  redirect('/admin');
}

export async function signUpAction(_prevState, formData) {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const confirm = String(formData.get('confirm') ?? '');

  if (!email || !password) {
    return { error: 'Email dan password wajib diisi.' };
  }

  if (password !== confirm) {
    return { error: 'Konfirmasi password tidak sama.' };
  }

  if (password.length < 6) {
    return { error: 'Password minimal 6 karakter.' };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    return { error: friendlyAuthError(error.message) };
  }

  if (!data.session) {
    return {
      error:
        'Akun dibuat, tetapi email butuh konfirmasi. Konfirmasi lewat email lalu login.',
    };
  }

  const { data: claimed } = await supabase.rpc('claim_admin');

  if (!claimed) {
    await supabase.auth.signOut();
    return {
      error:
        'Admin sudah pernah dibuat di project ini. Silakan login memakai akun admin tersebut.',
    };
  }

  revalidatePath('/admin');
  redirect('/admin');
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

export async function requestPasswordResetAction(_prevState, formData) {
  const email = String(formData.get('email') ?? '').trim();

  if (!email) {
    return { error: 'Email wajib diisi.' };
  }

  const supabase = await createClient();
  const origin = await getSiteOrigin();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/confirm?next=/admin/reset-password`,
  });

  if (error) {
    const message = String(error.message ?? '').toLowerCase();

    if (message.includes('rate limit') || message.includes('too many')) {
      return {
        error:
          'Terlalu banyak email dikirim dari project ini. Tunggu sekitar satu jam lalu coba lagi.',
      };
    }

    if (
      message.includes('unable to validate email') ||
      message.includes('invalid email')
    ) {
      return { error: 'Format email tidak valid.' };
    }

    if (message.includes('error sending') || message.includes('smtp')) {
      return {
        error:
          'Email gagal dikirim. Coba lagi beberapa saat lagi atau hubungi pemilik situs.',
      };
    }
  }

  // Always report success so the form cannot be used to check which emails
  // are registered. Supabase itself does not reveal missing accounts here.
  return { ok: true, email };
}

export async function updatePasswordAction(_prevState, formData) {
  const password = String(formData.get('password') ?? '');
  const confirm = String(formData.get('confirm') ?? '');

  if (password.length < 6) {
    return { error: 'Password minimal 6 karakter.' };
  }

  if (password !== confirm) {
    return { error: 'Konfirmasi password tidak sama.' };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error:
        'Sesi reset sudah berakhir. Minta tautan baru lewat halaman lupa password.',
    };
  }

  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    const message = String(error.message ?? '').toLowerCase();

    if (message.includes('should be different')) {
      return { error: 'Password baru harus berbeda dari password lama.' };
    }

    if (message.includes('weak password')) {
      return {
        error: 'Password terlalu lemah. Gunakan kombinasi huruf dan angka.',
      };
    }

    if (message.includes('rate limit') || message.includes('too many')) {
      return { error: 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.' };
    }

    return { error: 'Gagal menyimpan password baru. Coba lagi.' };
  }

  revalidatePath('/admin');
  redirect('/admin');
}

export async function createCardAction(_prevState, formData) {
  const { supabase } = await requireAdmin();

  const title = String(formData.get('title') ?? '').trim();
  const rawSlug = String(formData.get('slug') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();
  const slug = slugify(rawSlug || title);

  if (!title) {
    return { error: 'Judul wajib diisi.' };
  }

  if (title.length > MAX_TITLE) {
    return { error: `Judul maksimal ${MAX_TITLE} karakter.` };
  }

  if (!CARD_SLUG_PATTERN.test(slug)) {
    return {
      error:
        'Slug harus 1–63 karakter, hanya huruf kecil, angka, dan tanda hubung.',
    };
  }

  if (description.length > MAX_DESCRIPTION) {
    return { error: `Deskripsi maksimal ${MAX_DESCRIPTION} karakter.` };
  }

  const { data: existing } = await supabase
    .from('cards')
    .select('id')
    .eq('slug', slug)
    .maybeSingle();

  if (existing) {
    return { error: `Slug "${slug}" sudah dipakai. Coba slug lain.` };
  }

  const { data, error } = await supabase
    .from('cards')
    .insert({
      title,
      slug,
      description,
      content: normalizeContent(DEFAULT_CONTENT),
    })
    .select('id')
    .single();

  if (error) {
    if (error.code === '23505') {
      return { error: `Slug "${slug}" sudah dipakai. Coba slug lain.` };
    }
    return { error: error.message };
  }

  revalidateCard(slug);
  return { ok: true, id: data.id };
}

export async function saveCardAction(id, payload) {
  const { supabase } = await requireAdmin();

  if (!id) {
    return { error: 'Card tidak ditemukan.' };
  }

  const title = String(payload?.title ?? '').trim();
  const slug = slugify(payload?.slug ?? '');
  const description = String(payload?.description ?? '').trim();
  const isPublished = Boolean(payload?.isPublished);

  if (!title) {
    return { error: 'Judul wajib diisi.' };
  }

  if (title.length > MAX_TITLE) {
    return { error: `Judul maksimal ${MAX_TITLE} karakter.` };
  }

  if (!CARD_SLUG_PATTERN.test(slug)) {
    return {
      error:
        'Slug harus 1–63 karakter, hanya huruf kecil, angka, dan tanda hubung.',
    };
  }

  if (description.length > MAX_DESCRIPTION) {
    return { error: `Deskripsi maksimal ${MAX_DESCRIPTION} karakter.` };
  }

  const content = normalizeContent(payload?.content);
  const serialized = JSON.stringify(content);

  if (serialized.length > MAX_CONTENT_BYTES) {
    return { error: 'Konten terlalu besar. Kurangi teks atau foto.' };
  }

  const { data: current } = await supabase
    .from('cards')
    .select('slug')
    .eq('id', id)
    .maybeSingle();

  if (!current) {
    return { error: 'Card tidak ditemukan.' };
  }

  const { data: duplicate } = await supabase
    .from('cards')
    .select('id')
    .eq('slug', slug)
    .neq('id', id)
    .maybeSingle();

  if (duplicate) {
    return { error: `Slug "${slug}" sudah dipakai. Coba slug lain.` };
  }

  const { data, error } = await supabase
    .from('cards')
    .update({
      title,
      slug,
      description,
      is_published: isPublished,
      content,
    })
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      return { error: `Slug "${slug}" sudah dipakai. Coba slug lain.` };
    }
    return { error: error.message };
  }

  revalidateCard(current.slug);
  if (current.slug !== slug) revalidateCard(slug);

  return { ok: true, card: data };
}

export async function deleteCardAction(id) {
  const { supabase } = await requireAdmin();

  if (!id) {
    return { error: 'Card tidak ditemukan.' };
  }

  const { data: current } = await supabase
    .from('cards')
    .select('slug')
    .eq('id', id)
    .maybeSingle();

  if (!current) {
    return { error: 'Card tidak ditemukan.' };
  }

  const { error } = await supabase.from('cards').delete().eq('id', id);

  if (error) {
    return { error: error.message };
  }

  // Best-effort cleanup of the photos uploaded for this card. External URLs
  // and any leftover files are harmless if this fails.
  const { data: files } = await supabase.storage.from('card-media').list(id);

  if (files?.length) {
    await supabase.storage
      .from('card-media')
      .remove(files.map((file) => `${id}/${file.name}`));
  }

  revalidateCard(current.slug);
  return { ok: true };
}
