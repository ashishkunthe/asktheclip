"use client";

import { useState } from "react";
import axios from "axios";

export default function Hero() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(`${backendUrl}/waitlist`, {
        name,
        email,
      });

      setMessage(data.message);
      if (!data.message.toLowerCase().includes("already")) {
        setName("");
        setEmail("");
      }
    } catch {
      setMessage("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <section className="w-full bg-[#F5EFE6] py-20 md:py-28 px-6 flex justify-center">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* LEFT SIDE */}
        <div className="text-center md:text-left flex flex-col items-center md:items-start">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-[#3C2A21]">
            Ask the moment. <br />
            Not the whole video.
          </h1>

          <p className="text-[#6C4E31] mt-4 text-base sm:text-lg max-w-md">
            Upload videos. Ask anything. Get answers with exact timestamps using
            AI.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 w-full max-w-sm flex flex-col gap-4"
          >
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-3 rounded-lg border border-[#C8B6A6] bg-white/70 focus:outline-none focus:border-[#6C4E31] w-full"
            />

            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 rounded-lg border border-[#C8B6A6] bg-white/70 focus:outline-none focus:border-[#6C4E31] w-full"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-[#6C4E31] text-white py-3 rounded-full font-semibold hover:bg-[#563C25] transition active:scale-95 shadow-md w-full"
            >
              {loading ? "Joining..." : "Join the Waitlist"}
            </button>
          </form>

          {message && (
            <p className="mt-3 text-sm text-[#3C2A21] font-medium text-center md:text-left">
              {message}
            </p>
          )}
        </div>

        {/* RIGHT SIDE MOCKUP */}
        <div className="flex justify-center md:justify-end">
          <div className="w-[280px] h-[280px] sm:w-[330px] sm:h-[330px] md:w-[380px] md:h-[380px] rounded-3xl shadow-xl border border-[#C8B6A6] overflow-hidden">
            <img
              src="/screen.png"
              alt="App UI preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
