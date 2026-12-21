
import { useState } from "react";

// Portfolio components temporarily disabled
// import HeroSection from "./components/HeroSection";
// import Exprience from "./components/Exprience.jsx";
// import AchievementsSection from "./components/AchievementsSection.jsx";
// import ProjectsSection from "./components/ProjectsSection.jsx";
// import Footer from "./components/Footer.jsx";
// import FeedbackSection from "./components/FeedbackSection.jsx";
// import SkillsSection from "./components/SkillsSection.jsx";

const App = () => {
  const [accepted, setAccepted] = useState(false);
  const [declined, setDeclined] = useState(false);

  const [noPosition, setNoPosition] = useState({
    top: "65%",
    left: "65%",
  });

  const [form, setForm] = useState({
    date: "",
    time: "",
    contactType: "Instagram ID",
    contact: "",
    message: "",
  });

  // Your contact details
  const MY_WHATSAPP = "91XXXXXXXXXX";
  const MY_EMAIL = "your-email@example.com";

  // Move NO button randomly around the screen
  const moveNoButton = () => {
    const buttonWidth = 130;
    const buttonHeight = 55;

    const maxX = Math.max(10, window.innerWidth - buttonWidth);
    const maxY = Math.max(10, window.innerHeight - buttonHeight);

    setNoPosition({
      left: `${Math.random() * maxX}px`,
      top: `${Math.random() * maxY}px`,
    });
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Prepare message
  const getMessage = () => `
Hello! ❤️

I'd love to connect with you.

Preferred meeting date: ${form.date || "Not decided"}
Preferred time: ${form.time || "Flexible"}

Contact type: ${form.contactType}
Contact: ${form.contact || "Not provided"}

Message: ${form.message || "Looking forward to knowing you!"}
`;

  // WhatsApp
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

  // Email
  const sendEmail = () => {
    if (!form.contact.trim()) {
      alert("Please enter your contact information.");
      return;
    }

    const subject = encodeURIComponent("A little hello ❤️");
    const body = encodeURIComponent(getMessage());

    window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  };

  // Declined screen
  if (declined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50 p-5">
        <div className="bg-white max-w-md w-full p-10 rounded-3xl shadow-xl text-center">
          <div className="text-6xl mb-5">🌷</div>

          <h1 className="text-3xl font-serif text-pink-700 mb-4">
            Thank you for being honest.
          </h1>

          <p className="text-gray-500 leading-7">
            No worries at all. Your choice deserves respect.
            Wishing you happiness and beautiful days ahead.
          </p>

          <p className="mt-6 text-pink-600">
            Take care! ❤️
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 p-5 overflow-hidden">

      {/* Main proposal card */}
      <div className="bg-white/90 backdrop-blur-md w-full max-w-lg p-7 md:p-10 rounded-[30px] shadow-2xl border border-pink-100 text-center">

        <div className="text-6xl mb-5">💌</div>

        {!accepted ? (
          <>
            <p className="text-xs tracking-[4px] text-pink-500 font-semibold mb-4">
              A LITTLE NOTE FOR YOU
            </p>

            <h1 className="text-4xl md:text-5xl font-serif text-pink-700 mb-6">
              Hey, Stranger! 🌷
            </h1>

            <p className="text-gray-600 leading-8 text-lg">
              I don't know your name yet, and maybe
              we haven't even talked before.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              But I'd genuinely like to know you.
              Maybe we could start with a simple hello
              and see where a conversation takes us.
            </p>

            <h2 className="text-xl font-serif text-pink-700 mt-7 mb-8">
              Would you give me a chance to know you? ❤️
            </h2>

            {/* YES BUTTON */}
            <button
              onClick={() => setAccepted(true)}
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full shadow-lg transition hover:scale-105"
            >
              Yes, let's connect ❤️
            </button>

            <p className="text-xs text-gray-400 mt-5">
              Made with a little courage and hope.
            </p>

            {/* MOVING NO BUTTON */}
            <button
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              onClick={moveNoButton}
              style={{
                position: "fixed",
                top: noPosition.top,
                left: noPosition.left,
                zIndex: 50,
                transition: "top 0.2s ease, left 0.2s ease",
              }}
              className="bg-white text-pink-600 border border-pink-200 px-6 py-3 rounded-full shadow-lg whitespace-nowrap"
            >
              No 🙈
            </button>

            {/* RESPECTFUL DECLINE OPTION */}
            <button
              onClick={() => setDeclined(true)}
              className="mt-8 block mx-auto text-xs text-gray-400 underline hover:text-pink-600"
            >
              Not interested? That's completely okay.
            </button>
          </>
        ) : (
          <>
            <p className="text-xs tracking-[4px] text-pink-500 font-semibold mb-4">
              THAT'S A LOVELY START
            </p>

            <h1 className="text-3xl md:text-4xl font-serif text-pink-700 mb-5">
              You've made me smile! ❤️
            </h1>

            <p className="text-gray-500 leading-7 mb-7">
              I'm glad you're open to connecting.
              Let's plan a little meeting whenever
              you're comfortable.
            </p>

            {/* CONNECTION FORM */}
            <div className="space-y-5 text-left">

              {/* DATE AND TIME */}
              <div>
                <label className="block text-sm font-semibold text-pink-700 mb-2">
                  When would you like to meet?
                </label>

                <input
                  type="date"
                  name="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={form.date}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-pink-200 bg-pink-50 outline-none focus:ring-2 focus:ring-pink-300"
                />

                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className="w-full mt-3 p-3 rounded-xl border border-pink-200 bg-pink-50 outline-none focus:ring-2 focus:ring-pink-300"
                />
              </div>

              {/* CONTACT DETAILS */}
              <div>
                <label className="block text-sm font-semibold text-pink-700 mb-2">
                  How can we stay connected?
                </label>

                <select
                  name="contactType"
                  value={form.contactType}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-pink-200 bg-pink-50 outline-none"
                >
                  <option>Instagram ID</option>
                  <option>Phone Number</option>
                  <option>Email Address</option>
                  <option>Something else</option>
                </select>

                <input
                  type="text"
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="Your contact information (optional)"
                  className="w-full mt-3 p-3 rounded-xl border border-pink-200 bg-pink-50 outline-none focus:ring-2 focus:ring-pink-300"
                />
              </div>

              {/* PERSONAL MESSAGE */}
              <div>
                <label className="block text-sm font-semibold text-pink-700 mb-2">
                  Anything you'd like to say?
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Let's start with a hello..."
                  rows="3"
                  className="w-full p-3 rounded-xl border border-pink-200 bg-pink-50 outline-none resize-none focus:ring-2 focus:ring-pink-300"
                />
              </div>

              <p className="text-xs text-gray-400 leading-5">
                Sharing your contact information is entirely
                optional. Please share only what you're
                comfortable sharing.
              </p>

              {/* WHATSAPP */}
              <button
                onClick={sendWhatsApp}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-full shadow-md transition"
              >
                Send through WhatsApp 💚
              </button>

              {/* EMAIL */}
              <button
                onClick={sendEmail}
                className="w-full bg-pink-100 hover:bg-pink-200 text-pink-700 py-3 rounded-full transition"
              >
                Send through Email ✉️
              </button>

              {/* DECLINE */}
              <button
                onClick={() => setDeclined(true)}
                className="w-full text-gray-400 text-xs underline py-2"
              >
                I'd rather not continue
              </button>

            </div>
          </>
        )}

        <div className="mt-9 text-xs text-pink-300">
          A little courage can start a beautiful conversation ❤️
        </div>

      </div>
    </div>
  );
};

export default App;
