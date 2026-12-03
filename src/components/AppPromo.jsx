
import { motion } from "framer-motion";
import {
  BellRing,
  PackageCheck,
  Headset,
  BadgeCheck,
  Smartphone,
} from "lucide-react";
import screenshotOne from "../assets/app.jpeg";
import screenshotTwo from "../assets/app1.jpeg";

const PLAYSTORE_BADGE =
  "https://www.legalpapersindia.com/assets/images/category/app-advertisement-section-ppn.webp";

const PLAYSTORE_URL =
  "https://play.google.com/store/apps/details?id=com.legalpapers.india&pcampaignid=web_share";

const features = [
  {
    icon: BellRing,
    title: "Compliance Updates",
    text: "Get current time compliance updates on your phone.",
    chip: "bg-amber-400/20 text-amber-300 ring-1 ring-amber-300/30",
  },
  {
    icon: PackageCheck,
    title: "Track Your Order",
    text: "Check your order status anytime, anywhere.",
    chip: "bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-300/30",
  },
  {
    icon: Headset,
    title: "Connect Easily",
    text: "Reach our professionals on call, chat & email.",
    chip: "bg-sky-400/20 text-sky-300 ring-1 ring-sky-300/30",
  },
  {
    icon: BadgeCheck,
    title: "100% Free App",
    text: "Download free from the Google Play Store.",
    chip: "bg-rose-400/20 text-rose-300 ring-1 ring-rose-300/30",
  },
];

export default function AppPromo() {
  return (
    <section className="relative w-full overflow-hidden bg-navy-600">
      {/* Background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Decorative glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center gap-8 px-5 py-10 lg:flex-row lg:justify-between lg:gap-10 lg:px-8">
        {/* LEFT CONTENT */}
        <div className="w-full max-w-xl text-center lg:text-left">
          {/* Eyebrow tag */}
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-500"
          >
            <Smartphone className="h-3.5 w-3.5" />
            Free Mobile App
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-3 font-display text-2xl leading-snug text-white sm:text-3xl"
          >
            NOW YOUR COMPLIANCE PARTNER ONE CLICK AWAY WITH LEGAL PAPERS INDIA
            APP !
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/75 lg:mx-0"
          >
            Download our free application from Play Store to get current time
            compliance updates and track your order status. Easy to connect
            with our professionals on call, chat & email.
          </motion.p>

          {/* Features */}
          <div className="mt-5 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
            {features.map((f, i) => {
              const Icon = f.icon;

              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${f.chip}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      {f.title}
                    </p>
                    <p className="text-xs leading-snug text-white/65">
                      {f.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* PLAY STORE */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href={PLAYSTORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Get it on Google Play"
              className="inline-block transition hover:opacity-90"
            >
              <img
                src={PLAYSTORE_BADGE}
                alt="Get it on Google Play"
                loading="lazy"
                className="h-12 w-auto"
              />
            </a>

            <p className="text-xs text-white/60">
              Free to download · Available on Android
            </p>
          </motion.div>
        </div>

        {/* RIGHT APP SCREENSHOTS (original layout) */}
        <div className="relative flex h-72 w-full max-w-xs items-center justify-center sm:h-80">
          {/* First screenshot */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -10 }}
            whileInView={{ opacity: 1, y: 0, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="absolute left-0 top-4 w-40 -rotate-6 overflow-hidden rounded-[1.75rem] border-4 border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] sm:w-44"
          >
            <img
              src={screenshotOne}
              alt="Legal Papers India app screenshot"
              loading="lazy"
              className="aspect-[9/19] w-full object-cover"
            />
          </motion.div>

          {/* Second screenshot */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: 10 }}
            whileInView={{ opacity: 1, y: 0, rotate: 6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="absolute bottom-4 right-0 w-40 rotate-6 overflow-hidden rounded-[1.75rem] border-4 border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] sm:w-44"
          >
            <img
              src={screenshotTwo}
              alt="Legal Papers India app screenshot"
              loading="lazy"
              className="aspect-[9/19] w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}