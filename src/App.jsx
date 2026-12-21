
import { useEffect, useState } from "react";

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [magic, setMagic] = useState(false);
  const [noPosition, setNoPosition] = useState(null);
  const [expired, setExpired] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [form, setForm] = useState({
    date: "",
    time: "",
    contactType: "Instagram ID",
    contact: "",
    message: "",
  });

  const MY_WHATSAPP = "919142511468";
  const MY_EMAIL = "amarnathgithub@gmail.com";

  // New Year deadline: midnight on January 1, 2027,
  // according to the visitor's local device time.
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const newYear = new Date(2027, 0, 1, 0, 0, 0);
      const difference = newYear.getTime() - now.getTime();

      if (difference <= 0) {
        setExpired(true);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  // Yes button magic: 5 seconds
  const handleYes = () => {
    if (magic || expired) return;

    setMagic(true);

    setTimeout(() => {
      setAccepted(true);
      setMagic(false);
    }, 5000);
  };

  // No button: always remains visible and moves on every click.
  const moveNoButton = () => {
    const buttonWidth = 135;
    const buttonHeight = 52;
    const margin = 12;

    const maxX = Math.max(
      margin,
      window.innerWidth - buttonWidth - margin
    );

    const maxY = Math.max(
      margin,
      window.innerHeight - buttonHeight - margin
    );

    setNoPosition({
      left: `${margin + Math.random() * (maxX - margin)}px`,
      top: `${margin + Math.random() * (maxY - margin)}px`,
    });
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const getMessage = () => `
Hello! ❤️

I'd love to connect with you.

Meeting date: ${form.date || "Not decided"}
Meeting time: ${form.time || "Flexible"}

Contact type: ${form.contactType}
Contact: ${form.contact}

Message: ${form.message || "Looking forward to knowing you!"}
`;

  const sendWhatsApp = () => {
    if (!form.contact.trim()) {
      alert("Please enter your contact information.");
      return;
    }

    const url = `https://wa.me/${MY_WHATSAPP}?text=${encodeURIComponent(
      getMessage()
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const sendEmail = () => {
    if (!form.contact.trim()) {
      alert("Please enter your contact information.");
      return;
    }

    const subject = encodeURIComponent("A little hello ❤️");
    const body = encodeURIComponent(getMessage());

    window.location.href =
      `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  };

  const resetPage = () => {
    setAccepted(false);
    setDeclined(false);
    setNoPosition(null);
  };

  const Countdown = () => (
    <div className="flex justify-center gap-2 sm:gap-3">
      {[
        ["Days", timeLeft.days],
        ["Hours", timeLeft.hours],
        ["Minutes", timeLeft.minutes],
        ["Seconds", timeLeft.seconds],
      ].map(([label, value]) => (
        <div
          key={label}
          className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 min-w-[55px] text-center"
        >
          <div className="text-xl font-semibold text-white tabular-nums">
            {String(value).padStart(2, "0")}
          </div>
          <div className="text-[9px] uppercase tracking-wider text-rose-200">
            {label}
          </div>
        </div>
      ))}
    </div>
  );

  // Expired page
  if (expired) {
    return (
      <main className="min-h-screen flex items-center justify-center p-5 bg-gradient-to-br from-rose-950 via-purple-950 to-[#180d25]">
        <div className="max-w-lg w-full text-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-[32px] p-10">
          <div className="text-6xl mb-6">🎆</div>
          <h1 className="text-4xl font-serif text-white">
            A New Year, A New Chapter
          </h1>
          <p className="text-rose-100 leading-7 mt-5">
            This little note was meant for the moments before
            the New Year. Thank you for being part of its story.
          </p>
          <p className="text-rose-200 mt-7 font-serif text-xl">
            Wishing you a beautiful 2027. ❤️
          </p>
        </div>
      </main>
    );
  }

  // Respectful decline page
  if (declined) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#fff4f5] p-5">
        <div className="bg-white max-w-md w-full rounded-[32px] p-10 text-center shadow-xl">
          <div className="text-6xl mb-5">🌷</div>
          <h1 className="text-3xl font-serif text-rose-800 mb-4">
            Thank you for being honest.
          </h1>
          <p className="text-gray-500 leading-7">
            No worries at all. Your choice deserves respect.
            Wishing you happiness and beautiful days ahead.
          </p>
          <p className="mt-6 text-rose-500 font-serif">
            Take care! ❤️
          </p>
        </div>
      </main>
    );
  }

  return (
    <>
      <style>{`
        @keyframes floatHeart {
          0% {
            transform: translateY(100vh) rotate(0deg) scale(.5);
            opacity: 0;
          }
          15% { opacity: 1; }
          100% {
            transform: translateY(-110vh) rotate(360deg) scale(1.2);
            opacity: 0;
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(.3) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1.4) rotate(90deg);
          }
        }

        @keyframes reveal {
          from { opacity: 0; transform: scale(.7) translateY(30px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 25px #fb7185; }
          50% { box-shadow: 0 0 75px #f9a8d4, 0 0 120px #fda4af; }
        }

        .heart-particle {
          position: absolute;
          bottom: -50px;
          animation: floatHeart 4s ease-in forwards;
          pointer-events: none;
        }

        .sparkle {
          position: absolute;
          animation: sparkle 1.5s ease-in-out infinite;
          pointer-events: none;
        }

        .magic-card {
          animation: reveal 1.2s ease-out forwards, glow 2s ease-in-out infinite;
        }

        @media (min-width: 768px) and (max-height: 850px) {
          .main-card {
            padding: 22px 30px !important;
          }
          .form-area {
            padding: 18px !important;
          }
        }
      `}</style>

      <main
        className="relative min-h-screen flex items-center justify-center overflow-hidden px-3 py-4 sm:p-6"
        style={{
          backgroundImage: `
            linear-gradient(rgba(35, 20, 30, .68), rgba(35, 20, 30, .76)),
            url("https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=85&w=2000&auto=format&fit=crop")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Magic animation */}
        {magic && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#270f25] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-900 via-purple-950 to-[#180d25]" />

            {Array.from({ length: 35 }).map((_, i) => (
              <span
                key={i}
                className="heart-particle text-rose-300"
                style={{
                  left: `${Math.random() * 100}%`,
                  fontSize: `${16 + Math.random() * 30}px`,
                  animationDelay: `${Math.random() * 1.5}s`,
                }}
              >
                {["♥", "♡", "✦", "🌸"][i % 4]}
              </span>
            ))}

            {Array.from({ length: 25 }).map((_, i) => (
              <span
                key={i}
                className="sparkle text-yellow-100 text-2xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 1.5}s`,
                }}
              >
                ✨
              </span>
            ))}

            <div className="magic-card relative z-10 mx-5 max-w-2xl rounded-[35px] border border-rose-200/40 bg-white/10 p-8 sm:p-14 text-center backdrop-blur-xl">
              <div className="text-6xl sm:text-7xl mb-6">💗</div>
              <p className="text-rose-200 text-xs tracking-[5px] mb-5">
                A LITTLE MAGIC HAPPENED
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl text-white leading-tight">
                You just made
                <br />
                my day beautiful.
              </h1>
              <p className="text-rose-100/90 mt-6 text-lg leading-8">
                Maybe the best chapter begins
                <br className="hidden sm:block" />
                with a simple hello.
              </p>
              <div className="text-3xl mt-7">🌹 ✨ 🌷</div>
              <p className="text-rose-200 text-xs tracking-widest mt-6">
                TURNING A PAGE TO SOMETHING NEW...
              </p>
            </div>
          </div>
        )}

        <section className="main-card relative z-10 w-full max-w-5xl overflow-hidden rounded-[30px] border border-white/30 bg-white/95 shadow-2xl backdrop-blur-xl p-5 sm:p-8 md:p-10">

          {/* Countdown header */}
          <div className="text-center mb-6">
            <p className="text-[10px] tracking-[4px] text-rose-500 font-semibold mb-3">
              A LITTLE MOMENT BEFORE THE NEW YEAR
            </p>
            <Countdown />
          </div>

          <div className="h-px bg-rose-100 mb-7" />

          {!accepted ? (
            <div className="grid md:grid-cols-2 items-center gap-7 md:gap-10">

              {/* Introduction */}
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-100 px-4 py-2 mb-5">
                  <span>📚</span>
                  <span className="text-[10px] tracking-[3px] text-rose-600 font-semibold">
                    A LITTLE NOTE FOR YOU
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#873d56] leading-tight">
                  Hey,
                  <br />
                  Library Mate! 🌷
                </h1>

                <div className="w-16 h-1 bg-rose-300 rounded-full my-6 mx-auto md:mx-0" />

                <p className="text-gray-600 text-base sm:text-lg leading-7">
                  Among all the books, pages and quiet moments,
                  there's someone I'd genuinely like to know better.
                </p>

                <p className="text-gray-500 text-sm sm:text-base leading-7 mt-4">
                  Maybe we could start with a simple hello,
                  share a little conversation, and see where
                  this beautiful story goes.
                </p>

                <div className="mt-6 text-rose-400 text-xs tracking-widest">
                  ✦ A SMALL QUESTION, A BIG HOPE ✦
                </div>
              </div>

              {/* Question card */}
              <div className="text-center bg-gradient-to-br from-[#fff0f4] to-[#fce3eb] rounded-[26px] p-6 sm:p-8 border border-rose-100">
                <div className="text-5xl mb-4">💌</div>

                <p className="text-rose-500 text-xs tracking-[4px] font-semibold">
                  ONE LITTLE QUESTION
                </p>

                <h2 className="text-2xl sm:text-3xl font-serif text-[#873d56] mt-4 leading-snug">
                  Would you give me a chance to know you?
                </h2>

                <p className="text-gray-500 text-sm mt-4 mb-7">
                  No expectations. No pressure. Just a genuine wish to connect.
                </p>

                <div className="flex items-center justify-center gap-3 flex-wrap min-h-14">
                  <button
                    onClick={handleYes}
                    disabled={magic}
                    className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-7 py-3.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 font-semibold"
                  >
                    Yes, let's connect ❤️
                  </button>

                  <button
                    onClick={moveNoButton}
                    style={
                      noPosition
                        ? {
                            position: "fixed",
                            left: noPosition.left,
                            top: noPosition.top,
                            zIndex: 100,
                            transition: "left .3s ease, top .3s ease",
                          }
                        : {}
                    }
                    className="bg-white text-rose-500 border border-rose-200 hover:bg-rose-50 px-7 py-3.5 rounded-full shadow-sm transition-all font-medium whitespace-nowrap"
                  >
                    No 🙈
                  </button>
                </div>

                <p className="text-[11px] text-gray-400 mt-6">
                  A little courage can start a beautiful story.
                </p>

                <button
                  onClick={() => setDeclined(true)}
                  className="mt-4 text-xs text-gray-400 underline hover:text-rose-500"
                >
                  I'd rather not continue
                </button>
              </div>
            </div>
          ) : (
            /* Compact connection form */
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-5">
                <div className="text-5xl mb-2">🌹</div>
                <p className="text-rose-500 text-[10px] tracking-[4px] font-semibold">
                  A BEAUTIFUL NEW CHAPTER
                </p>
                <h1 className="text-3xl sm:text-4xl font-serif text-[#873d56] mt-2">
                  You've made me smile! ❤️
                </h1>
                <p className="text-gray-500 text-sm mt-2">
                  Let's start with a simple conversation.
                </p>
              </div>

              <div className="form-area bg-[#fff8fa] border border-rose-100 rounded-3xl p-4 sm:p-6">
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">

                  <div>
                    <label className="block text-xs font-semibold text-[#873d56] mb-1.5">
                      📅 Preferred meeting date
                    </label>
                    <input
                      type="date"
                      name="date"
                      min={new Date().toLocaleDateString("en-CA")}
                      value={form.date}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#873d56] mb-1.5">
                      🕒 Preferred meeting time
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#873d56] mb-1.5">
                      💬 How can we connect?
                    </label>
                    <select
                      name="contactType"
                      value={form.contactType}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-200"
                    >
                      <option>Instagram ID</option>
                      <option>Phone Number</option>
                      <option>Email Address</option>
                      <option>Something else</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#873d56] mb-1.5">
                      📱 Your contact information
                    </label>
                    <input
                      type="text"
                      name="contact"
                      value={form.contact}
                      onChange={handleChange}
                      placeholder="Only if you're comfortable"
                      className="w-full bg-white border border-rose-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-200"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#873d56] mb-1.5">
                      A little message (optional)
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Let's start with a hello..."
                      className="w-full bg-white border border-rose-200 rounded-xl px-3 py-2.5 text-sm outline-none resize-none focus:ring-2 focus:ring-rose-200"
                    />
                  </div>
                </div>

                <p className="text-[11px] text-gray-400 mt-3 text-center">
                  Share only what you're comfortable sharing.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mt-4">
                  <button
                    onClick={sendWhatsApp}
                    className="bg-[#20b66a] hover:bg-[#159b57] text-white rounded-xl py-3 font-semibold text-sm transition-all"
                  >
                    Continue with WhatsApp 💚
                  </button>

                  <button
                    onClick={sendEmail}
                    className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-xl py-3 font-semibold text-sm transition-all"
                  >
                    Continue with Email ✉️
                  </button>
                </div>

                <button
                  onClick={() => setDeclined(true)}
                  className="block mx-auto mt-4 text-xs text-gray-400 underline hover:text-rose-500"
                >
                  I'd rather not continue
                </button>
              </div>
            </div>
          )}

          <div className="border-t border-rose-100 mt-7 pt-4 text-center">
            <p className="text-[10px] text-rose-400 tracking-[3px]">
              MADE WITH A LITTLE COURAGE & LOTS OF HOPE ♡
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
