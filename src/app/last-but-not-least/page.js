import Link from 'next/link';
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

const u = createDesignUnit(402);

// ====== Ganti sesuai kebutuhan (semua aset taruh di /public) ======
const STAR = '/love-letters/star.png'; // sama dengan aset di halaman love-letters
const CLIP = '/love-letters/clip.png'; // penjepit emas (sama dengan love-letters)
const STRIP = ['foto1.jpg', 'foto1.jpg'];
const CONTINUE_HREF = '/heart';
// ==================================================================

const PARAGRAPHS = [
  'As we reach the end of these pages, I just want to pause and remind you how deeply grateful I am for every single memory we’ve captured here. Looking back at all these snapshots and little moments, it’s clear that my favorite thing about life isn’t where we go or what we’re doing, it’s simply getting to experience it all with you by my side. Thank you for filling my days with so much laughter, warmth, and genuine love, and for turning ordinary moments into stories I’ll cherish forever.',
  'This may be the final page of this collection, but our story is nowhere near finished. In fact, it feels like we’re only getting started. There are still so many places we haven’t seen, so many inside jokes waiting to be made, and countless quiet mornings ahead of us. No matter how many pages we fill in the years to come, you will always be my favorite part of every single one. Here’s to us, and to everything still waiting ahead.',
];

// Aset tulisan "Love" besar (taruh di /public/love/)
const LOVE_HERO = { src: '/love/hero.png', w: 284 }; // atas, menempel di kanan
const LOVE_LEFT = { src: '/love/left.png', w: 175, left: -34, top: 1060 }; // belakang kertas & strip, lebih keluar ke kiri
const LOVE_RIGHT = { src: '/love/right.png', w: 159, right: -26, top: 905 }; // belakang kertas & strip, lebih keluar ke kanan

// posisi absolut berdasarkan lebar desain 402px -> dikonversi ke persen
const x = (px) => `${((px / 402) * 100).toFixed(2)}%`;

export default function LastButNotLeast() {
  return (
    <div
      className="min-h-dvh w-full overflow-x-hidden"
      style={{
        // Same gradient as the card, but stretched across the whole viewport.
        // Percentages mirror the design stops (800 / 950 / 1200 of 1620).
        background:
          'linear-gradient(to bottom, #f0efea 0%, #f0efea 49.3827%, #b8b9bf 58.642%, #7b7c86 74.0741%, #3d3f4d 100%)',
      }}
    >
      <div className="design-frame">
        <main
          className={`${serif.className} relative w-full overflow-hidden text-[#3a3c4b]`}
          style={{
            height: u(1620),
          }}
        >
          {/* tulisan "Love" besar di atas (hero) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOVE_HERO.src}
            alt=""
            aria-hidden="true"
            data-parallax="0.05"
            className="anim-fade pointer-events-none absolute right-0 top-0 h-auto select-none"
            style={{ width: x(LOVE_HERO.w), '--delay': '120ms' }}
          />

          {/* judul */}
          <h1
            className={`${script.className} anim-rise absolute font-normal leading-none`}
            style={{ left: x(46), top: u(313), fontSize: u(31), '--delay': '160ms' }}
          >
            Same time, next chapter?
          </h1>

          {/* isi surat */}
          <div
            className="anim-rise absolute flex flex-col text-justify text-[#555]"
            style={{
              left: x(43),
              top: u(390),
              width: x(302),
              gap: u(28),
              fontSize: u(12.5),
              lineHeight: 1.12,
              '--delay': '240ms',
            }}
          >
            {PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* tulisan "Love" besar bergradasi di belakang kertas: kiri & kanan */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOVE_LEFT.src}
            alt=""
            aria-hidden="true"
            data-parallax="0.08"
            className="anim-float-slow pointer-events-none absolute h-auto select-none"
            style={{
              left: x(LOVE_LEFT.left),
              top: u(LOVE_LEFT.top),
              width: x(LOVE_LEFT.w),
              animationDelay: '500ms',
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOVE_RIGHT.src}
            alt=""
            aria-hidden="true"
            data-parallax="0.1"
            className="anim-float-slow pointer-events-none absolute h-auto select-none"
            style={{
              right: x(LOVE_RIGHT.right),
              top: u(LOVE_RIGHT.top),
              width: x(LOVE_RIGHT.w),
              animationDelay: '1100ms',
            }}
          />

          {/* kertas sobek (SVG, tepi diacak) */}
          <svg
            aria-hidden="true"
            className="anim-fade absolute [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.3))]"
            style={{
              left: x(30),
              top: u(960),
              width: x(350),
              height: u(350),
              transform: 'rotate(-10deg)',
              '--delay': '260ms',
            }}
            viewBox="0 0 350 350"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="torn" x="-10%" y="-5%" width="120%" height="110%">
                <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="4" seed="11" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" />
              </filter>
            </defs>
            <rect x="50" y="37" width="250" height="270" fill="#d6d4cc" filter="url(#torn)" />
          </svg>

          {/* strip foto */}
          <div
            className="anim-pop hover-lift absolute z-[2] flex flex-col bg-[#f2f0eb] shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
            style={{
              left: x(107),
              top: u(957),
              width: x(178),
              height: u(378),
              gap: u(9),
              padding: `${u(10)} ${u(7)} 0`,
              '--delay': '340ms',
            }}
          >
            {STRIP.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={src}
                alt={`Foto ${i + 1}`}
                className="w-full bg-[#1d1e27] object-cover grayscale"
                style={{ height: u(152) }}
              />
            ))}
          </div>

          {/* penjepit */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CLIP}
            alt=""
            aria-hidden="true"
            className="anim-fade absolute z-10 h-auto"
            style={{ width: u(96), left: x(150), top: u(920) }}
          />

          {/* bintang */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={STAR}
            alt=""
            aria-hidden="true"
            data-parallax="0.14"
            className="anim-float absolute z-[3] h-auto -rotate-12"
            style={{ width: u(40), left: x(42), top: u(1108), animationDelay: '450ms' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={STAR}
            alt=""
            aria-hidden="true"
            data-parallax="0.18"
            className="anim-float-slow absolute z-[3] h-auto"
            style={{ width: u(20), left: x(305), top: u(1007), animationDelay: '900ms' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={STAR}
            alt=""
            aria-hidden="true"
            data-parallax="0.16"
            className="anim-float absolute z-[3] h-auto rotate-12"
            style={{ width: u(40), left: x(277), top: u(1314), animationDelay: '650ms' }}
          />

          {/* kalimat penutup */}
          <p
            className="anim-rise absolute inset-x-0 mx-auto text-center text-[#eeeae2]"
            style={{
              top: u(1410),
              width: x(300),
              fontSize: u(19),
              lineHeight: 1.15,
              '--delay': '400ms',
            }}
          >
            Thank you for choosing me today, and every single day baby!
          </p>

          {/* tombol */}
          <div className="absolute inset-x-0 flex justify-center" style={{ top: u(1508) }}>
            <Link
              href={CONTINUE_HREF}
              className="soft-btn border border-[#eeeae2] tracking-wide text-[#eeeae2] hover:bg-[#eeeae2] hover:text-[#3d3f4d] focus-visible:bg-[#eeeae2] focus-visible:text-[#3d3f4d] focus-visible:outline-none"
              style={{ padding: `${u(4)} ${u(8)}`, fontSize: u(11) }}
            >
              Continue
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
