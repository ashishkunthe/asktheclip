"use client";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-5 bg-[#F5EFE6] border-b border-[#E8DCC5] sticky top-0 z-50 backdrop-blur-md">
      {/* LOGO + NAME */}
      <div
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Image
          src="/logo.svg"
          alt="AskTheClip Logo"
          width={28}
          height={28}
          className="rounded"
        />
        <h1 className="text-2xl font-extrabold text-[#3C2A21] tracking-tight">
          AskTheClip
        </h1>
      </div>

      {/* BUTTON */}
      <button
        onClick={() =>
          document
            .getElementById("waitlist")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="px-6 py-2 bg-[#6C4E31] text-white font-medium text-sm rounded-full hover:bg-[#563C25] transition-all duration-200 active:scale-95 shadow-md"
      >
        Join Waitlist
      </button>
    </nav>
  );
}
