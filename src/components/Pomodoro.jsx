import React, { useState, useEffect } from "react";

const Pomodoro = () => {
  const [time, setTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setTime(25 * 60);
    setIsActive(false);
  };

  useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => setTime((t) => t - 1), 1000);
    }
    if (time === 0) {
      alert("Pomodoro session complete!");
      reset();
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  const formatTime = (t) =>
    `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;

  return (
    <div className="fixed bottom-24 left-8 z-50">
      <div className="bg-pink-100 text-black rounded-xl p-4 w-36 shadow-lg flex flex-col items-start">
        <h2 className="text-xl font-bold mb-2 font-poppins">Pomodoro</h2>
        <div className="text-2xl mb-4 font-mono">{formatTime(time)}</div>
        <div className="flex gap-2">
          <button className="px-2 py-1 bg-pink-500 text-white rounded" onClick={toggle}>
            {isActive ? "Pause" : "Start"}
          </button>
          <button className="px-2 py-1 bg-purple-500 text-white rounded" onClick={reset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pomodoro;
