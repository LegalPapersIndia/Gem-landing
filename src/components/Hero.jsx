import { motion } from "framer-motion";
import { CheckCircle2, Star, ArrowRight } from "lucide-react";
import LeadForm from "./LeadForm";
import heroImage from "../assets/gem-hero1.png";
import secureIcon from "../assets/card.png";
import speedIcon from "../assets/card2.png";
import supportIcon from "../assets/card3.png";

const points = [
  "Profile & Document Check",
  "Seller, OEM & Brand Support",
  "Dedicated GeM Advisor",
  "Catalogue & Bid Guidance",
  "MSME Benefits Setup",
  "No Hidden Charges",
];

const trustBadges = [
  {
    image: secureIcon,
    label: "100% Secure Process",
    sub: "Your documents stay safe",
    grad: "from-emerald-400 to-teal-500",
    ring: "bg-emerald-50",
  },
  {
    image: speedIcon,
    label: "Fast Turnaround",
    sub: "Quick profile setup",
    grad: "from-orange-400 to-amber-500",
    ring: "bg-orange-50",
  },
  {
    image: supportIcon,
    label: "Dedicated Expert Support",
    sub: "Talk to a real GeM expert",
    grad: "from-sky-400 to-blue-600",
    ring: "bg-blue-50",
  },
];

const miniSteps = ["Share documents", "We set up on GeM", "Start bidding"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#eef6ff] via-[#f8fbff] to-[#eaf3ff]">
      {/* ================= BACKGROUND DECORATION ================= */}

      {/* Soft blue glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl" />

      {/* Soft orange glow */}
      <div className="pointer-events-none absolute right-[-100px] top-10 h-72 w-72 rounded-full bg-orange-300/15 blur-3xl" />

      {/* Bottom blue glow */}
      <div className="pointer-events-none absolute bottom-[-160px] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-200/20 blur-3xl" />

      {/* Decorative dotted texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(30,91,160,0.10) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-8 px-4 pb-0 pt-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6 lg:px-8 lg:pb-14 lg:pt-8">
        {/* =====================================================
            LEFT — HEADLINE + CONTENT
        ====================================================== */}

        <div className="order-1">
          {/* Small heading */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm font-bold uppercase tracking-[0.16em] text-orange-500 sm:text-base sm:tracking-[0.2em]"
          >
            GeM Registration · Pan-India
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-[2.35rem] font-extrabold leading-[1.08] tracking-tight text-[#126dc4] sm:text-5xl lg:text-[3.65rem]"
          >
            Get GeM Registration
            <br />
            and sell to the{" "}
            <span className="relative inline-block italic text-orange-500">
              Government.
              {/* Underline */}
              <svg
                viewBox="0 0 160 14"
                className="absolute -bottom-2 left-0 h-3 w-full text-orange-500"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9.5C30 2.5 75 2 100 6.5C120 10 140 6 158 4"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Legal Papers India handles your GeM seller profile, document checks
            and approvals — so you spend your time winning government orders,
            not fighting the portal.
          </motion.p>

          {/* Banner image — mobile/tablet only, full width (edge to edge) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="-mx-4 mt-6 sm:-mx-6 lg:hidden"
          >
            <img
              src={heroImage}
              alt="GeM registration by Legal Papers India"
              className="h-auto w-full object-contain sm:mx-auto sm:max-w-[560px]"
            />
          </motion.div>

          {/* Points list */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-6"
          >
            {points.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2 text-sm font-bold leading-5 text-[#173252] sm:text-base"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-orange-500" />
                {p}
              </li>
            ))}
          </motion.ul>

          {/* ================= TRUST BADGES — mobile + desktop ================= */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-7 grid max-w-xl grid-cols-3 gap-2.5 sm:mt-8 sm:gap-4"
          >
            {trustBadges.map(({ image, label, sub, grad, ring }) => (
              <motion.div
                key={label}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-2 pb-3 pt-4 text-center shadow-[0_10px_28px_-14px_rgba(10,30,70,0.3)] transition-shadow duration-300 hover:shadow-[0_22px_44px_-16px_rgba(10,30,70,0.4)] sm:px-3 sm:pb-4 sm:pt-5"
              >
                {/* top coloured line */}
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${grad}`}
                />

                {/* icon with soft coloured ring */}
                <span
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${ring} transition-transform duration-500 group-hover:scale-110 sm:h-[4.5rem] sm:w-[4.5rem]`}
                >
                  <img
                    src={image}
                    alt={label}
                    className="h-10 w-10 object-contain sm:h-14 sm:w-14"
                  />
                </span>

                <p className="mt-2 text-[11px] font-extrabold leading-tight text-[#173252] sm:mt-3 sm:text-sm">
                  {label}
                </p>

                {/* sub text: mobile pe hidden, tablet/desktop pe visible */}
                <p className="mt-1 hidden text-xs leading-snug text-slate-500 sm:block">
                  {sub}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* ================= RATING + MINI PROCESS — mobile + desktop ================= */}
                    <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{
              opacity: 1,
              y: 0,
              boxShadow: [
                "0 10px 28px -14px rgba(10,30,70,0.3), 0 0 0 0px rgba(249,115,22,0)",
                "0 10px 28px -14px rgba(10,30,70,0.3), 0 0 0 5px rgba(249,115,22,0.16)",
                "0 10px 28px -14px rgba(10,30,70,0.3), 0 0 0 0px rgba(249,115,22,0)",
              ],
            }}
            transition={{
              duration: 0.6,
              delay: 0.7,
              ease: "easeOut",
              boxShadow: {
                duration: 2.8,
                delay: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="mt-4 max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_28px_-14px_rgba(10,30,70,0.3)] sm:mt-5"
          >
            {/* rating row */}
            <div className="relative flex flex-col gap-3 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-orange-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
              {/* Background shine sweep */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.span
                  className="absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                  animate={{ x: ["-150%", "520%"] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    delay: 1.6,
                    ease: "easeInOut",
                  }}
                />
              </div>

              <div className="relative z-10 flex items-center gap-3">
                {/* Rating number pop */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 14,
                    delay: 0.9,
                  }}
                  className="font-display text-3xl font-extrabold leading-none text-[#126dc4]"
                >
                  4.9
                </motion.span>

                <div>
                  {/* Stars: pop in one by one, then twinkle */}
                  <div className="flex gap-0.5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0, rotate: -40 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 12,
                          delay: 1 + s * 0.1,
                        }}
                        className="inline-flex"
                      >
                        <motion.span
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{
                            duration: 0.6,
                            delay: 2.2 + s * 0.15,
                            repeat: Infinity,
                            repeatDelay: 3,
                            ease: "easeInOut",
                          }}
                          className="inline-flex"
                        >
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        </motion.span>
                      </motion.span>
                    ))}
                  </div>

                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.3 }}
                    className="mt-0.5 text-xs font-semibold text-slate-600"
                  >
                    Google rating · 2,401 reviews
                  </motion.p>
                </div>
              </div>

              {/* Animated "businesses served" badge */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1, ease: "easeOut" }}
                className="relative z-10 mx-1 w-fit"
              >
                {/* Blip ring 1 */}
                <motion.span
                  className="pointer-events-none absolute inset-0 rounded-full bg-amber-400"
                  animate={{ scale: [1, 1.18], opacity: [0.55, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />

                {/* Blip ring 2 (delayed, for the double "blip blip") */}
                <motion.span
                  className="pointer-events-none absolute inset-0 rounded-full bg-orange-400"
                  animate={{ scale: [1, 1.18], opacity: [0.45, 0] }}
                  transition={{
                    duration: 1.6,
                    delay: 0.5,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />

                {/* The badge itself */}
                <motion.span
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(249,115,22,0.7)]"
                >
                  {/* Live dot */}
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>

                  <span className="relative z-10">1,00,000+ businesses served</span>

                  {/* Side shine sweep */}
                  <motion.span
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                    animate={{ x: ["-120%", "420%"] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      ease: "easeInOut",
                    }}
                  />
                </motion.span>
              </motion.div>
            </div>

            {/* mini process row: mobile pe 3 columns (number upar, text neeche) */}
            <div className="grid grid-cols-3 gap-2 px-3 py-4 sm:flex sm:items-center sm:justify-between sm:gap-2 sm:px-5">
              {miniSteps.map((step, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 + i * 0.15 }}
                  className="flex flex-col items-center gap-1.5 text-center sm:flex-1 sm:flex-row sm:gap-2 sm:text-left"
                >
                  {/* Number circle with blip ring (runs 1 -> 2 -> 3 in a loop) */}
                  <span className="relative flex h-7 w-7 shrink-0">
                    <motion.span
                      className="pointer-events-none absolute inset-0 rounded-full bg-[#1e88e5]"
                      animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                      transition={{
                        duration: 0.9,
                        delay: 1.8 + i * 0.9,
                        repeat: Infinity,
                        repeatDelay: 1.8,
                        ease: "easeOut",
                      }}
                    />

                    <motion.span
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{
                        duration: 0.9,
                        delay: 1.8 + i * 0.9,
                        repeat: Infinity,
                        repeatDelay: 1.8,
                        ease: "easeInOut",
                      }}
                      className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#126dc4] to-[#1e88e5] text-xs font-bold text-white"
                    >
                      {i + 1}
                    </motion.span>
                  </span>

                  <span className="text-[11px] font-bold leading-tight text-[#173252] sm:text-xs">
                    {step}
                  </span>

                  {i < miniSteps.length - 1 && (
                    <motion.span
                      animate={{ x: [0, 6, 0] }}
                      transition={{
                        duration: 0.9,
                        delay: 1.8 + i * 0.9,
                        repeat: Infinity,
                        repeatDelay: 1.8,
                        ease: "easeInOut",
                      }}
                      className="ml-auto hidden shrink-0 sm:block"
                    >
                      <ArrowRight className="h-4 w-4 text-orange-500" />
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* =====================================================
            RIGHT — FORM + IMAGE (desktop)
        ====================================================== */}

        <div className="order-2 flex flex-col items-center lg:items-center">
          {/* FORM — Mobile: first, Desktop: second */}
          <motion.div
            id="top-form"
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="relative order-1 mt-2 w-full max-w-sm scroll-mt-4 lg:order-2 lg:mt-8 lg:max-w-md"
          >
            <LeadForm id="lead-form" />
          </motion.div>

          {/* BANNER IMAGE — DESKTOP ONLY */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative order-2 mt-0 hidden items-end justify-center lg:order-1 lg:flex"
          >
            <img
              src={heroImage}
              alt="GeM registration by Legal Papers India"
              className="relative z-10 h-auto w-64 object-contain drop-shadow-[0_22px_35px_rgba(30,70,120,0.22)] md:w-80 lg:w-[24rem] xl:w-[28rem]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
