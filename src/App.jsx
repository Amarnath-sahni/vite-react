
import { useState } from "react";

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [magic, setMagic] = useState(false);
  const [noPosition, setNoPosition] = useState(null);

  const [form, setForm] = useState({
    date: "",
    time: "",
    contactType: "Instagram ID",
    contact: "",
    message: "",
  });

  // Your contact details
  const MY_WHATSAPP = "919142511468";
  const MY_EMAIL = "amarnathgithub@gmail.com";

  // Magical YES animation
  const handleYes = () => {
    if (magic) return;

    setMagic(true);

    window.setTimeout(() => {
      setAccepted(true);
      setMagic(false);
    }, 3000);
  };

  // Playful NO button
  const moveNoButton = () => {
    const buttonWidth = 140;
    const buttonHeight = 55;

    const maxX = Math.max(10, window.innerWidth - buttonWidth - 15);
    const maxY = Math.max(10, window.innerHeight - buttonHeight - 15);

    setNoPosition({
      left: `${10 + Math.random() * (maxX - 10)}px`,
      top: `${10 + Math.random() * (maxY - 10)}px`,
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
    setMagic(false);
    setNoPosition(null);
  };

  // Respectful decline page
  if (declined) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#fff4f5] p-5">
        <div className="bg-white max-w-md w-full rounded-[32px] p-10 text-center shadow-2xl">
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
            transform: translateY(-110vh) rotate(360deg) scale(1.3);
            opacity: 0;
          }
        }

        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(.3) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.4) rotate(90deg); }
        }

        @keyframes reveal {
          0% { opacity: 0; transform: scale(.7) translateY(30px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px #fb7185; }
          50% { box-shadow: 0 0 70px #f9a8d4, 0 0 120px #fda4af; }
        }

        @keyframes fadeOut {
          0% { opacity: 0; }
          30% { opacity: 1; }
          100% { opacity: 0; }
        }

        .heart-particle {
          position: absolute;
          bottom: -50px;
          animation: floatHeart 3s ease-in forwards;
          pointer-events: none;
        }

        .sparkle {
          position: absolute;
          animation: sparkle 1.3s ease-in-out infinite;
          pointer-events: none;
        }

        .magic-card {
          animation: reveal 1.2s ease-out forwards, glow 2s ease-in-out infinite;
        }

        .magic-background {
          animation: fadeOut 3s ease-in-out forwards;
        }
      `}</style>

      <main
        className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-8"
        style={{
          backgroundImage: `
            linear-gradient(rgba(35, 20, 30, .66), rgba(35, 20, 30, .72)),
            url("https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=85&w=2000&auto=format&fit=crop")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Background atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-950/20 via-transparent to-pink-950/30 pointer-events-none" />

        {/* Magical YES animation */}
        {magic && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#270f25] overflow-hidden">
            <div className="absolute inset-0 magic-background bg-gradient-to-br from-rose-900 via-purple-950 to-[#180d25]" />

            {Array.from({ length: 35 }).map((_, i) => (
              <span
                key={i}
                className="heart-particle text-rose-300"
                style={{
                  left: `${Math.random() * 100}%`,
                  fontSize: `${16 + Math.random() * 30}px`,
                  animationDelay: `${Math.random() * 1.2}s`,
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
              <div className="text-6xl sm:text-7xl mb-7">💗</div>

              <p className="text-rose-200 text-xs tracking-[5px] mb-5">
                A LITTLE MAGIC HAPPENED
              </p>

              <h1 className="font-serif text-4xl sm:text-6xl text-white leading-tight">
                You just made
                <br />
                my day beautiful.
              </h1>

              <p className="text-rose-100/90 mt-7 text-lg leading-8">
                Maybe the best chapter begins
                <br className="hidden sm:block" />
                with a simple hello.
              </p>

              <div className="text-3xl mt-8">🌹 ✨ 🌷</div>

              <p className="text-rose-200 text-xs tracking-widest mt-7">
                TURNING A PAGE TO SOMETHING NEW...
              </p>
            </div>
          </div>
        )}

        {/* Main content */}
        <section className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/30 bg-white/90 shadow-2xl backdrop-blur-xl">

          <div className="h-1.5 bg-gradient-to-r from-rose-300 via-pink-600 to-rose-300" />

          <div className="p-6 sm:p-10 md:p-12">

            {!accepted ? (
              <div className="grid md:grid-cols-2 items-center gap-10">

                {/* Left side */}
                <div className="text-center md:text-left">

                  <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-100 px-4 py-2 mb-7">
                    <span>📚</span>
                    <span className="text-[10px] tracking-[3px] text-rose-600 font-semibold">
                      A LITTLE NOTE FOR YOU
                    </span>
                  </div>

                  <h1 className="text-4xl sm:text-6xl font-serif text-[#873d56] leading-tight">
                    Hey,
                    <br />
                    Library Mate!
                    <span className="text-rose-400"> 🌷</span>
                  </h1>

                  <div className="w-16 h-1 bg-rose-300 rounded-full my-7 mx-auto md:mx-0" />

                  <p className="text-gray-600 text-base sm:text-lg leading-8">
                    Among all the books, pages and quiet moments,
                    there's someone I'd genuinely like to know better.
                  </p>

                  <p className="text-gray-500 text-sm sm:text-base leading-7 mt-5">
                    Maybe we could start with a simple hello,
                    share a little conversation, and see where
                    this beautiful story goes.
                  </p>

                  <div className="mt-8 text-rose-400 text-sm tracking-widest">
                    ✦ A SMALL QUESTION, A BIG HOPE ✦
                  </div>
                </div>

                {/* Right side */}
                <div className="relative text-center bg-gradient-to-br from-[#fff0f4] to-[#fce3eb] rounded-[28px] p-7 sm:p-10 border border-rose-100 shadow-inner">

                  <div className="text-6xl mb-6 animate-pulse">
                    💌
                  </div>

                  <p className="text-rose-500 text-xs tracking-[4px] font-semibold">
                    ONE LITTLE QUESTION
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-serif text-[#873d56] mt-5 leading-snug">
                    Would you give me a chance to know you?
                  </h2>

                  <p className="text-gray-500 text-sm mt-5 mb-9 leading-6">
                    No expectations. No pressure.
                    Just a genuine wish to connect.
                  </p>

                  <div className="flex items-center justify-center gap-3 flex-wrap min-h-14">

                    <button
                      onClick={handleYes}
                      disabled={magic}
                      className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 disabled:opacity-70 text-white px-8 py-4 rounded-full shadow-lg shadow-rose-200 transition-all duration-300 hover:scale-105 font-semibold"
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
                              transition: "all .3s ease",
                            }
                          : {}
                      }
                      className="bg-white text-rose-500 border border-rose-200 hover:bg-rose-50 px-8 py-4 rounded-full shadow-sm transition-all font-medium whitespace-nowrap"
                    >
                      No 🙈
                    </button>

                  </div>

                  <p className="text-[11px] text-gray-400 mt-8">
                    A little courage can start a beautiful story.
                  </p>

                  <button
                    onClick={() => setDeclined(true)}
                    className="mt-5 text-xs text-gray-400 underline hover:text-rose-500"
                  >
                    I'd rather not continue
                  </button>
                </div>
              </div>
            ) : (

              /* Connection form */
              <div className="max-w-3xl mx-auto">

                <div className="text-center mb-8">
                  <div className="text-6xl mb-4">🌹</div>

                  <p className="text-rose-500 text-xs tracking-[4px] font-semibold">
                    A BEAUTIFUL NEW CHAPTER
                  </p>

                  <h1 className="text-3xl sm:text-5xl font-serif text-[#873d56] mt-4">
                    You've made me smile! ❤️
                  </h1>

                  <p className="text-gray-500 text-sm mt-4 leading-7">
                    Let's start with a simple conversation.
                    We can meet whenever you feel comfortable.
                  </p>
                </div>

                <div className="bg-[#fff8fa] border border-rose-100 rounded-3xl p-5 sm:p-8">

                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-sm font-semibold text-[#873d56] mb-2">
                        📅 Preferred meeting date
                      </label>
                      <input
                        type="date"
                        name="date"
                        min={new Date().toLocaleDateString("en-CA")}
                        value={form.date}
                        onChange={handleChange}
                        className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-rose-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#873d56] mb-2">
                        🕒 Preferred meeting time
                      </label>
                      <input
                        type="time"
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-rose-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#873d56] mb-2">
                        💬 How can we connect?
                      </label>
                      <select
                        name="contactType"
                        value={form.contactType}
                        onChange={handleChange}
                        className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-rose-200"
                      >
                        <option>Instagram ID</option>
                        <option>Phone Number</option>
                        <option>Email Address</option>
                        <option>Something else</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#873d56] mb-2">
                        📱 Your contact information
                      </label>
                      <input
                        type="text"
                        name="contact"
                        value={form.contact}
                        onChange={handleChange}
                        placeholder="Only if you're comfortable"
                        className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-rose-200"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-[#873d56] mb-2">
                        A little message (optional)
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Let's start with a hello..."
                        className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm outline-none resize-none focus:ring-2 focus:ring-rose-200"
                      />
                    </div>

                  </div>

                  <p className="text-xs text-gray-400 mt-5 text-center leading-6">
                    Your contact details are optional.
                    Share only what you're comfortable sharing.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 mt-6">

                    <button
                      onClick={sendWhatsApp}
                      className="bg-[#20b66a] hover:bg-[#159b57] text-white rounded-xl py-4 font-semibold text-sm shadow-lg transition-all hover:-translate-y-1"
                    >
                      Continue with WhatsApp 💚
                    </button>

                    <button
                      onClick={sendEmail}
                      className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-xl py-4 font-semibold text-sm shadow-lg transition-all hover:-translate-y-1"
                    >
                      Continue with Email ✉️
                    </button>

                  </div>

                  <button
                    onClick={() => setDeclined(true)}
                    className="block mx-auto mt-6 text-xs text-gray-400 underline hover:text-rose-500"
                  >
                    I'd rather not continue
                  </button>

                </div>
              </div>
            )}
          </div>

          <div className="border-t border-rose-100 py-5 px-5 text-center">
            <p className="text-[10px] text-rose-400 tracking-[3px]">
              MADE WITH A LITTLE COURAGE & LOTS OF HOPE ♡
            </p>
          </div>

        </section>
      </main>
    </>
  );
}
