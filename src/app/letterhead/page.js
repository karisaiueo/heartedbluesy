'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Playfair_Display, Pinyon_Script } from 'next/font/google';
import { createDesignUnit } from '@/lib/responsive';

const serif = Playfair_Display({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

const script = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const u = createDesignUnit(430);

// ====== Ganti sesuai kebutuhan ======
// href = alamat halaman buatanmu (sesuai nama folder di src/app)
const GIFTS = [
  { label: 'Fisrt, Love letters', href: '/love-letters' },
  { label: 'Second, Snap-shoot!', href: '/snap-shoot' },
  { label: 'Third, Last but not least', href: '/last-but-not-least' },
];
// ====================================

export default function Frame3() {
  const router = useRouter();
  const [opening, setOpening] = useState(null);

  function openGift(i) {
    if (opening !== null) return;
    setOpening(i); // flap terbuka dulu, lalu pindah halaman
    setTimeout(() => router.push(GIFTS[i].href), 450);
  }

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#f0efea]">
      <div className="design-frame">
        <main
          className={`${serif.className} flex min-h-dvh w-full flex-col items-center text-[#3a3c4b]`}
          style={{ padding: `${u(78)} ${u(24)} ${u(56)}` }}
        >
          <h1
            className={`${script.className} anim-rise font-normal leading-[1.1]`}
            style={{ fontSize: u(50) }}
          >
            More gift!
          </h1>

          <div
            className="flex flex-col items-center"
            style={{ marginTop: u(46), gap: u(40) }}
          >
            {GIFTS.map((g, i) => (
              <div
                key={g.href}
                className="anim-rise flex flex-col items-center"
                style={{ '--delay': `${140 + i * 130}ms` }}
              >
                <p className="tracking-wide" style={{ fontSize: u(17) }}>
                  {g.label}
                </p>

                <button
                  type="button"
                  onClick={() => openGift(i)}
                  aria-label={`Buka: ${g.label}`}
                  className="soft-btn relative block bg-[#3d3f4d] shadow-[0_2px_3px_rgba(0,0,0,0.3)] transition-transform duration-300 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3a3c4b]"
                  style={{ marginTop: u(14), height: u(115), width: u(204) }}
                >
                  {/* Flap */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 block origin-top transition-transform duration-500 [filter:drop-shadow(0_5px_6px_rgba(0,0,0,0.28))]"
                    style={{
                      height: u(80),
                      transform: opening === i ? 'rotateX(180deg)' : 'none',
                    }}
                  >
                    <span
                      className="block h-full w-full bg-[#3d3f4d]"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                    />
                  </span>
                </button>
              </div>
            ))}
          </div>

          <p
            className="anim-fade tracking-wide"
            style={{ marginTop: u(56), fontSize: u(11), '--delay': '520ms' }}
          >
            Tap the letterhead
          </p>
        </main>
      </div>
    </div>
  );
}
