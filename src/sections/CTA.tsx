import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";

interface CTAProps {
  eyebrow?: string;
  title?: string;
  italicTitle?: string;
  description?: string;
  primaryText?: string;
  primaryTo?: string;
  showEmailButton?: boolean;
  email?: string;
  bgClassName?: string;
}

export default function CTA({
  eyebrow = "YOUR NEXT PROJECT",
  title = "Got footage? Let's make something",
  italicTitle = "worth watching.",
  description = "Have a video to edit, a channel to grow, or a brand story to tell? Let's turn your raw footage into content people remember.",
  primaryText = "Start a Project",
  primaryTo = "/contact",
  showEmailButton = true,
  email = "production@kodandamedia.com",
  bgClassName = "bg-brand-white",
}: CTAProps) {
  return (
    <section className={`${bgClassName} px-4 sm:px-6 md:px-12 py-14 sm:py-20 md:py-24`}>
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl md:rounded-[36px] bg-[#141414] text-white border border-black/10 px-6 py-12 sm:px-10 sm:py-16 md:px-14 md:py-20"
        >
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-brand-red/18 blur-[110px]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-brand-red" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-white/60 uppercase">
                  {eyebrow}
                </span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.08] tracking-[-0.025em] text-white">
                {title}{" "}
                <span className="font-editorial-italic text-brand-red">
                  {italicTitle}
                </span>
              </h2>

              <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-xl mt-5">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                to={primaryTo}
                className="group inline-flex items-center gap-2.5 bg-brand-red text-white px-7 py-4 rounded-full text-sm font-semibold hover:bg-white hover:text-brand-black transition-all duration-300"
              >
                {primaryText}
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              {showEmailButton && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.04] text-white px-6 py-4 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  <Mail size={16} className="text-white/70" />
                  Email Us
                </a>
              )}
            </div>
          </div>

          <div className="relative z-10 mt-10 sm:mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/45">
            <p>Fast turnaround · Dedicated creative team · Worldwide clients</p>
            <a
              href={`mailto:${email}`}
              className="hover:text-white transition-colors w-fit"
            >
              {email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
