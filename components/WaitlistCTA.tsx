"use client";
import { useState } from "react";
import axios from "axios";

export default function WaitlistCTA() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${backendUrl}/waitlist`, {
        name,
        email,
      });
      setMessage(res.data.message);
    } catch {
      setMessage("Something went wrong, try again!");
    }

    setLoading(false);
  };

  return (
    <section
      id="waitlist"
      className="py-20 bg-[#F5EFE6] flex justify-center px-6"
    >
      <div className="max-w-lg w-full p-8">
        <h2 className="text-3xl font-bold text-center text-[#3C2A21]">
          Join Early Access
        </h2>

        <p className="text-center text-sm text-[#3C2A21] mt-2 opacity-80">
          Be the first to try AskTheClip.
        </p>

        {message && (
          <p className="text-center text-[#3C2A21] mt-4 font-medium">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 border border-[#C8B6A6] rounded-lg bg-[#FAF6F0] focus:outline-none focus:border-[#6C4E31] text-[#3C2A21]"
            required
          />

          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border border-[#C8B6A6] rounded-lg bg-[#FAF6F0] focus:outline-none focus:border-[#6C4E31] text-[#3C2A21]"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full font-semibold bg-[#6C4E31] text-white shadow-md hover:bg-[#563C25] transition active:scale-95 disabled:bg-gray-400"
          >
            {loading ? "Joining..." : "Join Waitlist"}
          </button>
        </form>
      </div>
    </section>
  );
}
