import Link from "next/link";
import { Playfair_Display, Pinyon_Script } from "next/font/google";
import RevealOnScroll from "@/components/RevealOnScroll";
import TypingNote from "@/components/TypingNote";
import { createDesignUnit } from "@/lib/responsive";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const u = createDesignUnit(402);

// ====== Ganti sesuai kebutuhan (semua aset taruh di /public) ======
const STAR = "/love-letters/star.png"; // bintang emas
const CUPID = "/love-letters/cupid.png"; // malaikat cupid emas
const CLIP = "/love-letters/clip.png"; // penjepit emas
const STRIP = [
  "/love-letters/strip1.jpg",
  "/love-letters/strip1.jpg",
  "/love-letters/strip1.jpg",
]; // 3 foto di strip kiri atas
const POLAROID_1 = "/love-letters/polaroid1.jpg"; // polaroid kiri atas (bawah)
const POLAROID_2 = "/love-letters/polaroid2.jpg"; // polaroid kanan bawah
const CONTINUE_HREF = "/letterhead";
// ==================================================================

const INTRO = [
  "My love, today I just want to pause and tell you how endlessly grateful I am that you came into my life. Before you, I didn’t realize how much warmth, peace, and genuine happiness one person could bring into my everyday world.",
  "Having you by my side has changed everything—you make the heavy days feel lighter, the good days feel unforgettable, and every ordinary moment worth cherishing. Thank you for simply being here, for choosing me, and for sharing your heart with me so openly.",
];

const OUTRO = [
  "More than anything, my biggest wish is that we get to walk through this life side by side for a very long time. I don’t just want you for the easy, sunny days—I want to face every season of life with you, growing stronger and closer no matter what comes our way.",
  "Thank you for staying, for loving me so genuinely, and for being my safe place. Here’s to all the years ahead of us and to choosing each other every single day.",
];

// posisi absolut berdasarkan lebar desain 402px -> dikonversi ke persen
const x = (px) => `${((px / 402) * 100).toFixed(2)}%`;

const ITALIC = { fontStyle: "italic" };

export default function LoveLetters() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#3a3c4b]">
      <div className="design-frame">
        <main className={`${serif.className} relative w-full text-[#eeeae2]`}>
          {/* ================= BAGIAN 1 ================= */}
          <section className="relative w-full" style={{ height: u(660) }}>
            {/* bintang */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STAR}
              alt=""
              aria-hidden="true"
              data-parallax="0.12"
              className="anim-float absolute h-auto -rotate-12"
              style={{
                width: u(42),
                left: x(30),
                top: u(130),
                animationDelay: "400ms",
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STAR}
              alt=""
              aria-hidden="true"
              data-parallax="0.16"
              className="anim-float-slow absolute h-auto"
              style={{
                width: u(20),
                left: x(365),
                top: u(163),
                animationDelay: "900ms",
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
                I Love You
              </p>
              <h1
                className={`${script.className} font-normal leading-[1.1]`}
                style={{ marginTop: u(-2), fontSize: u(38) }}
              >
                Endlessly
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
                "--delay": "160ms",
              }}
              viewBox="0 0 190 360"
              preserveAspectRatio="none"
              overflow="visible"
            >
              <defs>
                <filter
                  id="torn"
                  filterUnits="userSpaceOnUse"
                  x="-20"
                  y="-20"
                  width="230"
                  height="400"
                >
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
              <rect
                x="10"
                y="14"
                width="170"
                height="332"
                fill="#d9d7cf"
                filter="url(#torn)"
              />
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
                "--delay": "220ms",
              }}
            >
              {STRIP.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt={`Foto ${i + 1}`}
                  className="w-full bg-[#1d1e27] object-cover grayscale"
                  style={{ height: u(122) }}
                />
              ))}
            </div>

            {/* bintang di pojok strip */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STAR}
              alt=""
              aria-hidden="true"
              data-parallax="0.14"
              className="anim-float absolute h-auto rotate-12"
              style={{
                width: u(40),
                left: x(142),
                top: u(545),
                animationDelay: "700ms",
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
                "--delay": "280ms",
              }}
            >
              {INTRO.map((p, i) => (
                <p key={i}>{p}</p>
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
              style={{ "--delay": "260ms" }}
              role="img"
              aria-label="Tanggal 15 adalah Our Mensive-day"
            >
              <defs>
                <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.5" />
                </filter>
              </defs>

              <g
                transform="rotate(-5.3 201 300)"
                stroke="#eeeae2"
                strokeWidth="1.2"
                fill="none"
              >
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
                <g
                  fill="#eeeae2"
                  stroke="none"
                  className={serif.className}
                  style={ITALIC}
                  fontSize="38"
                >
                  <text x="102" y="80">
                    10
                  </text>
                  <text x="306" y="64">
                    11
                  </text>
                  <text x="102" y="270">
                    15
                  </text>
                  <text x="310" y="256">
                    16
                  </text>
                  <text x="112" y="448">
                    20
                  </text>
                  <text x="316" y="434">
                    21
                  </text>
                </g>

                {/* judul & deskripsi tanggal 15 */}
                <TypingNote
                  title="Our Mensive-day!"
                  lines={[
                    "Celebrating every single",
                    "moment with you, from the",
                    "big milestones to the quiet",
                    "everyday ones.",
                  ]}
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
                "--delay": "160ms",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={POLAROID_1}
                alt="Foto kecil"
                className="h-full w-full bg-[#1d1e27] object-cover grayscale"
              />
            </div>

            {/* penjepit: menjepit sisi atas polaroid 1 */}
            <div
              className="absolute z-10"
              style={{
                width: u(90),
                left: x(126),
                top: u(70),
                transform: "translate(-50%, -40%) rotate(-4deg)",
                filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.35))",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CLIP}
                alt=""
                aria-hidden="true"
                className="anim-fade block h-auto w-full"
              />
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
                "--delay": "260ms",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={POLAROID_2}
                alt="Foto kedua"
                className="h-full w-full bg-[#1d1e27] object-cover grayscale"
              />
            </div>

            {/* "Exist for each others!" */}
            <p
              className={`${script.className} anim-fade absolute -rotate-[12deg] text-center leading-[1.05]`}
              style={{
                left: x(238),
                top: u(134),
                width: x(110),
                fontSize: u(24),
                "--delay": "320ms",
              }}
            >
              Exist for
              <br />
              each others!
            </p>

            {/* cupid + bintang kecil */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CUPID}
              alt=""
              aria-hidden="true"
              data-parallax="0.12"
              className="anim-float absolute h-auto"
              style={{
                width: u(70),
                left: x(312),
                top: u(60),
                animationDelay: "300ms",
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STAR}
              alt=""
              aria-hidden="true"
              data-parallax="0.18"
              className="anim-float-slow absolute h-auto"
              style={{
                width: u(12),
                left: x(282),
                top: u(84),
                animationDelay: "600ms",
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STAR}
              alt=""
              aria-hidden="true"
              data-parallax="0.16"
              className="anim-float absolute h-auto"
              style={{
                width: u(30),
                left: x(110),
                top: u(312),
                animationDelay: "450ms",
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STAR}
              alt=""
              aria-hidden="true"
              data-parallax="0.2"
              className="anim-float-slow absolute h-auto"
              style={{
                width: u(14),
                left: x(50),
                top: u(332),
                animationDelay: "1000ms",
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STAR}
              alt=""
              aria-hidden="true"
              data-parallax="0.18"
              className="anim-float absolute h-auto"
              style={{
                width: u(12),
                left: x(128),
                top: u(400),
                animationDelay: "800ms",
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
                "--delay": "340ms",
              }}
            >
              {OUTRO.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* tombol */}
            <div
              className="absolute inset-x-0 flex justify-center"
              style={{ top: u(672) }}
            >
              <Link
                href={CONTINUE_HREF}
                className="soft-btn border border-[#eeeae2] tracking-wide hover:bg-[#eeeae2] hover:text-[#3a3c4b] focus-visible:bg-[#eeeae2] focus-visible:text-[#3a3c4b] focus-visible:outline-none"
                style={{ padding: `${u(4)} ${u(8)}`, fontSize: u(11) }}
              >
                Continue
              </Link>
            </div>
          </RevealOnScroll>
        </main>
      </div>
    </div>
  );
}
