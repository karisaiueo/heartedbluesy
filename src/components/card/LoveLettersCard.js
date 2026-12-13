/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { Playfair_Display, Pinyon_Script } from 'next/font/google';
import RevealOnScroll from '@/components/RevealOnScroll';
import TypingNote from '@/components/TypingNote';
import { createDesignUnit } from '@/lib/responsive';

const serif = Playfair_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const script = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const u = createDesignUnit(402);

// posisi absolut berdasarkan lebar desain 402px -> dikonversi ke persen
const x = (px) => `${((px / 402) * 100).toFixed(2)}%`;

const ITALIC = { fontStyle: 'italic' };

const DAY_POSITIONS = [
  { x: 102, y: 80 },
  { x: 306, y: 64 },
  { x: 102, y: 270 },
  { x: 310, y: 256 },
  { x: 112, y: 448 },
  { x: 316, y: 434 },
];

export default function LoveLettersCard({ content, continueHref }) {
  const grayscale = content.grayscale ? 'grayscale' : '';

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#3a3c4b]">
      <div className="design-frame">
        <main className={`${serif.className} relative w-full text-[#eeeae2]`}>
          {/* ================= BAGIAN 1 ================= */}
          <section className="relative w-full" style={{ height: u(660) }}>
            {/* bintang */}
            <img
              src={content.star}
              alt=""
              aria-hidden="true"
              data-parallax="0.12"
              className="anim-float absolute h-auto -rotate-12"
              style={{
                width: u(42),
                left: x(30),
                top: u(130),
                animationDelay: '400ms',
              }}
            />
            <img
              src={content.star}
              alt=""
              aria-hidden="true"
              data-parallax="0.16"
              className="anim-float-slow absolute h-auto"
              style={{
                width: u(20),
                left: x(365),
                top: u(163),
                animationDelay: '900ms',
              }}
            />

            {/* judul */}
            <header
              className="anim-fade absolute"
              style={{ left: x(197), top: u(112), width: x(180) }}
            >
              <p
                className="tracking-wide"
                style={{ marginLeft: u(50), fontSize: u(16), lineHeight: 1 }}
              >
                {content.introKicker}
              </p>
              <h1
                className={`${script.className} font-normal leading-[1.1]`}
                style={{ marginTop: u(-2), fontSize: u(38) }}
              >
                {content.introHeading}
              </h1>
            </header>

            {/* kertas sobek (SVG, tepi diacak) */}
            <svg
              aria-hidden="true"
              className="anim-fade absolute [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.25))]"
              style={{
                left: 0,
                top: u(215),
                width: x(190),
                height: u(360),
                '--delay': '160ms',
              }}
              viewBox="0 0 190 360"
              preserveAspectRatio="none"
              overflow="visible"
            >
              <defs>
                <filter id="torn" filterUnits="userSpaceOnUse" x="-20" y="-20" width="230" height="400">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.05"
                    numOctaves="4"
                    seed="7"
                    result="noise"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="16"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              </defs>
              <rect x="10" y="14" width="170" height="332" fill="#d9d7cf" filter="url(#torn)" />
            </svg>

            {/* strip foto */}
            <div
              className="anim-pop hover-lift absolute flex -rotate-[4deg] flex-col bg-white shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
              style={{
                left: x(20),
                top: u(192),
                width: x(117),
                height: u(387),
                gap: u(4),
                padding: `${u(6)} ${u(6)} ${u(8)}`,
                '--delay': '220ms',
              }}
            >
              {content.strip.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`Foto ${index + 1}`}
                  className={`w-full bg-[#1d1e27] object-cover ${grayscale}`}
                  style={{ height: u(122) }}
                />
              ))}
            </div>

            {/* bintang di pojok strip */}
            <img
              src={content.star}
              alt=""
              aria-hidden="true"
              data-parallax="0.14"
              className="anim-float absolute h-auto rotate-12"
              style={{
                width: u(40),
                left: x(142),
                top: u(545),
                animationDelay: '700ms',
              }}
            />

            {/* isi surat */}
            <div
              className="anim-rise absolute flex flex-col"
              style={{
                left: x(205),
                top: u(208),
                width: x(165),
                gap: u(14),
                fontSize: u(12.5),
                lineHeight: 1.12,
                '--delay': '280ms',
              }}
            >
              {content.intro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* ================= KALENDER ================= */}
          <RevealOnScroll
            as="section"
            variant="section"
            threshold={0.08}
            aria-label="Kalender"
            className="relative w-full"
            style={{ height: u(600) }}
          >
            <svg
              viewBox="0 0 402 600"
              className="anim-fade absolute inset-0 h-full w-full"
              style={{ '--delay': '260ms' }}
              role="img"
              aria-label={`${content.calendarTitle} — kalender`}
            >
              <defs>
                <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.5" />
                </filter>
              </defs>

              <g transform="rotate(-5.3 201 300)" stroke="#eeeae2" strokeWidth="1.2" fill="none">
                {/* garis horizontal */}
                <line x1="-80" y1="26" x2="480" y2="26" />
                <line x1="-80" y1="218" x2="480" y2="218" />
                <line x1="-80" y1="396" x2="480" y2="396" />
                <line x1="-80" y1="572" x2="480" y2="572" />
                {/* garis vertikal */}
                <line x1="90" y1="26" x2="90" y2="572" />
                <line x1="296" y1="26" x2="296" y2="572" />

                {/* hati */}
                <path
                  className="heart-pulse"
                  d="M115 272 C 80 248, 68 224, 90 212 C 104 205, 115 213, 115 222 C 115 213, 126 205, 140 212 C 162 224, 150 248, 115 272 Z"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="5"
                  filter="url(#glow)"
                />
                <path
                  className="heart-pulse"
                  d="M115 272 C 80 248, 68 224, 90 212 C 104 205, 115 213, 115 222 C 115 213, 126 205, 140 212 C 162 224, 150 248, 115 272 Z"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="1.5"
                />

                {/* angka tanggal */}
                <g fill="#eeeae2" stroke="none" className={serif.className} style={ITALIC} fontSize="38">
                  {content.calendarDays.map((day, index) => (
                    <text
                      key={index}
                      x={DAY_POSITIONS[index]?.x ?? 102}
                      y={DAY_POSITIONS[index]?.y ?? 80 + index * 60}
                    >
                      {day}
                    </text>
                  ))}
                </g>

                {/* judul & deskripsi tanggal */}
                <TypingNote
                  title={content.calendarTitle}
                  lines={content.calendarLines}
                  titleX={104}
                  titleY={304}
                  titleSize={25}
                  titleFill="#eeeae2"
                  titleClassName={script.className}
                  lineX={193}
                  firstLineY={328}
                  lineHeight={16}
                  lineSize={12.5}
                  lineFill="#d3d4dc"
                  lineClassName={serif.className}
                />
              </g>
            </svg>
          </RevealOnScroll>

          {/* ================= BAGIAN 3 ================= */}
          <RevealOnScroll
            as="section"
            variant="section"
            threshold={0.08}
            className="relative w-full"
            style={{ height: u(810) }}
          >
            {/* polaroid 1 */}
            <div
              className="anim-pop hover-lift absolute -rotate-[6deg] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
              style={{
                left: x(62),
                top: u(84),
                width: x(150),
                height: u(205),
                padding: `${u(9)} ${u(9)} ${u(46)}`,
                '--delay': '160ms',
              }}
            >
              <img
                src={content.polaroid1}
                alt="Foto kecil"
                className={`h-full w-full bg-[#1d1e27] object-cover ${grayscale}`}
              />
            </div>

            {/* penjepit: menjepit sisi atas polaroid 1 */}
            <div
              className="absolute z-10"
              style={{
                width: u(90),
                left: x(126),
                top: u(70),
                transform: 'translate(-50%, -40%) rotate(-4deg)',
                filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.35))',
              }}
            >
              <img src={content.clip} alt="" aria-hidden="true" className="anim-fade block h-auto w-full" />
            </div>

            {/* polaroid 2 */}
            <div
              className="anim-pop hover-lift absolute rotate-[6deg] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
              style={{
                left: x(175),
                top: u(192),
                width: x(165),
                height: u(220),
                padding: `${u(9)} ${u(9)} ${u(46)}`,
                '--delay': '260ms',
              }}
            >
              <img
                src={content.polaroid2}
                alt="Foto kedua"
                className={`h-full w-full bg-[#1d1e27] object-cover ${grayscale}`}
              />
            </div>

            {/* quote */}
            <p
              className={`${script.className} anim-fade absolute -rotate-[12deg] text-center leading-[1.05]`}
              style={{
                left: x(238),
                top: u(134),
                width: x(110),
                fontSize: u(24),
                '--delay': '320ms',
              }}
            >
              {content.quoteLines[0]}
              <br />
              {content.quoteLines[1]}
            </p>

            {/* cupid + bintang kecil */}
            <img
              src={content.cupid}
              alt=""
              aria-hidden="true"
              data-parallax="0.12"
              className="anim-float absolute h-auto"
              style={{
                width: u(70),
                left: x(312),
                top: u(60),
                animationDelay: '300ms',
              }}
            />
            <img
              src={content.star}
              alt=""
              aria-hidden="true"
              data-parallax="0.18"
              className="anim-float-slow absolute h-auto"
              style={{
                width: u(12),
                left: x(282),
                top: u(84),
                animationDelay: '600ms',
              }}
            />
            <img
              src={content.star}
              alt=""
              aria-hidden="true"
              data-parallax="0.16"
              className="anim-float absolute h-auto"
              style={{
                width: u(30),
                left: x(110),
                top: u(312),
                animationDelay: '450ms',
              }}
            />
            <img
              src={content.star}
              alt=""
              aria-hidden="true"
              data-parallax="0.2"
              className="anim-float-slow absolute h-auto"
              style={{
                width: u(14),
                left: x(50),
                top: u(332),
                animationDelay: '1000ms',
              }}
            />
            <img
              src={content.star}
              alt=""
              aria-hidden="true"
              data-parallax="0.18"
              className="anim-float absolute h-auto"
              style={{
                width: u(12),
                left: x(128),
                top: u(400),
                animationDelay: '800ms',
              }}
            />

            {/* isi penutup */}
            <div
              className="anim-rise absolute flex flex-col text-justify"
              style={{
                left: x(66),
                top: u(450),
                width: x(270),
                gap: u(14),
                fontSize: u(13),
                lineHeight: 1.115,
                '--delay': '340ms',
              }}
            >
              {content.outro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* tombol */}
            <div className="absolute inset-x-0 flex justify-center" style={{ top: u(672) }}>
              <Link
                href={continueHref}
                className="soft-btn border border-[#eeeae2] tracking-wide hover:bg-[#eeeae2] hover:text-[#3a3c4b] focus-visible:bg-[#eeeae2] focus-visible:text-[#3a3c4b] focus-visible:outline-none"
                style={{ padding: `${u(4)} ${u(8)}`, fontSize: u(11) }}
              >
                {content.continueLabel}
              </Link>
            </div>
          </RevealOnScroll>
        </main>
      </div>
    </div>
  );
}
