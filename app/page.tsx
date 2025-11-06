"use client";

import { useState } from "react";

export default function BMIPage() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // cm to meters
    if (!w || !h) return;
    const result = w / (h * h);
    setBmi(result);
    if (result < 18.5) setCategory("Underweight");
    else if (result < 25) setCategory("Normal");
    else if (result < 30) setCategory("Overweight");
    else setCategory("Obesity");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-blue-950 text-white p-6">
      <div className="w-full max-w-md bg-white/10 p-6 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-4 text-center">BMI Calculator</h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-2">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full p-2 rounded bg-white/20 text-white focus:outline-none"
              placeholder="70"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full p-2 rounded bg-white/20 text-white focus:outline-none"
              placeholder="170"
            />
          </div>

          <button
            onClick={calculateBMI}
            className="w-full bg-cyan-500 text-black font-semibold py-2 rounded-lg hover:bg-cyan-400 transition"
          >
            Calculate BMI
          </button>
        </div>

        {bmi && (
          <div className="mt-6 text-center">
            <p className="text-4xl font-extrabold text-cyan-400">
              {bmi.toFixed(1)}
            </p>
            <p className="text-lg mt-2">{category}</p>
          </div>
        )}
      </div>
    </div>
  );
}
