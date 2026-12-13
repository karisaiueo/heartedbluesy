/* eslint-disable @next/next/no-img-element */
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

// Aset tulisan "Love" besar (relatif terhadap lebar desain 402)
const LOVE_HERO_W = 284;
const LOVE_LEFT = { w: 175, left: -34, top: 1060 };
const LOVE_RIGHT = { w: 159, right: -26, top: 905 };

// posisi absolut berdasarkan lebar desain 402px -> dikonversi ke persen
const x = (px) => `${((px / 402) * 100).toFixed(2)}%`;

export default function LastButNotLeastCard({ content, continueHref }) {
  const grayscale = content.grayscale ? 'grayscale' : '';

  return (
    <div
      className="min-h-dvh w-full overflow-x-hidden"
      style={{
        // Sama seperti card, tapi dibentangkan ke seluruh viewport.
        background:
          'linear-gradient(to bottom, #f0efea 0%, #f0efea 49.3827%, #b8b9bf 58.642%, #7b7c86 74.0741%, #3d3f4d 100%)',
      }}
    >
      <div className="design-frame">
        <main
          className={`${serif.className} relative w-full overflow-hidden text-[#3a3c4b]`}
          style={{ height: u(1620) }}
        >
          {/* tulisan "Love" besar di atas (hero) */}
          <img
            src={content.loveHero}
            alt=""
            aria-hidden="true"
            data-parallax="0.05"
            className="anim-fade pointer-events-none absolute right-0 top-0 h-auto select-none"
            style={{ width: x(LOVE_HERO_W), '--delay': '120ms' }}
          />

          {/* judul */}
          <h1
            className={`${script.className} anim-rise absolute font-normal leading-none`}
            style={{ left: x(46), top: u(313), fontSize: u(31), '--delay': '160ms' }}
          >
            {content.heading}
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
            {content.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* tulisan "Love" besar bergradasi di belakang kertas: kiri & kanan */}
          <img
            src={content.loveLeft}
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
          <img
            src={content.loveRight}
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
            {content.strip.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`Foto ${index + 1}`}
                className={`w-full bg-[#1d1e27] object-cover ${grayscale}`}
                style={{ height: u(152) }}
              />
            ))}
          </div>

          {/* penjepit */}
          <img
            src={content.clip}
            alt=""
            aria-hidden="true"
            className="anim-fade absolute z-10 h-auto"
            style={{ width: u(96), left: x(150), top: u(920) }}
          />

          {/* bintang */}
          <img
            src={content.star}
            alt=""
            aria-hidden="true"
            data-parallax="0.14"
            className="anim-float absolute z-[3] h-auto -rotate-12"
            style={{ width: u(40), left: x(42), top: u(1108), animationDelay: '450ms' }}
          />
          <img
            src={content.star}
            alt=""
            aria-hidden="true"
            data-parallax="0.18"
            className="anim-float-slow absolute z-[3] h-auto"
            style={{ width: u(20), left: x(305), top: u(1007), animationDelay: '900ms' }}
          />
          <img
            src={content.star}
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
            {content.closing}
          </p>

          {/* tombol */}
          <div className="absolute inset-x-0 flex justify-center" style={{ top: u(1508) }}>
            <Link
              href={continueHref}
              className="soft-btn border border-[#eeeae2] tracking-wide text-[#eeeae2] hover:bg-[#eeeae2] hover:text-[#3d3f4d] focus-visible:bg-[#eeeae2] focus-visible:text-[#3d3f4d] focus-visible:outline-none"
              style={{ padding: `${u(4)} ${u(8)}`, fontSize: u(11) }}
            >
              {content.continueLabel}
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
