const clients = [
  { name: "Observer", logo: "/images/clientlogo1.png" },
  { name: "Canam StudyAbroad", logo: "/images/clientlogo2.png" },
  { name: "Owled Media", logo: "/images/clientlogo3.png" },
  { name: "GoSource", logo: "/images/clientlogo4.png" },
  { name: "Brew Media", logo: "/images/clientlogo5.png" },
  { name: "Astu Jewellery", logo: "/images/clientlogo6.png" },
  { name: "Trade With Manish", logo: "/images/clientlogo7.jpeg" },
  { name: "DA Creation", logo: "/images/clientlogo8.jpeg" },
  { name: "Zeal Sparrow", logo: "/images/clientlogo9.png" },
];

export default function ClientLogoMarquee() {
  return (
    <section
      aria-label="Trusted clients"
      className="relative overflow-hidden bg-brand-white border-y border-black/[0.08] py-7 sm:py-9"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 mb-5 flex items-center justify-center gap-3">
        <span className="h-px w-6 bg-black/15" />
        <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-black/45 uppercase text-center">
          Trusted by Creators &amp; Brands
        </p>
        <span className="h-px w-6 bg-black/15" />
      </div>

      {/* Marquee Track with Soft Edge Fades */}
      <div className="group relative flex overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#F8F7F3] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#F8F7F3] to-transparent"
        />

        <div className="animate-marquee flex w-max items-center">
          {[...clients, ...clients].map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="shrink-0 px-2.5 sm:px-3.5"
            >
              <div
                title={client.name}
                className="flex h-16 w-28 sm:h-20 sm:w-36 items-center justify-center rounded-2xl bg-white border border-black/[0.07] px-4 py-3 shadow-[0_2px_10px_rgba(0,0,0,0.025)] transition-all duration-300 hover:border-brand-red/30 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-0.5"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="eager"
                  draggable={false}
                  className="max-h-full max-w-full object-contain grayscale opacity-80 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
