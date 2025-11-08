export default function Features() {
  return (
    <section className="py-24 bg-[#F5EFE6]">
      <div className="text-center mb-16 px-4">
        <h2 className="text-[#6C4E31] text-sm uppercase tracking-[3px] font-medium mb-3">
          Why you'll love it
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-[#3C2A21]">
          Designed to save your time
        </h3>
      </div>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {/* Feature 1 */}
        <div className="bg-white/60 backdrop-blur border border-[#E8DCC5] p-7 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <h3 className="text-2xl font-semibold mb-3 text-[#3C2A21]">
            Natural Q&A
          </h3>
          <p className="text-[#6C4E31] text-base leading-relaxed">
            Ask questions in plain language and the AI will answer directly from
            your video.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="bg-white/60 backdrop-blur border border-[#E8DCC5] p-7 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <h3 className="text-2xl font-semibold mb-3 text-[#3C2A21]">
            Timestamped Answers
          </h3>
          <p className="text-[#6C4E31] text-base leading-relaxed">
            Skip summaries. Jump exactly to the moment that answers your
            question.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="bg-white/60 backdrop-blur border border-[#E8DCC5] p-7 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
          <h3 className="text-2xl font-semibold mb-3 text-[#3C2A21]">
            No Manual Scrubbing
          </h3>
          <p className="text-[#6C4E31] text-base leading-relaxed">
            Stop dragging the timeline. Let AI take you to the right moment
            instantly.
          </p>
        </div>
      </div>
    </section>
  );
}
