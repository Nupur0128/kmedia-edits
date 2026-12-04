
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const videoId = "1f9hjM1PKKV7FkdO_ahHuZePkaIvWdL9p";

export default function Showreel() {
  const videoRef = useRef<HTMLDivElement>(null);

  // Scroll animation
  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["start 95%", "center 55%"],
  });

  const scaleValue = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
  const yValue = useTransform(scrollYProgress, [0, 1], [110, 0]);

  // Smooth scroll animation
  const scale = useSpring(scaleValue, {
    stiffness: 90,
    damping: 22,
    mass: 0.5,
  });

  const y = useSpring(yValue, {
    stiffness: 90,
    damping: 22,
    mass: 0.5,
  });

  return (
    <section className="bg-brand-black text-white px-6 md:px-12 py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-sans text-[11px] md:text-xs font-semibold tracking-[0.22em] text-brand-red mb-5">
              01 / OUR CREATIVE WORLD
            </p>

            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-[-0.055em]">
              Not just edits.
              <br />
              <span className="font-['Plus_Jakarta_Sans'] font-medium italic text-white/45">
                An experience.
              </span>
            </h2>
          </div>

          <p className="font-sans max-w-sm text-sm text-white/50 leading-7 tracking-[-0.01em]">
            Every cut, every transition, every frame has a purpose.
            Take a look at what we create.
          </p>
        </div>

        {/* Scroll-animated video */}
        <motion.div
          ref={videoRef}
          style={{ scale, y }}
          className="relative w-full aspect-video overflow-hidden rounded-2xl bg-[#292929] shadow-2xl"
        >
          <iframe
            src={`https://drive.google.com/file/d/${videoId}/preview`}
            title="K-Media Production Showreel"
            className="video-iframe-responsive"
            allow="autoplay; fullscreen"
            allowFullScreen
          />

          {/* Top label */}
          <span className="absolute top-6 right-6 z-10 font-sans text-white/70 text-[10px] md:text-xs font-medium tracking-[0.18em] pointer-events-none">
            SHOWREEL / 01
          </span>

          {/* Bottom title */}
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10 pointer-events-none">
            <p className="font-sans text-white/60 text-[10px] font-medium tracking-[0.22em] mb-2">
              K-MEDIA PRODUCTION · 2026
            </p>

            <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-3xl md:text-5xl tracking-[-0.04em]">
              Stories in Motion.
            </h3>
          </div>
        </motion.div>

        {/* Bottom Information */}
        <div className="flex justify-between items-center mt-8 border-t border-white/15 pt-6">
          <p className="font-sans text-[10px] md:text-xs font-medium text-white/40 tracking-[0.16em]">
            EDITING · PRODUCTION · STORYTELLING
          </p>

          <Link
            to="/portfolio"
            className="flex items-center gap-2 font-sans text-sm font-medium hover:text-brand-red transition-colors"
          >
            Explore all work
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
