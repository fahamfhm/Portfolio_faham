import { useEffect, useState } from "react";
import "./LoadingScreen.css";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    let finished = false;
    let readyTimer = 0;
    let exitTimer = 0;
    let fallbackTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.removeEventListener("load", finish);

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const minimumDuration = reducedMotion ? 400 : 1100;
      const wait = Math.max(0, minimumDuration - (performance.now() - startedAt));

      readyTimer = window.setTimeout(() => {
        setLeaving(true);
        exitTimer = window.setTimeout(onComplete, 380);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    fallbackTimer = window.setTimeout(finish, 2600);

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(readyTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`loading-screen${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Faham Fahim's portfolio"
    >
      <div className="loading-card">
        <div className="loading-topline">
          <span className="loading-indicator" aria-hidden="true" />
          <span>SECURE PORTFOLIO // INITIALIZING</span>
          <span className="loading-version">FF · 01</span>
        </div>

        <div className="loading-emblem" aria-hidden="true">
          <span className="loading-sweep" />
          <span className="loading-orbit loading-orbit--inner" />
          <span className="loading-core">FF</span>
          <span className="loading-crosshair loading-crosshair--horizontal" />
          <span className="loading-crosshair loading-crosshair--vertical" />
        </div>

        <p className="loading-kicker">NETWORK DEFENSE · SECURE BY DESIGN</p>
        <h1 className="loading-name">
          FAHAM <span>FAHIM</span>
        </h1>
        <p className="loading-caption">Preparing your portfolio experience</p>

        <div className="loading-progress" aria-hidden="true">
          <i />
        </div>

        <div className="loading-log" aria-hidden="true">
          <span>
            <b>[ OK ]</b> Loading profile
          </span>
          <span>
            <b>[ OK ]</b> Preparing projects
          </span>
          <span>
            <b>[ OK ]</b> Starting network radar
          </span>
        </div>
      </div>
    </div>
  );
}
