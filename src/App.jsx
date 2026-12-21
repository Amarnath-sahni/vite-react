
import { useState } from "react";

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [noPosition, setNoPosition] = useState(null);

  const [form, setForm] = useState({
    date: "",
    time: "",
    contactType: "Instagram ID",
    contact: "",
    message: "",
  });

  // YOUR CONTACT DETAILS
  const MY_WHATSAPP = "919142511468";
  const MY_EMAIL = "amarnathgithub@gmail.com";

  // Move NO button to a random position
  const moveNoButton = () => {
    const buttonWidth = 155;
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

  // DECLINED PAGE
  if (declined) {
    return (
      <main className="min-h-[100svh] flex items-center justify-center bg-[#fff4f5] p-5">
        <div className="bg-white max-w-md w-full rounded-[32px] p-10 text-center shadow-xl border border-rose-100">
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
    <main className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#fff0f2] via-[#fff8f5] to-[#fce1e8] px-4 py-5 md:py-6">

      {/* BACKGROUND DECORATIONS */}
      <div className="absolute top-10 left-10 text-rose-200 text-5xl opacity-60 pointer-events-none">
        ♡
      </div>
      <div className="absolute bottom-10 right-12 text-rose-200 text-6xl opacity-60 pointer-events-none">
        ♡
      </div>
      <div className="absolute top-1/4 right-10 text-rose-300 text-2xl pointer-events-none">
        ✦
      </div>
      <div className="absolute bottom-1/4 left-12 text-rose-300 text-2xl pointer-events-none">
        ✧
      </div>

      {/* MAIN CARD */}
      <section className="relative z-10 w-full max-w-4xl bg-white/80 backdrop-blur-xl border border-white rounded-[32px] shadow-[0_25px_80px_rgba(190,90,120,0.15)] overflow-hidden">

        {/* TOP DECORATIVE LINE */}
        <div className="h-1.5 bg-gradient-to-r from-rose-200 via-rose-500 to-rose-200" />

        <div className="p-6 sm:p-8 md:p-10">

          {!accepted ? (
            /* FIRST PAGE */
            <div className="grid md:grid-cols-2 items-center gap-6 md:gap-10">

              {/* LEFT SIDE */}
              <div className="text-center md:text-left">

                <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-100 px-4 py-2 mb-6">
                  <span className="text-rose-500">✦</span>
                  <span className="text-[10px] tracking-[3px] text-rose-600 font-semibold">
                    A LITTLE NOTE FOR YOU
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#873d56] leading-tight">
                  Hey,
                  <br />
                  Library Mate! ❤️
                  <span className="text-rose-400"> 🌷</span>
                </h1>

                <div className="w-16 h-1 bg-rose-300 rounded-full my-6 mx-auto md:mx-0" />

                <p className="text-gray-600 text-base md:text-lg leading-7">
                  I don't know your name yet, and maybe
                  we haven't even talked before.
                </p>

                <p className="text-gray-500 text-sm md:text-base leading-7 mt-4">
                  But I'd genuinely like to know you.
                  Maybe we could start with a simple hello
                  and see where a conversation takes us.
                </p>

              </div>

              {/* RIGHT SIDE */}
              <div className="text-center bg-gradient-to-br from-[#fff0f3] to-[#fce3e9] rounded-[28px] p-6 md:p-8 border border-rose-100">

                <div className="text-6xl mb-5 animate-pulse">
                  💌
                </div>

                <p className="text-rose-500 text-xs tracking-[3px] font-semibold">
                  ONE LITTLE QUESTION
                </p>

                <h2 className="text-2xl md:text-3xl font-serif text-[#873d56] mt-4 leading-snug">
                  Would you give me a chance to know you?
                </h2>

                <p className="text-gray-500 text-sm mt-4 mb-8">
                  No expectations. Just a genuine wish to connect.
                </p>

                {/* BUTTONS */}
                <div className="flex items-center justify-center gap-3 flex-wrap min-h-14">

                  <button
                    onClick={() => setAccepted(true)}
                    className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-7 py-3.5 rounded-full shadow-lg shadow-rose-200 transition-all duration-300 hover:scale-105 font-medium"
                  >
                    Yes, let's connect ❤️
                  </button>

                  {/* NO BUTTON */}
                  <button
                    onClick={moveNoButton}
                    style={
                      noPosition
                        ? {
                            position: "fixed",
                            left: noPosition.left,
                            top: noPosition.top,
                            zIndex: 100,
                            transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
                          }
                        : {}
                    }
                    className="bg-white text-rose-500 border border-rose-200 hover:bg-rose-50 px-7 py-3.5 rounded-full shadow-sm transition-all duration-300 font-medium whitespace-nowrap"
                  >
                    No 🙈
                  </button>

                </div>

                <p className="text-[11px] text-gray-400 mt-7">
                  A little courage can start a beautiful story.
                </p>

              </div>
            </div>

          ) : (
            /* CONNECTION PAGE */
            <div className="max-w-3xl mx-auto">

              <div className="text-center mb-7">
                <div className="text-5xl mb-3">🌹</div>

                <p className="text-[10px] tracking-[4px] text-rose-500 font-semibold">
                  THAT'S A LOVELY START
                </p>

                <h1 className="text-3xl md:text-4xl font-serif text-[#873d56] mt-3">
                  You've made me smile! ❤️
                </h1>

                <p className="text-gray-500 text-sm mt-3">
                  Let's start with a simple conversation.
                  Meet whenever you feel comfortable.
                </p>
              </div>

              <div className="bg-[#fff8fa] border border-rose-100 rounded-3xl p-5 md:p-7">

                <div className="grid md:grid-cols-2 gap-5">

                  {/* DATE */}
                  <div>
                    <label className="block text-sm font-semibold text-[#873d56] mb-2">
                      <span className="mr-2">📅</span>
                      Preferred meeting date
                    </label>

                    <input
                      type="date"
                      name="date"
                      min={new Date().toLocaleDateString("en-CA")}
                      value={form.date}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-rose-200"
                    />
                  </div>

                  {/* TIME */}
                  <div>
                    <label className="block text-sm font-semibold text-[#873d56] mb-2">
                      <span className="mr-2">🕒</span>
                      Preferred meeting time
                    </label>

                    <input
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-rose-200"
                    />
                  </div>

                  {/* CONTACT TYPE */}
                  <div>
                    <label className="block text-sm font-semibold text-[#873d56] mb-2">
                      <span className="mr-2">💬</span>
                      How can we connect?
                    </label>

                    <select
                      name="contactType"
                      value={form.contactType}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-rose-200"
                    >
                      <option>Instagram ID</option>
                      <option>Phone Number</option>
                      <option>Email Address</option>
                      <option>Something else</option>
                    </select>
                  </div>

                  {/* CONTACT */}
                  <div>
                    <label className="block text-sm font-semibold text-[#873d56] mb-2">
                      <span className="mr-2">📱</span>
                      Your contact information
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

                  {/* MESSAGE */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-[#873d56] mb-2">
                      A little message (optional)
                    </label>

                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Let's start with a hello..."
                      className="w-full bg-white border border-rose-200 rounded-xl px-4 py-3 text-sm outline-none resize-none focus:ring-2 focus:ring-rose-200"
                    />
                  </div>

                </div>

                <p className="text-xs text-gray-400 mt-4 text-center leading-5">
                  Your contact details are optional. Share only
                  what you're comfortable sharing.
                </p>

                {/* SEND BUTTONS */}
                <div className="grid sm:grid-cols-2 gap-3 mt-5">

                  <button
                    onClick={sendWhatsApp}
                    className="bg-[#20b66a] hover:bg-[#159b57] text-white rounded-xl py-3.5 font-medium text-sm shadow-lg shadow-green-100 transition-all hover:-translate-y-0.5"
                  >
                    WhatsApp 💚
                  </button>

                  <button
                    onClick={sendEmail}
                    className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-xl py-3.5 font-medium text-sm shadow-lg shadow-rose-100 transition-all hover:-translate-y-0.5"
                  >
                    Send Email ✉️
                  </button>

                </div>

                <button
                  onClick={() => setDeclined(true)}
                  className="block mx-auto mt-5 text-xs text-gray-400 underline hover:text-rose-500"
                >
                  I'd rather not continue
                </button>

              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="border-t border-rose-100 py-4 px-5 text-center">
          <p className="text-[11px] text-rose-400 tracking-wide">
            MADE WITH A LITTLE COURAGE & LOTS OF HOPE ♡
          </p>
        </div>

      </section>
    </main>
  );
}
