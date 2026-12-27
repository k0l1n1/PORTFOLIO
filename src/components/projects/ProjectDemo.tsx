import Image from "next/image";
import { assetPath } from "@/config/site";
import { useState } from "react";

export function ProjectDemo({ id }: { id: string }) {
  const clip = id === "case-clipmax";
  const [value, setValue] = useState(clip ? 16 : 30);
  if (!clip && id !== "case-gain") return null;
  // Clip-Max defaults, assuming a 10-message median and no active cooldown.
  const threshold = Math.max(5, Math.ceil(1.82 * 10));
  const kcal = Math.round((3.8 * 70 * value) / 60);
  return (
    <section className="sample">
      {clip && (
        <Image
          src={assetPath("/clip-max-studio.jpg")}
          alt="Clip-Max broadcast studio with stream URL input and chat multiplier controls"
          width={1360}
          height={860}
          style={{ marginBottom: 20 }}
        />
      )}
      <h3>{clip ? "Try the spike detector" : "Try the workout estimator"}</h3>
      <p>
        {clip
          ? "Sample stream with a three-minute median of 10 messages per 10 seconds. With no cooldown active, 1.82× the median triggers a clip at 19 messages."
          : "Sample walk for a 70 kg person at 3.8 METs. The tracker estimates energy from activity intensity, weight and time."}
      </p>
      <label>
        {clip ? "Messages in 10 seconds" : "Walking time in minutes"} · {value}
        <input
          type="range"
          min={clip ? 0 : 5}
          max={clip ? 40 : 120}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
        />
      </label>
      <output aria-live="polite">
        {clip
          ? value >= threshold
            ? "Clip triggered · 20s before + 10s after"
            : "Listening for a spike"
          : `Estimated burn · ${kcal} kcal`}
      </output>
    </section>
  );
}
