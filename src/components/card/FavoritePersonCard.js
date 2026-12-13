/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { Playfair_Display, Pinyon_Script } from 'next/font/google';
import RevealOnScroll from '@/components/RevealOnScroll';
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

const LOVE_HERO_W = 284;

const btn =
  'soft-btn border border-[#3a3a3a] tracking-wide text-[#3a3a3a] hover:bg-[#3a3a3a] hover:text-[#f0efea] focus-visible:bg-[#3a3a3a] focus-visible:text-[#f0efea] focus-visible:outline-none';
const btnStyle = { padding: `${u(4)} ${u(8)}`, fontSize: u(11) };

export default function FavoritePersonCard({ content, backHref, nextHref }) {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#f0efea]">
      <div className="design-frame">
        <main
          className={`${serif.className} relative flex min-h-dvh w-full flex-col overflow-hidden`}
        >
          {/* Tulisan "Love" besar di belakang */}
          <img
            src={content.loveHero}
            alt=""
            aria-hidden="true"
            data-parallax="0.05"
            className="anim-fade pointer-events-none absolute right-0 top-0 h-auto select-none"
            style={{
              width: `${((LOVE_HERO_W / 402) * 100).toFixed(2)}%`,
            }}
          />

          {/* Kolase foto */}
          <section className="relative w-full" style={{ height: u(500) }}>
            {/* Polaroid 1 */}
            <div
              className="anim-photo-left hover-scale absolute left-[15%] z-10 aspect-[4/5] w-[48%] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.18)]"
              style={{
                top: u(88),
                padding: `${u(7)} ${u(7)} ${u(40)}`,
                '--delay': '140ms',
              }}
            >
              <img
                src={content.photo1}
                alt="Foto 1"
                className={`h-full w-full object-cover ${content.grayscale ? 'grayscale' : ''}`}
              />
            </div>

            {/* Polaroid 2 */}
            <div
              className="anim-photo-right hover-scale absolute left-[35%] z-10 aspect-[200/245] w-[50%] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.18)]"
              style={{
                top: u(262),
                padding: `${u(10)} ${u(10)} ${u(44)}`,
                '--delay': '240ms',
              }}
            >
              <img
                src={content.photo2}
                alt="Foto 2"
                className={`h-full w-full object-cover ${content.grayscale ? 'grayscale' : ''}`}
              />
            </div>

            {/* Bunga (aset sendiri) */}
            <RevealOnScroll
              className="pointer-events-none absolute left-[7%] z-20 w-[34%]"
              style={{ top: u(268) }}
              delay={120}
              data-parallax="0.12"
            >
              <img src={content.flower} alt="" aria-hidden="true" className="h-auto w-full" />
            </RevealOnScroll>
          </section>

          {/* Judul */}
          <h1
            className={`${script.className} anim-rise relative text-center font-normal leading-none text-[#3a3a3a]`}
            style={{ marginTop: u(24), fontSize: u(28), '--delay': '360ms' }}
          >
            {content.heading}
          </h1>

          {/* Pesan */}
          <RevealOnScroll
            as="p"
            variant="section"
            threshold={0.15}
            delay={80}
            className="relative whitespace-pre-line text-justify text-[#555]"
            style={{
              marginTop: u(36),
              paddingInline: '16%',
              fontSize: u(13.5),
              lineHeight: 1.2,
            }}
          >
            {content.message}
          </RevealOnScroll>

          {/* Tombol */}
          <nav
            className="anim-rise relative flex justify-between px-[16%]"
            style={{ marginTop: u(48), paddingBottom: u(48), '--delay': '520ms' }}
          >
            <Link href={backHref} className={btn} style={btnStyle}>
              {content.backLabel}
            </Link>
            <Link href={nextHref} className={btn} style={btnStyle}>
              {content.nextLabel}
            </Link>
          </nav>
        </main>
      </div>
    </div>
  );
}
