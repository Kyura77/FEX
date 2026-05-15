import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const volumes = ["100k", "1M", "10M", "50M"];
const basePrices = [29, 99, 399, 999];

export function PricingSimulator() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const [index, setIndex] = useState(2);
  const discount = billing === "yearly" ? 0.8 : 1;
  const price = Math.round(basePrices[index] * discount);
  const counter = Math.round([12, 48, 265, 1100][index] * (billing === "yearly" ? 1.04 : 1));

  const dots = useMemo(() => Array.from({ length: 18 + index * 10 }), [index]);

  return (
    <section className="grid gap-8 rounded-3xl border p-8 md:grid-cols-2">
      <div>
        <div className="mb-4 flex gap-2">
          <button onClick={() => setBilling("monthly")} className="rounded-full border px-4 py-2">Monthly</button>
          <button onClick={() => setBilling("yearly")} className="rounded-full border px-4 py-2">Yearly -20%</button>
        </div>

        <label className="text-sm font-medium">Monthly Events: {volumes[index]}</label>
        <input aria-label="Monthly events" type="range" min={0} max={3} value={index} onChange={(e) => setIndex(Number(e.target.value))} className="mt-3 w-full" />

        <div className="mt-8">
          <p className="text-sm opacity-70">Estimated price</p>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-bold">${price}</span>
            <span className="pb-2">/mo</span>
          </div>
          <button className="mt-6 rounded-full bg-black px-6 py-3 text-white">Start now</button>
        </div>
      </div>

      <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-slate-950 p-6 text-white">
        <p className="relative z-10 text-sm opacity-70">Live activity</p>
        <p className="relative z-10 text-3xl font-semibold">{counter} people/min</p>
        <div className="absolute inset-0 opacity-80">
          {dots.map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-2 w-2 rounded-full bg-white"
              style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%` }}
              animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2 + (i % 5), repeat: Infinity }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
