"use client";

import { useState } from "react";

export default function Hydropal() {
  const dailyGoal = 2000; // default 2000 mL goal
  const [intake, setIntake] = useState(0);
  const [log, setLog] = useState([]);

  const quickAdd = (amount) => {
    const newIntake = intake + amount;
    setIntake(newIntake);
    setLog([...log, { amount, time: new Date().toLocaleTimeString() }]);
  };

  const progress = Math.min((intake / dailyGoal) * 100, 100);

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md shadow-xl rounded-2xl p-6 bg-white">
        <h1 className="text-3xl font-bold text-center mb-4">🥤 Hydropal</h1>
        <div className="flex flex-col items-center gap-4">
          <div className="text-6xl">
            {progress >= 100 ? "🎉" : "💧"}
          </div>

          <p className="text-lg font-semibold">
            {intake} mL / {dailyGoal} mL
          </p>

          <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-4 bg-blue-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="flex gap-2 mt-4">
            {[100, 250, 500].map((amt) => (
              <button
                key={amt}
                onClick={() => quickAdd(amt)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow"
              >
                +{amt} mL
              </button>
            ))}
          </div>

          <div className="mt-6 w-full">
            <h2 className="text-lg font-bold mb-2">Log</h2>
            <ul className="space-y-1 max-h-40 overflow-y-auto text-sm">
              {log.length === 0 && <li>No entries yet.</li>}
              {log.map((entry, index) => (
                <li key={index} className="flex justify-between">
                  <span>+{entry.amount} mL</span>
                  <span className="text-gray-500">{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
