// import { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowLeft,
//   CheckCircle2,
//   Loader2,
//   ChevronDown,
//   RefreshCw,
// } from "lucide-react";

// const STATES_API = "https://countriesnow.space/api/v0.1/countries/states";

// const BUSINESS_TYPES = [
//   "Sole Proprietorship",
//   "LLP Firm",
//   "Limited",
//   "OPC/Pvt Ltd",
//   "Partnership",
//   "Others",
// ];

// const NATURE_OF_BUSINESS = ["Trading", "Manufacturing", "Services", "Other"];

// const STEPS = ["Contact", "Business", "Verify"];

// const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

// const makeCaptcha = (len = 5) =>
//   Array.from(
//     { length: len },
//     () => CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)]
//   ).join("");

// const fieldClass =
//   "rounded-lg border border-blue-600/50 bg-paper/60 px-4 py-3 text-base text-ink outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-300/40";

// /* ------------------------------------------------------------------ */
// /* Reusable custom dropdown — always opens downward, unlike native    */
// /* <select>.                                                          */
// /* ------------------------------------------------------------------ */
// function Dropdown({
//   value,
//   options,
//   placeholder,
//   onSelect,
//   loading = false,
//   loadingText = "Loading…",
//   errorText = "",
// }) {
//   const [open, setOpen] = useState(false);
//   const ref = useRef(null);

//   // close when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) setOpen(false);
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const label = loading
//     ? loadingText
//     : errorText
//     ? errorText
//     : value || placeholder;

//   return (
//     <div className="relative" ref={ref}>
//       <button
//         type="button"
//         onClick={() => !loading && setOpen((o) => !o)}
//         disabled={loading}
//         className="flex w-full items-center justify-between rounded-lg border border-blue-600/50 bg-paper/60 px-4 py-3 text-left text-base outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-300/40 disabled:text-slate-400"
//       >
//         <span className={value ? "text-ink" : "text-slate-400"}>{label}</span>

//         {loading ? (
//           <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
//         ) : (
//           <ChevronDown
//             className={`h-4 w-4 text-slate-400 transition-transform ${
//               open ? "rotate-180" : ""
//             }`}
//           />
//         )}
//       </button>

//       <AnimatePresence>
//         {open && options.length > 0 && (
//           <motion.ul
//             initial={{ opacity: 0, y: -6 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -6 }}
//             transition={{ duration: 0.15 }}
//             className="absolute left-0 right-0 top-full z-50 mt-1 max-h-56 overflow-y-auto rounded-lg border border-navy-700/15 bg-white shadow-[0_20px_40px_-15px_rgba(10,20,40,0.35)]"
//           >
//             {options.map((opt) => (
//               <li key={opt}>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     onSelect(opt);
//                     setOpen(false);
//                   }}
//                   className={`block w-full px-4 py-2.5 text-left text-base hover:bg-gold-300/15 ${
//                     opt === value ? "bg-gold-300/20 text-black" : "text-ink"
//                   }`}
//                 >
//                   {opt}
//                 </button>
//               </li>
//             ))}
//           </motion.ul>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* Main form                                                          */
// /* ------------------------------------------------------------------ */
// export default function LeadForm({ variant = "card" }) {
//   const [step, setStep] = useState(1);

//   const [form, setForm] = useState({
//     // step 1 (required)
//     name: "",
//     phone: "",
//     email: "",
//     state: "",
//     // step 2 (optional)
//     businessType: "",
//     natureOfBusiness: "",
//     address: "",
//     pan: "",
//   });

//   const [captcha, setCaptcha] = useState(() => makeCaptcha());
//   const [captchaInput, setCaptchaInput] = useState("");

//   const [submitted, setSubmitted] = useState(false);
//   const [error, setError] = useState("");

//   const [states, setStates] = useState([]);
//   const [statesLoading, setStatesLoading] = useState(true);
//   const [statesError, setStatesError] = useState(false);

//   useEffect(() => {
//     let cancelled = false;

//     const loadStates = async () => {
//       setStatesLoading(true);
//       setStatesError(false);
//       try {
//         const res = await fetch(STATES_API, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ country: "India" }),
//         });
//         if (!res.ok) throw new Error("Request failed");
//         const json = await res.json();
//         const list = json?.data?.states?.map((s) => s.name) ?? [];
//         if (!cancelled) setStates(list);
//       } catch (err) {
//         if (!cancelled) setStatesError(true);
//       } finally {
//         if (!cancelled) setStatesLoading(false);
//       }
//     };

//     loadStates();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const setField = (name, value) => setForm((f) => ({ ...f, [name]: value }));

//   const refreshCaptcha = () => {
//     setCaptcha(makeCaptcha());
//     setCaptchaInput("");
//   };

//   const goBack = () => {
//     setError("");
//     setStep((s) => Math.max(1, s - 1));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     /* ---------- STEP 1: required fields ---------- */
//     if (step === 1) {
//       const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
//       if (
//         !form.name.trim() ||
//         !/^[0-9]{10}$/.test(form.phone) ||
//         !emailValid ||
//         !form.state
//       ) {
//         setError(
//           "Please fill every field correctly (10-digit phone, valid email)."
//         );
//         return;
//       }
//       setError("");
//       setStep(2);
//       return;
//     }

//     /* ---------- STEP 2: all optional ---------- */
//     if (step === 2) {
//       if (form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan)) {
//         setError("PAN looks incorrect. Format: ABCDE1234F (or leave it blank).");
//         return;
//       }
//       setError("");
//       setStep(3);
//       return;
//     }

//     /* ---------- STEP 3: captcha + final submit ---------- */
//     if (captchaInput.trim().toUpperCase() !== captcha) {
//       setError("Captcha does not match. Please try again.");
//       refreshCaptcha();
//       return;
//     }

//     setError("");
//     // TODO: wire this up to the real lead-capture endpoint.
//     // payload = { ...form }
//     setSubmitted(true);
//   };

//   if (submitted) {
//     return (
//       <div className="flex flex-col items-center gap-3 rounded-2xl border border-seal/30 bg-seal/5 px-6 py-10 text-center">
//         <CheckCircle2 className="h-10 w-10 text-seal" strokeWidth={1.5} />
//         <p className="font-display text-xl font-bold text-black">
//           Request received
//         </p>
//         <p className="text-base text-slate-800">
//           A compliance expert will call {form.name.split(" ")[0]} within 30
//           minutes.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className={
//         variant === "card"
//           ? "rounded-2xl border border-navy-700/10 bg-white/95 p-6 shadow-[0_20px_60px_-25px_rgba(10,20,40,0.45)] backdrop-blur"
//           : ""
//       }
//     >
//       {variant === "card" && (
//         <div className="-mx-6 -mt-6 mb-5 relative overflow-hidden rounded-t-2xl bg-blue-600 px-6 py-3.5">
//           {/* Background shine */}
//           <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500" />

//           {/* Decorative glow */}
//           <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" />

//           <p className="relative z-10 font-display text-xl font-bold text-white sm:text-2xl">
//             Start your GeM profile registration
//           </p>
//         </div>
//       )}

//       {/* Step indicator */}
//       <div className="mb-4">
//         <div className="flex items-center gap-2">
//           {STEPS.map((label, i) => {
//             const n = i + 1;
//             const active = n === step;
//             const done = n < step;

//             return (
//               <div key={label} className="flex flex-1 flex-col gap-1.5">
//                 <span
//                   className={`h-1.5 rounded-full transition-colors duration-300 ${
//                     done || active ? "bg-blue-600" : "bg-slate-200"
//                   }`}
//                 />
//                 <span
//                   className={`text-[11px] font-semibold uppercase tracking-wide ${
//                     active
//                       ? "text-blue-700"
//                       : done
//                       ? "text-slate-600"
//                       : "text-slate-400"
//                   }`}
//                 >
//                   {label}
//                 </span>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       <AnimatePresence mode="wait">
//         {/* ===================== STEP 1 ===================== */}
//         {step === 1 && (
//           <motion.div
//             key="step1"
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: -20 }}
//             transition={{ duration: 0.2 }}
//           >
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Full name"
//                 value={form.name}
//                 onChange={handleChange}
//                 className={`col-span-1 sm:col-span-2 ${fieldClass}`}
//               />
//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder="Mobile number"
//                 value={form.phone}
//                 onChange={handleChange}
//                 maxLength={10}
//                 className={fieldClass}
//               />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email address"
//                 value={form.email}
//                 onChange={handleChange}
//                 className={fieldClass}
//               />

//               <div className="col-span-1 sm:col-span-2">
//                 <Dropdown
//                   value={form.state}
//                   options={states}
//                   placeholder="Select state"
//                   loading={statesLoading}
//                   loadingText="Loading states…"
//                   errorText={statesError ? "Couldn't load states" : ""}
//                   onSelect={(v) => setField("state", v)}
//                 />
//               </div>
//             </div>

//             {statesError && (
//               <p className="mt-2 text-sm text-red-500">
//                 State list couldn't be fetched right now — please retry, or the
//                 field will stay blank.
//               </p>
//             )}
//           </motion.div>
//         )}

//         {/* ===================== STEP 2 (optional) ===================== */}
//         {step === 2 && (
//           <motion.div
//             key="step2"
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: -20 }}
//             transition={{ duration: 0.2 }}
//           >
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//               <Dropdown
//                 value={form.businessType}
//                 options={BUSINESS_TYPES}
//                 placeholder="Business Type (optional)"
//                 onSelect={(v) => setField("businessType", v)}
//               />

//               <Dropdown
//                 value={form.natureOfBusiness}
//                 options={NATURE_OF_BUSINESS}
//                 placeholder="Nature of Business (optional)"
//                 onSelect={(v) => setField("natureOfBusiness", v)}
//               />

//               <input
//                 type="text"
//                 name="address"
//                 placeholder="Full address (optional)"
//                 value={form.address}
//                 onChange={handleChange}
//                 className={`col-span-1 sm:col-span-2 ${fieldClass}`}
//               />

//               <input
//                 type="text"
//                 name="pan"
//                 placeholder="PAN number (optional)"
//                 value={form.pan}
//                 onChange={(e) =>
//                   setField(
//                     "pan",
//                     e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "")
//                   )
//                 }
//                 maxLength={10}
//                 className={`col-span-1 sm:col-span-2 ${fieldClass}`}
//               />
//             </div>
//           </motion.div>
//         )}

//         {/* ===================== STEP 3 (captcha) ===================== */}
//         {step === 3 && (
//           <motion.div
//             key="step3"
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: -20 }}
//             transition={{ duration: 0.2 }}
//           >
//             <p className="mb-3 text-sm text-slate-600">
//               Last step — enter the captcha below to submit.
//             </p>

//             <div className="flex items-center gap-3">
//               {/* Captcha box */}
//               <div
//                 className="relative flex h-12 flex-1 select-none items-center justify-center gap-1 overflow-hidden rounded-lg border border-blue-600/40 bg-gradient-to-r from-blue-50 via-white to-blue-50"
//                 aria-label="Captcha code"
//               >
//                 {/* noise lines */}
//                 <span className="pointer-events-none absolute left-0 top-1/2 h-px w-full -rotate-6 bg-slate-400/60" />
//                 <span className="pointer-events-none absolute left-0 top-1/3 h-px w-full rotate-3 bg-blue-400/50" />

//                 {captcha.split("").map((ch, i) => (
//                   <span
//                     key={`${ch}-${i}`}
//                     className="relative z-10 font-mono text-2xl font-extrabold text-navy-700"
//                     style={{
//                       transform: `rotate(${((i * 37) % 21) - 10}deg) translateY(${
//                         ((i * 13) % 7) - 3
//                       }px)`,
//                       letterSpacing: "0.1em",
//                     }}
//                   >
//                     {ch}
//                   </span>
//                 ))}
//               </div>

//               <button
//                 type="button"
//                 onClick={refreshCaptcha}
//                 title="Reload captcha"
//                 aria-label="Reload captcha"
//                 className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-blue-600/50 text-blue-700 transition hover:bg-blue-50"
//               >
//                 <RefreshCw className="h-5 w-5" />
//               </button>
//             </div>

//             <input
//               type="text"
//               name="captcha"
//               placeholder="Enter captcha"
//               value={captchaInput}
//               onChange={(e) => setCaptchaInput(e.target.value)}
//               maxLength={captcha.length}
//               autoComplete="off"
//               className={`mt-3 w-full ${fieldClass}`}
//             />
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

//       {/* Buttons */}
//       <div className="mt-4 flex items-center gap-3">
//         {step > 1 && (
//           <motion.button
//             whileTap={{ scale: 0.98 }}
//             type="button"
//             onClick={goBack}
//             className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-blue-600/50 bg-white px-5 py-3.5 text-base font-bold text-blue-700 transition hover:bg-blue-50"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back
//           </motion.button>
//         )}

//         <motion.button
//           whileTap={{ scale: 0.98 }}
//           type="submit"
//           className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-600 px-5 py-3.5 text-base font-bold text-white transition hover:bg-navy-700"
//         >
//           {step < 3 ? "Next" : "Get consultation now"}
//           <ArrowRight className="h-4 w-4" />
//         </motion.button>
//       </div>

//       <p className="mt-3 text-center text-xs text-slate-500">
//         No spam. Just a callback from a real compliance expert.
//       </p>
//     </form>
//   );
// }




import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  ChevronDown,
  RefreshCw,
} from "lucide-react";
import { submitLeadToCrm, INDIAN_STATES } from "../utils/submitLead";

const BUSINESS_TYPES = [
  "Sole Proprietorship",
  "LLP Firm",
  "Limited",
  "OPC/Pvt Ltd",
  "Partnership",
  "Others",
];

const NATURE_OF_BUSINESS = ["Trading", "Manufacturing", "Services", "Other"];

const STEPS = ["Contact", "Business", "Verify"];

const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const makeCaptcha = (len = 5) =>
  Array.from(
    { length: len },
    () => CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)]
  ).join("");

const fieldClass =
  "rounded-lg border border-blue-600/50 bg-paper/60 px-4 py-3 text-base text-ink outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-300/40";

/* ------------------------------------------------------------------ */
/* Reusable custom dropdown — always opens downward, unlike native    */
/* <select>.                                                          */
/* ------------------------------------------------------------------ */
function Dropdown({ value, options, placeholder, onSelect }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-lg border border-blue-600/50 bg-paper/60 px-4 py-3 text-left text-base outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-300/40"
      >
        <span className={value ? "text-ink" : "text-slate-400"}>
          {value || placeholder}
        </span>

        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && options.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full z-50 mt-1 max-h-56 overflow-y-auto rounded-lg border border-navy-700/15 bg-white shadow-[0_20px_40px_-15px_rgba(10,20,40,0.35)]"
          >
            {options.map((opt) => (
              <li key={opt}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(opt);
                    setOpen(false);
                  }}
                  className={`block w-full px-4 py-2.5 text-left text-base hover:bg-gold-300/15 ${
                    opt === value ? "bg-gold-300/20 text-black" : "text-ink"
                  }`}
                >
                  {opt}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main form                                                          */
/* ------------------------------------------------------------------ */
export default function LeadForm({ variant = "card" }) {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    // step 1 (required)
    name: "",
    phone: "",
    email: "",
    state: "",
    // step 2 (optional)
    businessType: "",
    natureOfBusiness: "",
    address: "",
    pan: "",
  });

  const [captcha, setCaptcha] = useState(() => makeCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const setField = (name, value) => setForm((f) => ({ ...f, [name]: value }));

  const refreshCaptcha = () => {
    setCaptcha(makeCaptcha());
    setCaptchaInput("");
  };

  const goBack = () => {
    if (submitting) return;
    setError("");
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* ---------- STEP 1: required fields ---------- */
    if (step === 1) {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
      if (
        !form.name.trim() ||
        !/^[6-9][0-9]{9}$/.test(form.phone) ||
        !emailValid ||
        !form.state
      ) {
        setError(
          "Please fill every field correctly (10-digit phone, valid email)."
        );
        return;
      }
      setError("");
      setStep(2);
      return;
    }

    /* ---------- STEP 2: all optional ---------- */
    if (step === 2) {
      if (form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan)) {
        setError("PAN looks incorrect. Format: ABCDE1234F (or leave it blank).");
        return;
      }
      setError("");
      setStep(3);
      return;
    }

    /* ---------- STEP 3: captcha + final submit ---------- */
    if (submitting) return; // double click / double Enter guard

    if (captchaInput.trim().toUpperCase() !== captcha) {
      setError("Captcha does not match. Please try again.");
      refreshCaptcha();
      return;
    }

    setError("");
    setSubmitting(true);

    const result = await submitLeadToCrm(form);

    setSubmitting(false);

    if (!result.ok) {
      setError(
        result.timeout
          ? "This is taking longer than usual. If you have already submitted today, our team will contact you shortly."
          : "Something went wrong while submitting. Please check your internet and try again."
      );
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-seal/30 bg-seal/5 px-6 py-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-seal" strokeWidth={1.5} />
        <p className="font-display text-xl font-bold text-black">
          Request received
        </p>
        <p className="text-base text-slate-800">
          A compliance expert will call {form.name.split(" ")[0]} within 30
          minutes.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        variant === "card"
          ? "rounded-2xl border border-navy-700/10 bg-white/95 p-6 shadow-[0_20px_60px_-25px_rgba(10,20,40,0.45)] backdrop-blur"
          : ""
      }
    >
      {variant === "card" && (
        <div className="-mx-6 -mt-6 mb-5 relative overflow-hidden rounded-t-2xl bg-blue-600 px-6 py-3.5">
          {/* Background shine */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500" />

          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" />

          <p className="relative z-10 font-display text-xl font-bold text-white sm:text-2xl">
            Start your GeM profile registration
          </p>
        </div>
      )}

      {/* Step indicator */}
      <div className="mb-4">
        <div className="flex items-center gap-2">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const active = n === step;
            const done = n < step;

            return (
              <div key={label} className="flex flex-1 flex-col gap-1.5">
                <span
                  className={`h-1.5 rounded-full transition-colors duration-300 ${
                    done || active ? "bg-blue-600" : "bg-slate-200"
                  }`}
                />
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wide ${
                    active
                      ? "text-blue-700"
                      : done
                      ? "text-slate-600"
                      : "text-slate-400"
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* ===================== STEP 1 ===================== */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
                className={`col-span-1 sm:col-span-2 ${fieldClass}`}
              />
              <input
                type="tel"
                name="phone"
                placeholder="Mobile number"
                value={form.phone}
                onChange={(e) =>
                  setField("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                maxLength={10}
                className={fieldClass}
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={form.email}
                onChange={handleChange}
                className={fieldClass}
              />

              <div className="col-span-1 sm:col-span-2">
                <Dropdown
                  value={form.state}
                  options={INDIAN_STATES}
                  placeholder="Select state"
                  onSelect={(v) => setField("state", v)}
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* ===================== STEP 2 (optional) ===================== */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Dropdown
                value={form.businessType}
                options={BUSINESS_TYPES}
                placeholder="Business Type (optional)"
                onSelect={(v) => setField("businessType", v)}
              />

              <Dropdown
                value={form.natureOfBusiness}
                options={NATURE_OF_BUSINESS}
                placeholder="Nature of Business (optional)"
                onSelect={(v) => setField("natureOfBusiness", v)}
              />

              <input
                type="text"
                name="address"
                placeholder="Full address (optional)"
                value={form.address}
                onChange={handleChange}
                className={`col-span-1 sm:col-span-2 ${fieldClass}`}
              />

              <input
                type="text"
                name="pan"
                placeholder="PAN number (optional)"
                value={form.pan}
                onChange={(e) =>
                  setField(
                    "pan",
                    e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "")
                  )
                }
                maxLength={10}
                className={`col-span-1 sm:col-span-2 ${fieldClass}`}
              />
            </div>
          </motion.div>
        )}

        {/* ===================== STEP 3 (captcha) ===================== */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <p className="mb-3 text-sm text-slate-600">
              Last step — enter the captcha below to submit.
            </p>

            <div className="flex items-center gap-3">
              {/* Captcha box */}
              <div
                className="relative flex h-12 flex-1 select-none items-center justify-center gap-1 overflow-hidden rounded-lg border border-blue-600/40 bg-gradient-to-r from-blue-50 via-white to-blue-50"
                aria-label="Captcha code"
              >
                {/* noise lines */}
                <span className="pointer-events-none absolute left-0 top-1/2 h-px w-full -rotate-6 bg-slate-400/60" />
                <span className="pointer-events-none absolute left-0 top-1/3 h-px w-full rotate-3 bg-blue-400/50" />

                {captcha.split("").map((ch, i) => (
                  <span
                    key={`${ch}-${i}`}
                    className="relative z-10 font-mono text-2xl font-extrabold text-navy-700"
                    style={{
                      transform: `rotate(${((i * 37) % 21) - 10}deg) translateY(${
                        ((i * 13) % 7) - 3
                      }px)`,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={refreshCaptcha}
                title="Reload captcha"
                aria-label="Reload captcha"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-blue-600/50 text-blue-700 transition hover:bg-blue-50"
              >
                <RefreshCw className="h-5 w-5" />
              </button>
            </div>

            <input
              type="text"
              name="captcha"
              placeholder="Enter captcha"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              maxLength={captcha.length}
              autoComplete="off"
              className={`mt-3 w-full ${fieldClass}`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {/* Buttons */}
      <div className="mt-4 flex items-center gap-3">
        {step > 1 && (
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={goBack}
            disabled={submitting}
            className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-blue-600/50 bg-white px-5 py-3.5 text-base font-bold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </motion.button>
        )}

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-600 px-5 py-3.5 text-base font-bold text-white transition hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting…
            </>
          ) : (
            <>
              {step < 3 ? "Next" : "Get consultation now"}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </motion.button>
      </div>

      <p className="mt-3 text-center text-xs text-slate-500">
        No spam. Just a callback from a real compliance expert.
      </p>
    </form>
  );
}