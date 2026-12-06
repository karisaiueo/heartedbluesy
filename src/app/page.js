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

const u = createDesignUnit(430);

// ====== Ganti sesuai kebutuhan ======

// ====== Ganti sesuai kebutuhan ======
const PHOTO_SRC = '/foto1.jpg'; // taruh foto di folder /public
const DATE_TEXT = '15.01.2027';
const NAMES = 'Karina & Heeseung';
const NEXT_HREF = '/tomyfavoriteperson';
// ====================================

export default function Frame1() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#3a3c4b]">
      <div className="design-frame">
        <main
          className={`${serif.className} flex min-h-dvh w-full flex-col items-center text-center text-[#eeeae2]`}
          style={{ padding: `${u(96)} ${u(24)} ${u(56)}` }}
        >
          {/* Judul */}
          <header className="anim-rise flex flex-col items-center">
            <p className="leading-none tracking-wide" style={{ fontSize: u(16) }}>
              TODAY IS OUR
            </p>
            <h1
              className={`${script.className} font-normal leading-[1.1]`}
              style={{ marginTop: u(6), fontSize: u(54) }}
            >
              Mensiversary
            </h1>
          </header>

          {/* Photo strip */}
          <section
            aria-label="Photo strip"
            className="anim-pop hover-lift flex justify-center bg-[#353747] shadow-[inset_0_0_28px_rgba(20,21,30,0.45)]"
            style={{
              marginTop: u(40),
              width: u(265),
              paddingBlock: u(44),
              '--delay': '160ms',
            }}
          >
            <div
              className="flex flex-col bg-[#f2f0eb] shadow-[0_6px_18px_rgba(0,0,0,0.28)]"
              style={{
                height: u(377),
                width: u(178),
                gap: u(8),
                padding: `${u(9)} ${u(7)} 0`,
              }}
            >
              {[1, 2].map((n) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={n}
                  src={PHOTO_SRC}
                  alt={`Foto ${n}`}
                  className="block w-full bg-[#1d1e27] object-cover grayscale"
                  style={{ height: u(153) }}
                />
              ))}
            </div>
          </section>

          {/* Info */}
          <footer
            className="anim-rise flex flex-col items-center"
            style={{ marginTop: u(34), '--delay': '260ms' }}
          >
            <p className="tracking-wide" style={{ fontSize: u(17) }}>
              {DATE_TEXT}
            </p>
            <p className="tracking-wide opacity-90" style={{ marginTop: u(18), fontSize: u(14) }}>
              {NAMES}
            </p>
            <Link
              href={NEXT_HREF}
              className="soft-btn border border-[#eeeae2] tracking-wide hover:bg-[#eeeae2] hover:text-[#3a3c4b] focus-visible:bg-[#eeeae2] focus-visible:text-[#3a3c4b] focus-visible:outline-none"
              style={{
                marginTop: u(38),
                padding: `${u(5)} ${u(11)}`,
                fontSize: u(11),
              }}
            >
              Next
            </Link>
          </footer>
        </main>
      </div>
    </div>
  );
}
