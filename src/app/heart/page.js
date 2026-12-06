import Link from 'next/link';
import { Playfair_Display } from 'next/font/google';
import { createDesignUnit } from '@/lib/responsive';

const serif = Playfair_Display({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

const u = createDesignUnit(430);

// ====== Ganti sesuai kebutuhan ======
const BACK_TO_FRONT_HREF = '/'; // halaman depan (frame1)
const LINE_1 = 'Tap biggest heart and';
const LINE_2 = 'back to front!';
// ====================================

const HEART =
  'M150 270 C150 270 4 150 2 90 C0 40 40 2 85 2 C115 2 140 18 150 38 C160 18 185 2 215 2 C260 2 300 40 298 90 C296 150 150 270 150 270 Z';

export default function Frame7() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#3e404c]">
      <div className="design-frame">
        <main
          className={`${serif.className} flex min-h-dvh w-full items-center justify-center`}
          style={{ paddingInline: u(16) }}
        >
          <Link
            href={BACK_TO_FRONT_HREF}
            aria-label="Kembali ke halaman depan"
            className="anim-rise relative block w-[74%] transition-transform duration-500 ease-out hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#eeeae2]"
          >
            <svg
              viewBox="0 0 300 272"
              className="anim-beat block h-auto w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="heart-clip">
                  <path d={HEART} />
                </clipPath>
                <filter id="heart-blur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
              </defs>

              {/* highlight tipis di tepi bawah supaya terlihat cekung */}
              <path
                d={HEART}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="2"
                transform="translate(0 1.5)"
              />

              <g clipPath="url(#heart-clip)">
                <path d={HEART} fill="#3b3d48" />
                {/* bayangan dalam */}
                <path
                  d={HEART}
                  fill="none"
                  stroke="#2b2d37"
                  strokeWidth="16"
                  filter="url(#heart-blur)"
                  transform="translate(0 4)"
                />
              </g>
            </svg>

            <p
              className="absolute inset-x-0 top-[46%] text-center leading-[1.25] tracking-wide text-[#eeeae2]"
              style={{ fontSize: u(11) }}
            >
              {LINE_1}
              <br />
              {LINE_2}
            </p>
          </Link>
        </main>
      </div>
    </div>
  );
}
