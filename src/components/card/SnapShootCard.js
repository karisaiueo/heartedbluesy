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

// left/top = posisi pojok kiri atas (sebelum diputar) pada lebar desain 402px
const POLAROID_POSITIONS = [
  { left: 62, top: 249, w: 138, h: 185 },
  { left: 207, top: 287, w: 145, h: 196 },
  { left: 38, top: 440, w: 132, h: 175 },
  { left: 204, top: 491, w: 136, h: 175 },
  { left: 126, top: 583, w: 130, h: 174 },
  { left: 42, top: 713, w: 143, h: 199 },
  { left: 223, top: 749, w: 137, h: 197 },
  { left: 110, top: 876, w: 133, h: 180 },
  { left: 50, top: 1020, w: 130, h: 178 },
  { left: 209, top: 988, w: 128, h: 178 },
];

const x = (px) => `${((px / 402) * 100).toFixed(2)}%`;

export default function SnapShootCard({ content, continueHref }) {
  const grayscale = content.grayscale ? 'grayscale' : '';

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#f0efea]">
      <div className="design-frame">
        <main
          className={`${serif.className} relative w-full overflow-hidden text-[#3a3c4b]`}
          style={{ height: u(1430) }}
        >
          {/* tulisan besar di belakang */}
          <span
            aria-hidden="true"
            data-parallax="0.04"
            className={`${script.className} anim-fade pointer-events-none absolute -rotate-[8deg] select-none leading-none text-[#e3e2dc]`}
            style={{
              left: x(70),
              top: u(1110),
              fontSize: u(230),
              '--delay': '350ms',
            }}
          >
            {content.backdropTop}
          </span>
          <span
            aria-hidden="true"
            data-parallax="0.05"
            className={`${script.className} anim-fade pointer-events-none absolute -rotate-[8deg] select-none leading-none text-[#e3e2dc]`}
            style={{
              left: x(-30),
              top: u(1265),
              fontSize: u(250),
              '--delay': '420ms',
            }}
          >
            {content.backdropBottom}
          </span>

          {/* header */}
          <header className="anim-rise absolute inset-x-0 text-center" style={{ top: u(112) }}>
            <h1 className={`${script.className} font-normal leading-none`} style={{ fontSize: u(40) }}>
              {content.heading}
            </h1>
            <p className="tracking-wide" style={{ marginTop: u(10), fontSize: u(16) }}>
              {content.subtitle}
            </p>
          </header>

          {/* hiasan header */}
          <img
            src={content.star}
            alt=""
            aria-hidden="true"
            data-parallax="0.12"
            className="anim-float absolute h-auto"
            style={{
              width: u(12),
              left: x(91),
              top: u(118),
              animationDelay: '500ms',
            }}
          />
          <img
            src={content.star}
            alt=""
            aria-hidden="true"
            data-parallax="0.16"
            className="anim-float-slow absolute h-auto"
            style={{
              width: u(13),
              left: x(252),
              top: u(92),
              animationDelay: '850ms',
            }}
          />
          <img
            src={content.cupid}
            alt=""
            aria-hidden="true"
            data-parallax="0.12"
            className="anim-float absolute h-auto"
            style={{
              width: u(80),
              left: x(280),
              top: u(50),
              animationDelay: '250ms',
            }}
          />
          <img
            src={content.star}
            alt=""
            aria-hidden="true"
            data-parallax="0.18"
            className="anim-float-slow absolute h-auto"
            style={{
              width: u(14),
              left: x(305),
              top: u(177),
              animationDelay: '700ms',
            }}
          />

          {/* polaroid */}
          {content.polaroids.map((polaroid, index) => {
            const position = POLAROID_POSITIONS[index] ?? POLAROID_POSITIONS[0];
            const src = content.photos[polaroid.photo] ?? content.photos.couple1;

            return (
              <div
                key={index}
                className="anim-pop hover-tilt absolute bg-white shadow-[0_3px_10px_rgba(0,0,0,0.16)]"
                style={{
                  left: x(position.left),
                  top: u(position.top),
                  width: x(position.w),
                  height: u(position.h),
                  padding: `${u(8)} ${u(8)} ${u(44)}`,
                  transform: `rotate(${polaroid.rotate}deg)`,
                  '--delay': `${120 + (index % 4) * 90}ms`,
                }}
              >
                <img
                  src={src}
                  alt={`Foto ${index + 1}`}
                  className={`h-full w-full bg-[#1d1e27] object-cover ${grayscale}`}
                />
              </div>
            );
          })}

          {/* kalimat penutup */}
          <p
            className="anim-rise absolute inset-x-0 mx-auto text-center"
            style={{
              top: u(1246),
              width: x(250),
              fontSize: u(17),
              lineHeight: 1.25,
              '--delay': '300ms',
            }}
          >
            {content.closing}
          </p>

          {/* tombol */}
          <div className="absolute inset-x-0 flex justify-center" style={{ top: u(1330) }}>
            <Link
              href={continueHref}
              className="soft-btn border border-[#3a3c4b] tracking-wide hover:bg-[#3a3c4b] hover:text-[#f0efea] focus-visible:bg-[#3a3c4b] focus-visible:text-[#f0efea] focus-visible:outline-none"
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
