// import { useEffect, useState } from "react";

// export default function App() {
//   const [accepted, setAccepted] = useState(false);
//   const [declined, setDeclined] = useState(false);
//   const [magic, setMagic] = useState(false);
//   const [noPosition, setNoPosition] = useState(null);
//   const [expired, setExpired] = useState(false);
//   const [giftOpen, setGiftOpen] = useState(false);

//   const [timeLeft, setTimeLeft] = useState({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });

//   const [form, setForm] = useState({
//     date: "",
//     time: "",
//     contactType: "Instagram ID",
//     contact: "",
//     message: "",
//   });

//   const MY_WHATSAPP = "919142511468";
//   const MY_EMAIL = "amarnathgithub@gmail.com";

//   // The page expires at midnight on January 1, 2027, using local device time.
//   useEffect(() => {
//     const updateCountdown = () => {
//       const now = new Date();
//       const newYear = new Date(2027, 0, 1, 0, 0, 0);
//       const difference = newYear.getTime() - now.getTime();

//       if (difference <= 0) {
//         setExpired(true);
//         return;
//       }

//       setTimeLeft({
//         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//         minutes: Math.floor((difference / (1000 * 60)) % 60),
//         seconds: Math.floor((difference / 1000) % 60),
//       });
//     };

//     updateCountdown();
//     const interval = setInterval(updateCountdown, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   // Keep the magic moment visible for five seconds.
//   const handleYes = () => {
//     if (magic || expired) return;
//     setMagic(true);

//     setTimeout(() => {
//       setAccepted(true);
//       setMagic(false);
//     }, 5000);
//   };

//   // The No button stays visible and moves to a new safe viewport position.
//   const moveNoButton = () => {
//     const buttonWidth = 135;
//     const buttonHeight = 52;
//     const margin = 12;
//     const maxX = Math.max(margin, window.innerWidth - buttonWidth - margin);
//     const maxY = Math.max(margin, window.innerHeight - buttonHeight - margin);

//     setNoPosition({
//       left: `${margin + Math.random() * (maxX - margin)}px`,
//       top: `${margin + Math.random() * (maxY - margin)}px`,
//     });
//   };

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setForm((previous) => ({ ...previous, [name]: value }));
//   };

//   const getMessage = () => `
// Hello! ❤️

// I'd love to connect with you.

// Meeting date: ${form.date || "Not decided"}
// Meeting time: ${form.time || "Flexible"}

// Contact type: ${form.contactType}
// Contact: ${form.contact}

// Message: ${form.message || "Looking forward to knowing you!"}
// `;

//   const validateContact = () => {
//     if (!form.contact.trim()) {
//       alert("Please enter your contact information.");
//       return false;
//     }
//     return true;
//   };

//   const sendWhatsApp = () => {
//     if (!validateContact()) return;
//     const url = `https://wa.me/${MY_WHATSAPP}?text=${encodeURIComponent(getMessage())}`;
//     window.open(url, "_blank", "noopener,noreferrer");
//   };

//   const sendEmail = () => {
//     if (!validateContact()) return;
//     const subject = encodeURIComponent("A little hello ❤️");
//     const body = encodeURIComponent(getMessage());
//     window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
//   };

//   const resetPage = () => {
//     setAccepted(false);
//     setDeclined(false);
//     setNoPosition(null);
//     setGiftOpen(false);
//   };

//   const Countdown = () => (
//     <div className="flex justify-center gap-2 sm:gap-3">
//       {[
//         ["Days", timeLeft.days],
//         ["Hours", timeLeft.hours],
//         ["Minutes", timeLeft.minutes],
//         ["Seconds", timeLeft.seconds],
//       ].map(([label, value]) => (
//         <div
//           key={label}
//           className="min-w-[48px] rounded-xl border border-white/20 bg-white/10 px-2.5 py-1.5 text-center sm:min-w-[58px] sm:px-3"
//         >
//           <div className="text-lg font-semibold tabular-nums text-white sm:text-xl">
//             {String(value).padStart(2, "0")}
//           </div>
//           <div className="text-[8px] uppercase tracking-wider text-rose-200 sm:text-[9px]">
//             {label}
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   if (expired) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-rose-950 via-purple-950 to-[#180d25] p-5">
//         <div className="w-full max-w-lg rounded-[32px] border border-white/20 bg-white/10 p-8 text-center backdrop-blur-xl sm:p-10">
//           <div className="mb-5 text-6xl">🎆</div>
//           <h1 className="font-serif text-3xl text-white sm:text-4xl">A New Year, A New Chapter</h1>
//           <p className="mt-5 leading-7 text-rose-100">
//             This little note was meant for the moments before the New Year. Thank you for being part of its story.
//           </p>
//           <p className="mt-7 font-serif text-xl text-rose-200">Wishing you a beautiful 2027. ❤️</p>
//         </div>
//       </main>
//     );
//   }

//   if (declined) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#fff4f5] p-5">
//         <div className="w-full max-w-md rounded-[32px] bg-white p-8 text-center shadow-xl sm:p-10">
//           <div className="mb-5 text-6xl">🌷</div>
//           <h1 className="mb-4 font-serif text-3xl text-rose-800">Thank you for being honest.</h1>
//           <p className="leading-7 text-gray-500">
//             No worries at all. Your choice deserves respect. Wishing you happiness and beautiful days ahead.
//           </p>
//           <p className="mt-6 font-serif text-rose-500">Take care! ❤️</p>
//           <button onClick={resetPage} className="mt-6 rounded-full border border-rose-200 px-5 py-2 text-sm text-rose-600 transition hover:bg-rose-50">
//             Back to the page
//           </button>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <>
//       <style>{`
//         @keyframes floatHeart {
//           0% { transform: translateY(100vh) rotate(0deg) scale(.5); opacity: 0; }
//           15% { opacity: 1; }
//           100% { transform: translateY(-110vh) rotate(360deg) scale(1.2); opacity: 0; }
//         }
//         @keyframes sparkle {
//           0%, 100% { opacity: 0; transform: scale(.3) rotate(0deg); }
//           50% { opacity: 1; transform: scale(1.4) rotate(90deg); }
//         }
//         @keyframes reveal {
//           from { opacity: 0; transform: scale(.7) translateY(30px); }
//           to { opacity: 1; transform: scale(1) translateY(0); }
//         }
//         @keyframes glow {
//           0%, 100% { box-shadow: 0 0 25px #fb7185; }
//           50% { box-shadow: 0 0 75px #f9a8d4, 0 0 120px #fda4af; }
//         }
//         @keyframes giftBounce {
//           0%, 100% { transform: translateY(0) rotate(-3deg); }
//           50% { transform: translateY(-7px) rotate(3deg); }
//         }
//         .heart-particle { position: absolute; bottom: -50px; animation: floatHeart 4s ease-in forwards; pointer-events: none; }
//         .sparkle { position: absolute; animation: sparkle 1.5s ease-in-out infinite; pointer-events: none; }
//         .magic-card { animation: reveal 1.2s ease-out forwards, glow 2s ease-in-out infinite; }
//         .gift-bounce { animation: giftBounce 2s ease-in-out infinite; }
//         @media (min-width: 768px) and (max-height: 820px) {
//           .main-card { padding: 16px 24px !important; }
//           .main-header { margin-bottom: 12px !important; }
//           .main-divider { margin-bottom: 14px !important; }
//           .form-area { padding: 12px !important; }
//           .form-heading { margin-bottom: 10px !important; }
//           .form-heading-icon { display: none; }
//           .main-footer { margin-top: 12px !important; padding-top: 8px !important; }
//         }
//         @media (min-width: 768px) {
//           .accepted-layout { max-width: 760px; }
//         }
//       `}</style>

//       <main
//         className="relative flex min-h-screen items-center justify-center overflow-hidden px-3 py-3 sm:p-5"
//         style={{
//           backgroundImage: `
//             linear-gradient(rgba(35, 20, 30, .68), rgba(35, 20, 30, .76)),
//             url("https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=85&w=2000&auto=format&fit=crop")
//           `,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundAttachment: "fixed",
//         }}
//       >
//         {magic && (
//           <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#270f25]">
//             <div className="absolute inset-0 bg-gradient-to-br from-rose-900 via-purple-950 to-[#180d25]" />
//             {Array.from({ length: 35 }).map((_, index) => (
//               <span
//                 key={index}
//                 className="heart-particle text-rose-300"
//                 style={{
//                   left: `${Math.random() * 100}%`,
//                   fontSize: `${16 + Math.random() * 30}px`,
//                   animationDelay: `${Math.random() * 1.5}s`,
//                 }}
//               >
//                 {["♥", "♡", "✦", "🌸"][index % 4]}
//               </span>
//             ))}
//             {Array.from({ length: 25 }).map((_, index) => (
//               <span
//                 key={index}
//                 className="sparkle text-2xl text-yellow-100"
//                 style={{
//                   left: `${Math.random() * 100}%`,
//                   top: `${Math.random() * 100}%`,
//                   animationDelay: `${Math.random() * 1.5}s`,
//                 }}
//               >
//                 ✨
//               </span>
//             ))}
//             <div className="magic-card relative z-10 mx-5 max-w-2xl rounded-[35px] border border-rose-200/40 bg-white/10 p-8 text-center backdrop-blur-xl sm:p-14">
//               <div className="mb-6 text-6xl sm:text-7xl">💗</div>
//               <p className="mb-5 text-xs tracking-[5px] text-rose-200">A LITTLE MAGIC HAPPENED</p>
//               <h1 className="font-serif text-4xl leading-tight text-white sm:text-6xl">
//                 You just made<br />my day beautiful.
//               </h1>
//               <p className="mt-6 text-lg leading-8 text-rose-100/90">
//                 Maybe the best chapter begins<br className="hidden sm:block" /> with a simple hello.
//               </p>
//               <div className="mt-7 text-3xl">🌹 ✨ 🌷</div>
//               <p className="mt-6 text-xs tracking-widest text-rose-200">TURNING A PAGE TO SOMETHING NEW...</p>
//             </div>
//           </div>
//         )}

//         <section className="main-card relative z-10 w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/30 bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:p-7 md:p-8">
//           <div className="main-header mb-4 text-center">
//             <p className="mb-2 text-[9px] font-semibold tracking-[3px] text-rose-500 sm:text-[10px] sm:tracking-[4px]">
//               A LITTLE MOMENT BEFORE THE NEW YEAR
//             </p>
//             <Countdown />
//           </div>

//           <div className="main-divider mb-5 h-px bg-rose-100" />

//           {!accepted ? (
//             <div className="grid items-center gap-6 md:grid-cols-2 md:gap-9">
//               <div className="text-center md:text-left">
//                 <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-rose-50 px-4 py-2">
//                   <span>📚</span>
//                   <span className="text-[10px] font-semibold tracking-[3px] text-rose-600">A LITTLE NOTE FOR YOU</span>
//                 </div>
//                 <h1 className="font-serif text-4xl leading-tight text-[#873d56] sm:text-5xl lg:text-6xl">
//                   Hey,<br />Library Mate! 🌷
//                 </h1>
//                 <div className="my-5 mx-auto h-1 w-16 rounded-full bg-rose-300 md:mx-0" />
//                 <p className="text-base leading-7 text-gray-600 sm:text-lg">
//                   Among all the books, pages and quiet moments, there's someone I'd genuinely like to know better.
//                 </p>
//                 <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
//                   Maybe we could start with a simple hello, share a little conversation, and see where this beautiful story goes.
//                 </p>
//                 <div className="mt-5 text-xs tracking-widest text-rose-400">✦ A SMALL QUESTION, A BIG HOPE ✦</div>
//               </div>

//               <div className="rounded-[26px] border border-rose-100 bg-gradient-to-br from-[#fff0f4] to-[#fce3eb] p-5 text-center sm:p-7">
//                 <div className="mb-3 text-5xl">💌</div>
//                 <p className="text-xs font-semibold tracking-[4px] text-rose-500">ONE LITTLE QUESTION</p>
//                 <h2 className="mt-3 font-serif text-2xl leading-snug text-[#873d56] sm:text-3xl">
//                   Would you give me a chance to know you?
//                 </h2>
//                 <p className="mt-3 mb-5 text-sm text-gray-500">
//                   No expectations. No pressure. Just a genuine wish to connect.
//                 </p>
//                 <div className="flex min-h-14 flex-wrap items-center justify-center gap-3">
//                   <button
//                     onClick={handleYes}
//                     disabled={magic}
//                     className="rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-3 font-semibold text-white shadow-lg transition duration-300 hover:scale-105 hover:from-rose-600 hover:to-pink-700 disabled:opacity-60"
//                   >
//                     Yes, let's connect ❤️
//                   </button>
//                   <button
//                     onClick={moveNoButton}
//                     style={
//                       noPosition
//                         ? {
//                             position: "fixed",
//                             left: noPosition.left,
//                             top: noPosition.top,
//                             zIndex: 100,
//                             transition: "left .3s ease, top .3s ease",
//                           }
//                         : {}
//                     }
//                     className="whitespace-nowrap rounded-full border border-rose-200 bg-white px-6 py-3 font-medium text-rose-500 shadow-sm transition hover:bg-rose-50"
//                   >
//                     No 🙈
//                   </button>
//                 </div>
//                 <p className="mt-5 text-[11px] text-gray-400">A little courage can start a beautiful story.</p>
//                 <button onClick={() => setDeclined(true)} className="mt-3 text-xs text-gray-400 underline transition hover:text-rose-500">
//                   I'd rather not continue
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <div className="accepted-layout mx-auto w-full">
//               <div className="form-heading mb-3 text-center">
//                 <div className="form-heading-icon mb-1 text-4xl">🌹</div>
//                 <p className="text-[9px] font-semibold tracking-[3px] text-rose-500 sm:text-[10px] sm:tracking-[4px]">
//                   A BEAUTIFUL NEW CHAPTER
//                 </p>
//                 <h1 className="mt-1 font-serif text-2xl text-[#873d56] sm:text-3xl">You've made me smile! ❤️</h1>
//                 <p className="mt-1 text-xs text-gray-500 sm:text-sm">Let's start with a simple conversation.</p>
//               </div>

//               <div className="form-area rounded-3xl border border-rose-100 bg-[#fff8fa] p-3 sm:p-4">
//                 <div className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2 sm:gap-y-3">
//                   <div>
//                     <label className="mb-1 block text-[11px] font-semibold text-[#873d56]">📅 Preferred meeting date</label>
//                     <input
//                       type="date"
//                       name="date"
//                       min={new Date().toLocaleDateString("en-CA")}
//                       value={form.date}
//                       onChange={handleChange}
//                       className="w-full rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1 block text-[11px] font-semibold text-[#873d56]">🕒 Preferred meeting time</label>
//                     <input
//                       type="time"
//                       name="time"
//                       value={form.time}
//                       onChange={handleChange}
//                       className="w-full rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1 block text-[11px] font-semibold text-[#873d56]">💬 How can we connect?</label>
//                     <select
//                       name="contactType"
//                       value={form.contactType}
//                       onChange={handleChange}
//                       className="w-full rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
//                     >
//                       <option>Instagram ID</option>
//                       <option>Phone Number</option>
//                       <option>Email Address</option>
//                       <option>Something else</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="mb-1 block text-[11px] font-semibold text-[#873d56]">📱 Your contact information</label>
//                     <input
//                       type="text"
//                       name="contact"
//                       value={form.contact}
//                       onChange={handleChange}
//                       placeholder="Only if you're comfortable"
//                       className="w-full rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="mb-1 block text-[11px] font-semibold text-[#873d56]">A little message (optional)</label>
//                     <textarea
//                       name="message"
//                       value={form.message}
//                       onChange={handleChange}
//                       rows={1}
//                       placeholder="Let's start with a hello..."
//                       className="w-full resize-none rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
//                     />
//                     {form.message.trim() && (
//                       <p className="mt-1 text-right text-[10px] text-rose-400">{form.message.length} characters</p>
//                     )}
//                   </div>
//                 </div>

//                 <p className="mt-2 text-center text-[10px] text-gray-400">
//                   Share only what you're comfortable sharing.
//                 </p>

//                 <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
//                   <button
//                     onClick={sendWhatsApp}
//                     className="rounded-xl bg-[#20b66a] py-2.5 text-sm font-semibold text-white transition hover:bg-[#159b57] hover:shadow-md"
//                   >
//                     Continue with WhatsApp 💚
//                   </button>
//                   <button
//                     onClick={sendEmail}
//                     className="rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 py-2.5 text-sm font-semibold text-white transition hover:from-rose-600 hover:to-pink-700 hover:shadow-md"
//                   >
//                     Continue with Email ✉️
//                   </button>
//                 </div>

//                 <button onClick={() => setDeclined(true)} className="mx-auto mt-2 block text-xs text-gray-400 underline transition hover:text-rose-500">
//                   I'd rather not continue
//                 </button>
//               </div>
//             </div>
//           )}

//           <div className="main-footer mt-5 border-t border-rose-100 pt-3 text-center">
//             <p className="text-[9px] tracking-[2px] text-rose-400 sm:text-[10px] sm:tracking-[3px]">
//               MADE WITH A LITTLE COURAGE & LOTS OF HOPE ♡
//             </p>
//           </div>
//         </section>

//         {/* Christmas gift: tap the gift to reveal the greeting. */}
//         <button
//           onClick={() => setGiftOpen(true)}
//           aria-label="Open your Christmas gift"
//           className="gift-bounce fixed bottom-4 right-4 z-[120] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/70 bg-gradient-to-br from-red-500 to-rose-700 text-3xl shadow-xl transition hover:scale-110 focus:outline-none focus:ring-4 focus:ring-rose-200 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
//         >
//           🎁
//         </button>

//         {giftOpen && (
//           <div
//             className="fixed inset-0 z-[220] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
//             onClick={() => setGiftOpen(false)}
//           >
//             <div
//               role="dialog"
//               aria-modal="true"
//               aria-labelledby="christmas-title"
//               className="relative w-full max-w-md overflow-hidden rounded-[30px] border border-white/60 bg-gradient-to-br from-[#fff8f0] via-white to-[#ffe8ee] p-7 text-center shadow-2xl sm:p-9"
//               onClick={(event) => event.stopPropagation()}
//             >
//               <button
//                 onClick={() => setGiftOpen(false)}
//                 aria-label="Close Christmas greeting"
//                 className="absolute right-4 top-3 rounded-full px-2 py-1 text-xl text-rose-400 transition hover:bg-rose-50 hover:text-rose-700"
//               >
//                 ×
//               </button>
//               <div className="mb-3 text-6xl">🎄</div>
//               <p className="text-[10px] font-bold tracking-[4px] text-rose-500">A LITTLE CHRISTMAS SURPRISE</p>
//               <h2 id="christmas-title" className="mt-3 font-serif text-3xl text-[#873d56] sm:text-4xl">
//                 Merry Christmas!
//               </h2>
//               <p className="mt-4 leading-7 text-gray-600">
//                 May your day be filled with warmth, peaceful moments, little surprises, and reasons to smile.
//               </p>
//               <div className="my-5 text-3xl">🎁 ✨ ❤️ ❄️</div>
//               <p className="font-serif text-lg text-rose-600">Wishing you a magical Christmas, Library Mate! ❤️</p>
//               <button
//                 onClick={() => setGiftOpen(false)}
//                 className="mt-6 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
//               >
//                 That made me smile ✨
//               </button>
//             </div>
//           </div>
//         )}
//       </main>
//     </>
//   );
// }

import React from 'react';
import HeroSection from './components/HeroSection';
import Exprience from './components/Exprience.jsx';
import AchievementsSection from './components/AchievementsSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import Footer from './components/Footer.jsx';
import FeedbackSection from './components/FeedbackSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';


const App = () => {
  return (
    <>
      {/* This container is fixed at 12 inches width */}
     
          <HeroSection />
          <Exprience />
      <SkillsSection/>
          <ProjectsSection />
          <AchievementsSection />
          <FeedbackSection />
          <Footer />
    </>
  );
};

export default App;



