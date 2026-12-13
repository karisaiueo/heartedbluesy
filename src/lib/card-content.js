/**
 * Content model for one website card.
 *
 * Every section of the original design has a matching key here. The default
 * values are exactly the copy/assets used by the demo pages, so a card created
 * from an empty content object looks identical to the original views.
 */

export const SECTION_PATHS = {
  opening: '',
  favoritePerson: 'favorite-person',
  letterhead: 'letterhead',
  loveLetters: 'love-letters',
  snapShoot: 'snap-shoot',
  lastButNotLeast: 'last-but-not-least',
  ending: 'heart',
};

export const SECTION_META = {
  opening: { label: 'Pembuka', hint: 'Halaman pertama: judul, tanggal, nama, dan 2 foto.' },
  favoritePerson: { label: 'To My Favorite Person', hint: 'Kolase foto, bunga, judul, dan pesan panjang.' },
  letterhead: { label: 'More Gift', hint: 'Judul dan 3 amplop hadiah beserta tujuannya.' },
  loveLetters: { label: 'Love Letters', hint: 'Surat, strip foto, kalender, polaroid, dan penutup.' },
  snapShoot: { label: 'Snap Shoot', hint: 'Judul, 6 slot foto, 10 polaroid, dan kalimat penutup.' },
  lastButNotLeast: { label: 'Last But Not Least', hint: 'Judul, 2 paragraf, strip foto, dan penutup.' },
  ending: { label: 'Ending', hint: 'Teks pada hati besar di halaman terakhir.' },
};

export const DEFAULT_CONTENT = {
  opening: {
    kicker: 'TODAY IS OUR',
    heading: 'Mensiversary',
    photo1: '/foto1.jpg',
    photo2: '/foto1.jpg',
    date: '15.01.2027',
    names: 'Karina & Heeseung',
    nextLabel: 'Next',
    grayscale: true,
    background: '#3a3c4b',
    textColor: '#eeeae2',
  },

  favoritePerson: {
    loveHero: '/love/hero.png',
    photo1: '/foto2.jpg',
    photo2: '/foto3.jpg',
    flower: '/flower/1.png',
    heading: 'To my favorite person',
    message:
      "Happy mensiversary, sweetheart. It's amazing how much difference your presence makes in my everyday life, and hitting another milestone together just makes me want to pause and thank you properly. Thank you for your patience, for listening to me without judgment, and for always showing up with so much kindness and warmth. You have a way of making me feel truly seen and understood, and that is something I never take for granted.",
    backLabel: 'Back',
    nextLabel: 'Next',
    grayscale: true,
  },

  letterhead: {
    heading: 'More gift!',
    hint: 'Tap the letterhead',
    gifts: [
      { label: 'Fisrt, Love letters', target: 'loveLetters' },
      { label: 'Second, Snap-shoot!', target: 'snapShoot' },
      { label: 'Third, Last but not least', target: 'lastButNotLeast' },
    ],
  },

  loveLetters: {
    star: '/love-letters/star.png',
    cupid: '/love-letters/cupid.png',
    clip: '/love-letters/clip.png',
    introKicker: 'I Love You',
    introHeading: 'Endlessly',
    intro: [
      'My love, today I just want to pause and tell you how endlessly grateful I am that you came into my life. Before you, I didn’t realize how much warmth, peace, and genuine happiness one person could bring into my everyday world.',
      'Having you by my side has changed everything—you make the heavy days feel lighter, the good days feel unforgettable, and every ordinary moment worth cherishing. Thank you for simply being here, for choosing me, and for sharing your heart with me so openly.',
    ],
    strip: [
      '/love-letters/strip1.jpg',
      '/love-letters/strip1.jpg',
      '/love-letters/strip1.jpg',
    ],
    calendarTitle: 'Our Mensive-day!',
    calendarLines: [
      'Celebrating every single',
      'moment with you, from the',
      'big milestones to the quiet',
      'everyday ones.',
    ],
    calendarDays: ['10', '11', '15', '16', '20', '21'],
    polaroid1: '/love-letters/polaroid1.jpg',
    polaroid2: '/love-letters/polaroid2.jpg',
    quoteLines: ['Exist for', 'each others!'],
    outro: [
      'More than anything, my biggest wish is that we get to walk through this life side by side for a very long time. I don’t just want you for the easy, sunny days—I want to face every season of life with you, growing stronger and closer no matter what comes our way.',
      'Thank you for staying, for loving me so genuinely, and for being my safe place. Here’s to all the years ahead of us and to choosing each other every single day.',
    ],
    continueLabel: 'Continue',
    grayscale: true,
  },

  snapShoot: {
    star: '/love-letters/star.png',
    cupid: '/love-letters/cupid.png',
    photos: {
      couple1: '/foto1.jpg',
      couple2: '/love-letters/strip1.jpg',
      girl1: '/foto3.jpg',
      boy1: '/foto2.jpg',
      girl2: '/love-letters/polaroid2.jpg',
      child: '/love-letters/polaroid1.jpg',
    },
    polaroids: [
      { photo: 'couple1', rotate: -7 },
      { photo: 'couple2', rotate: 6 },
      { photo: 'girl1', rotate: 3 },
      { photo: 'boy1', rotate: 1 },
      { photo: 'girl2', rotate: 8 },
      { photo: 'couple1', rotate: -6 },
      { photo: 'couple2', rotate: 6 },
      { photo: 'girl1', rotate: 3 },
      { photo: 'child', rotate: -4 },
      { photo: 'boy1', rotate: 3 },
    ],
    heading: 'Memories',
    subtitle: 'With love of my life',
    backdropTop: 'With',
    backdropBottom: 'Love',
    closing: 'Every frame tells a story of how much I love you.',
    continueLabel: 'Continue',
    grayscale: true,
  },

  lastButNotLeast: {
    loveHero: '/love/hero.png',
    loveLeft: '/love/left.png',
    loveRight: '/love/right.png',
    star: '/love-letters/star.png',
    clip: '/love-letters/clip.png',
    heading: 'Same time, next chapter?',
    paragraphs: [
      'As we reach the end of these pages, I just want to pause and remind you how deeply grateful I am for every single memory we’ve captured here. Looking back at all these snapshots and little moments, it’s clear that my favorite thing about life isn’t where we go or what we’re doing, it’s simply getting to experience it all with you by my side. Thank you for filling my days with so much laughter, warmth, and genuine love, and for turning ordinary moments into stories I’ll cherish forever.',
      'This may be the final page of this collection, but our story is nowhere near finished. In fact, it feels like we’re only getting started. There are still so many places we haven’t seen, so many inside jokes waiting to be made, and countless quiet mornings ahead of us. No matter how many pages we fill in the years to come, you will always be my favorite part of every single one. Here’s to us, and to everything still waiting ahead.',
    ],
    strip: ['/foto1.jpg', '/foto1.jpg'],
    closing: 'Thank you for choosing me today, and every single day baby!',
    continueLabel: 'Continue',
    grayscale: true,
  },

  ending: {
    line1: 'Tap biggest heart and',
    line2: 'back to front!',
    background: '#3e404c',
    textColor: '#eeeae2',
  },
};

const MAX_TEXT_LENGTH = 20000;
const MAX_URL_LENGTH = 2048;

const IMAGE_KEYS = new Set([
  'photo1',
  'photo2',
  'flower',
  'loveHero',
  'star',
  'cupid',
  'clip',
  'loveLeft',
  'loveRight',
]);

const PHOTO_SLOTS = ['couple1', 'couple2', 'girl1', 'boy1', 'girl2', 'child'];

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function safeImageUrl(value, fallback) {
  if (typeof value !== 'string') return fallback;
  const url = value.trim();
  if (!url || url.length > MAX_URL_LENGTH) return fallback;
  if (url.startsWith('/') && !url.startsWith('//')) return url;
  if (/^https?:\/\//i.test(url)) return url;
  return fallback;
}

function mergeValue(defaultValue, savedValue) {
  if (Array.isArray(defaultValue)) {
    if (!Array.isArray(savedValue)) return defaultValue;
    return defaultValue.map((item, index) =>
      mergeValue(item, savedValue[index] ?? item)
    );
  }

  if (isPlainObject(defaultValue)) {
    const source = isPlainObject(savedValue) ? savedValue : {};
    const merged = {};

    for (const key of Object.keys(defaultValue)) {
      merged[key] = mergeValue(defaultValue[key], source[key]);
    }

    return merged;
  }

  if (typeof defaultValue === 'number') {
    return typeof savedValue === 'number' && Number.isFinite(savedValue)
      ? savedValue
      : defaultValue;
  }

  if (typeof defaultValue === 'boolean') {
    return typeof savedValue === 'boolean' ? savedValue : defaultValue;
  }

  if (typeof defaultValue === 'string') {
    return typeof savedValue === 'string'
      ? savedValue.slice(0, MAX_TEXT_LENGTH)
      : defaultValue;
  }

  return defaultValue;
}

function sanitizeImages(value, imageContext = false) {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeImages(item, imageContext));
  }

  if (isPlainObject(value)) {
    const next = {};

    for (const [key, item] of Object.entries(value)) {
      if (IMAGE_KEYS.has(key)) {
        next[key] = safeImageUrl(item, DEFAULT_CONTENT.opening.photo1);
      } else if (key === 'photos') {
        // snapShoot.photos is a map of photo slots -> image URL
        const photos = isPlainObject(item) ? item : {};
        next.photos = Object.fromEntries(
          PHOTO_SLOTS.map((slot) => [
            slot,
            safeImageUrl(photos[slot], DEFAULT_CONTENT.snapShoot.photos[slot]),
          ])
        );
      } else if (key === 'strip') {
        next.strip = (Array.isArray(item) ? item : []).map((url, index) =>
          safeImageUrl(url, `/foto${(index % 3) + 1}.jpg`)
        );
      } else {
        next[key] = sanitizeImages(item, imageContext);
      }
    }

    return next;
  }

  return value;
}

/**
 * Fills missing values with defaults and strips unknown keys. This keeps old
 * saved content working when the model gains new fields.
 */
export function normalizeContent(content) {
  const merged = mergeValue(DEFAULT_CONTENT, content);
  return sanitizeImages(merged);
}

export function cardBasePath(slug) {
  return `/c/${slug}`;
}

export function sectionHref(slug, sectionKey) {
  const path = SECTION_PATHS[sectionKey] ?? '';
  return path ? `${cardBasePath(slug)}/${path}` : cardBasePath(slug);
}

export function sectionHrefFromBase(basePath, sectionKey) {
  const path = SECTION_PATHS[sectionKey] ?? '';
  return path ? `${basePath}/${path}` : basePath;
}

export const DEFAULT_CARD_TITLE = 'Mensiversary';

export const CARD_SLUG_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,62})$/;

export const PHOTO_SLOT_LABELS = {
  couple1: 'Foto 1 — berdua',
  couple2: 'Foto 2 — berdua',
  girl1: 'Foto 3 — dia berdiri',
  boy1: 'Foto 4 — dia kemeja',
  girl2: 'Foto 5 — dia di meja',
  child: 'Foto 6 — foto kecil',
};
