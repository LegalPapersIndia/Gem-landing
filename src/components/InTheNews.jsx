
import { motion } from "framer-motion";
import { FaNewspaper } from "react-icons/fa";
import { mediaMentions } from "../data";

import logoDailyhunt from "../assets/logo (3).png";
import logoZeeNews from "../assets/zee.png";
import logoHindustanTimes from "../assets/hd.png";
import logoBusinessStandard from "../assets/bs.png";

const logos = {
  Dailyhunt: logoDailyhunt,
  "Zee News": logoZeeNews,
  "Hindustan Times": logoHindustanTimes,
  "Business Standard": logoBusinessStandard,
};

// About Legal Papers India (rotates across the cards)
const aboutLpi = [
  "Legal Papers India is a legal compliance and registration consultant based in Noida. We help businesses get their registrations, tax and compliance work done in one place, without the paperwork stress.",
  "We combine AI technology with experienced professionals to make registration, tax and compliance processes faster, more accurate and fully reliable, so you can focus on growing your business.",
  "From company registration, GST, FSSAI and IEC to trademark, ISO and GeM, Legal Papers India offers all your business registration and compliance services under one roof.",
  "Trusted by thousands of happy clients, we offer dedicated support, transparent service and secure handling of your documents and personal details at every step.",
];

// Brand-inspired accent theme for each publication
const mediaThemes = {
  Dailyhunt: {
    accent: "#FB6D2C",
    soft: "rgba(251,109,44,0.12)",
    badgeBg: "rgba(251,109,44,0.12)",
    badgeText: "#C2410C",
  },
  "Zee News": {
    accent: "#E11D2E",
    soft: "rgba(225,29,46,0.12)",
    badgeBg: "rgba(225,29,46,0.12)",
    badgeText: "#B91C1C",
  },
  "Hindustan Times": {
    accent: "#0B5FA5",
    soft: "rgba(11,95,165,0.12)",
    badgeBg: "rgba(11,95,165,0.12)",
    badgeText: "#0B5FA5",
  },
  "Business Standard": {
    accent: "#123E7C",
    soft: "rgba(18,62,124,0.12)",
    badgeBg: "rgba(18,62,124,0.12)",
    badgeText: "#123E7C",
  },
};

const defaultTheme = {
  accent: "#1e5ba0",
  soft: "rgba(30,91,160,0.12)",
  badgeBg: "rgba(30,91,160,0.12)",
  badgeText: "#1e5ba0",
};

export default function InTheNews() {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      {/* Shimmer keyframes */}
      <style>{`
        @keyframes shimmerSlide {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }
        .card-shimmer {
          animation: shimmerSlide 3.4s ease-in-out infinite;
        }
        .group:hover .card-shimmer {
          animation-duration: 1.5s;
        }
      `}</style>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex items-center justify-center gap-4">
          <p className="text-center font-mono text-0.5xl font-extrabold uppercase tracking-[0.2em] text-gold-500 lg:text-left">
            In the media
          </p>

          <span className="h-px w-8 bg-navy-900/15" />
        </div>

        <h2 className="mt-4 text-center font-display text-3xl font-bold text-black sm:text-4xl">
          As featured in
        </h2>

        {/* Cards: 2 x 2 grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {mediaMentions.map((item, i) => {
            const theme = mediaThemes[item.name] || defaultTheme;
            const about = aboutLpi[i % aboutLpi.length];

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                style={{
                  background: `linear-gradient(180deg, ${theme.soft} 0%, #ffffff 55%)`,
                }}
                className="
                  group
                  relative
                  flex
                  flex-col
                  overflow-hidden
                  rounded-2xl
                  border
                  border-navy-900/10

                  shadow-[0_8px_16px_-6px_rgba(10,20,40,0.1),0_20px_45px_-20px_rgba(10,20,40,0.3)]

                  transition-all
                  duration-500

                  hover:border-blue-300
                  hover:shadow-[0_12px_20px_-6px_rgba(37,99,235,0.15),0_28px_55px_-20px_rgba(37,99,235,0.3)]

                  lg:flex-row
                "
              >
                {/* Top brand accent bar */}
                <div
                  className="absolute inset-x-0 top-0 z-10 h-1.5"
                  style={{ backgroundColor: theme.accent }}
                />

                {/* Halka blue shimmer sweep */}
                <div
                  className="
                    card-shimmer
                    pointer-events-none
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-transparent
                    via-blue-400/10
                    to-transparent
                  "
                />

                {/* LEFT: badge + logo + caption */}
                <div className="relative z-10 flex flex-col items-center px-5 pb-6 pt-9 text-center lg:w-[46%] lg:shrink-0 lg:justify-center lg:py-9">
                  <span
                    className="mb-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider sm:text-[11px]"
                    style={{
                      backgroundColor: theme.badgeBg,
                      color: theme.badgeText,
                    }}
                  >
                    <FaNewspaper className="text-[10px]" />
                    {item.name}
                  </span>

                  {/* Logo with soft brand-colored glow behind it */}
                  <div className="relative flex h-20 w-full items-center justify-center sm:h-24">
                    <div
                      className="pointer-events-none absolute h-20 w-20 rounded-full blur-2xl sm:h-24 sm:w-24"
                      style={{ backgroundColor: theme.soft }}
                    />

                    <img
                      src={logos[item.name]}
                      alt={item.name}
                      loading="lazy"
                      className="relative z-10 h-16 w-auto max-w-[11rem] object-contain sm:h-20 sm:max-w-[13rem]"
                    />
                  </div>

                  <p className="mt-4 max-w-[16rem] text-base font-medium leading-relaxed text-black sm:text-[17px]">
                    {item.caption}
                  </p>
                </div>

                {/* Divider (horizontal on small, vertical on lg) */}
                <div className="relative z-10 mx-5 h-px bg-navy-900/10 lg:mx-0 lg:my-8 lg:h-auto lg:w-px" />

                {/* RIGHT: about Legal Papers India */}
                <div className="relative z-10 flex flex-1 flex-col justify-center px-5 pb-8 pt-6 text-center lg:px-7 lg:py-9 lg:text-left">
                  <p
                    className="text-[11px] font-bold uppercase tracking-[0.18em]"
                    style={{ color: theme.accent }}
                  >
                    About Legal Papers India
                  </p>

                  <span
                    className="mx-auto mt-2 h-0.5 w-10 rounded-full lg:mx-0"
                    style={{ backgroundColor: theme.accent }}
                  />

                  <p className="mt-3 text-sm leading-relaxed text-black/80 sm:text-[15px]">
                    {about}
                  </p>
                </div>

                {/* Bottom brand accent line */}
                <div
                  className="absolute bottom-0 left-0 z-10 h-1 w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ backgroundColor: theme.accent }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}