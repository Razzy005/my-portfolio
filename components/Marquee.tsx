"use client";

// Pure CSS marquee — runs entirely on the compositor thread, zero JS per frame.

const items = [
  "Creative Direction",
  "Web Development",
  "UI/UX Design",
  "Brand Identity",
  "Motion Design",
  "Digital Strategy",
  "3D Experiences",
  "Product Design",
];

const SEP = "✦";
const ROW = [...items, ...items, ...items]; // 3× so seamless loop at -33.333%

function Row({ forward }: { forward: boolean }) {
  return (
    <div className="flex overflow-hidden whitespace-nowrap select-none">
      <div
        className="flex shrink-0 gap-8 items-center"
        style={{
          animation: `${forward ? "marquee-fwd" : "marquee-rev"} ${forward ? 38 : 32}s linear infinite`,
          willChange: "transform",
        }}
      >
        {ROW.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="text-sm md:text-base font-medium tracking-[0.15em] uppercase text-gray-400">
              {item}
            </span>
            <span className="text-purple-500 text-xs">{SEP}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="py-6 border-y border-white/5 overflow-hidden bg-[#070712]">
      <div className="space-y-4">
        <Row forward />
        <Row forward={false} />
      </div>
    </section>
  );
}
