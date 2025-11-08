const steps = [
  { num: "1", text: "Upload your video" },
  { num: "2", text: "AI analyzes it" },
  { num: "3", text: "Ask questions + get timestamps" },
];

export default function Steps() {
  return (
    <section className="py-16 bg-[#F5EFE6] px-6">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#3C2A21]">
        How it works
      </h2>

      <div className="mt-12 flex flex-wrap justify-center gap-10 sm:gap-14">
        {steps.map((s) => (
          <div
            key={s.num}
            className="flex flex-col items-center text-center w-[120px] sm:w-[150px]"
          >
            {/* Circle Number */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-[#6C4E31] text-white rounded-full text-xl font-bold shadow-md">
              {s.num}
            </div>

            {/* Step Text */}
            <p className="mt-4 text-[#3C2A21] font-medium text-sm sm:text-base">
              {s.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
