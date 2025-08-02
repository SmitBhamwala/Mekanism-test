"use client";
import { useState } from "react";
import "./Progressbar.css";

export default function Progressbar() {
  const [inputValue, setInputValue] = useState(5);
  const [progress, setProgress] = useState(0);
  const [inProgress, setInProgress] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setInProgress(true);

    setProgress(0);

    const duration = inputValue * 1000;
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = (elapsed / duration) * 100;
      setProgress(newProgress);
      if (newProgress >= 100) {
        clearInterval(interval);
        setInProgress(false);
      }
    });
  }

  return (
    <div className="center-page">
      <div className="progressbar-container">
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            disabled={inProgress}
            onChange={(e) => setInputValue(Number(e.target.value))}
            value={inputValue}
            className="input-field"
            min={1}
            step={1}
          />
          <button type="submit" disabled={inProgress} className="start-button">
            Start
          </button>
        </form>

        <div className="progressbar">
          <span
            className="progressbar-fill"
            style={{ width: `${progress}%` }}
          ></span>
          <span className="progressbar-text">{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
