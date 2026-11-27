"use client";

import { useEffect, useRef, useState } from "react";
import { iconNames, type IconName } from "./icons";
import { IconPreview } from "./icon-preview";
import { IconStudio, type StudioSettings } from "./icon-studio";

const defaultSettings: StudioSettings = {
  speed: 1,
  trigger: "hover",
  glow: false,
  glowTrigger: "always",
  glowIntensity: 60,
  glowColor: "",
  color: "",
  strokeWidth: 1.15,
};
const zapSettings: StudioSettings = { ...defaultSettings, glow: true };

export function IconGallery() {
  const [selected, setSelected] = useState<IconName | null>(null);
  const [settingsByIcon, setSettingsByIcon] = useState<Partial<Record<IconName, StudioSettings>>>({});
  const activeTile = useRef<HTMLButtonElement | null>(null);
  const backButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selected) {
      backButton.current?.focus();
    } else {
      activeTile.current?.focus();
    }
  }, [selected]);

  const defaults = selected === "Zap" ? zapSettings : defaultSettings;

  return (
    <>
      <div hidden={selected !== null}>
        <section className="icon-grid" aria-label="Animated icon gallery">
          {iconNames.map((name) => (
            <IconPreview
              key={name}
              name={name}
              onClick={(event) => {
                activeTile.current = event.currentTarget;
                setSelected(name);
              }}
            />
          ))}
        </section>
      </div>

      {selected && (
        <section className="icon-studio" aria-labelledby="studio-title">
          <button
            ref={backButton}
            type="button"
            className="studio-back"
            onClick={() => setSelected(null)}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="m9 4-4 4 4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All icons
          </button>
          <IconStudio
            key={selected}
            name={selected}
            settings={settingsByIcon[selected] ?? defaults}
            onChange={(settings) => setSettingsByIcon((current) => ({ ...current, [selected]: settings }))}
            onReset={() => setSettingsByIcon((current) => ({ ...current, [selected]: defaults }))}
          />
        </section>
      )}
    </>
  );
}
