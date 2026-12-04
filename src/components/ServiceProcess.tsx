import { motion } from "framer-motion";

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

interface ServiceProcessProps {
  eyebrow?: string;
  title: string;
  italicTitle: string;
  subtitle?: string;
  steps: ProcessStep[];
  theme?: "light" | "dark";
  sectionClassName?: string;
}

export default function ServiceProcess({
  eyebrow = "HOW IT WORKS",
  title,
  italicTitle,
  subtitle,
  steps,
  theme = "light",
  sectionClassName,
}: ServiceProcessProps) {
  const isDark = theme === "dark";

  const wrapperBg =
    sectionClassName ??
    (isDark ? "bg-brand-black text-white" : "bg-[#F4F2EC] text-brand-black");

  return (
    <section className={`${wrapperBg} px-5 md:px-12 py-20 md:py-28`}>
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-start">
        {/* Left Header */}
        <div className="lg:sticky lg:top-28 max-w-xl">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="w-2 h-2 rounded-full bg-brand-red" />
            <span className="text-[11px] font-semibold tracking-[0.24em] text-brand-red uppercase">
              {eyebrow}
            </span>
          </div>

          <h2
            className={`font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.06] ${
              isDark ? "text-white" : "text-brand-black"
            }`}
          >
            {title}{" "}
            <span className="font-editorial-italic text-brand-red">
              {italicTitle}
            </span>
          </h2>

          {subtitle && (
            <p
              className={`text-sm sm:text-base leading-relaxed mt-5 max-w-md ${
                isDark ? "text-white/60" : "text-black/60"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Right Top-to-Bottom Straight-Line Steps */}
        <div className="relative">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative pl-14 sm:pl-20 ${
                  isLast ? "pb-0" : "pb-6 sm:pb-8"
                }`}
              >
                {/* Straight Vertical Connector Line */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 sm:left-6 top-6 -bottom-6 w-px -translate-x-1/2 ${
                      isDark ? "bg-white/15" : "bg-black/15"
                    }`}
                  >
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.55,
                        delay: index * 0.1 + 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-full h-full bg-brand-red/70 origin-top"
                    />
                  </div>
                )}

                {/* Numbered Node on the Straight Line */}
                <div
                  className={`absolute left-0 top-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center z-10 border text-xs sm:text-sm font-semibold tracking-tight transition-colors ${
                    isDark
                      ? "bg-[#1E1E1E] border-brand-red/50 text-white shadow-[0_0_0_4px_#171717]"
                      : "bg-white border-brand-red/40 text-brand-red shadow-[0_0_0_4px_#F4F2EC]"
                  }`}
                >
                  {step.number}
                </div>

                {/* Step Content Card */}
                <div
                  className={`rounded-2xl p-6 sm:p-7 border transition-all duration-300 ${
                    isDark
                      ? "bg-white/[0.03] border-white/10 hover:border-brand-red/40 hover:bg-white/[0.05]"
                      : "bg-white border-black/[0.08] hover:border-brand-red/35 shadow-[0_2px_14px_rgba(0,0,0,0.025)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-[10px] font-semibold tracking-[0.22em] text-brand-red uppercase">
                      Step {step.number}
                    </span>
                  </div>

                  <h3
                    className={`font-editorial text-xl sm:text-2xl ${
                      isDark ? "text-white" : "text-brand-black"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed mt-2.5 ${
                      isDark ? "text-white/60" : "text-black/60"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
