"use client";

import { useState, type CSSProperties } from "react";
import { animationPresets } from "./animation-presets";
import { GlintIcon, type IconName } from "./icons";

const glowTriggers = [
  ["always", "Always"],
  ["hover", "Hover"],
  ["click", "Click"],
] as const;

export type StudioSettings = {
  speed: number;
  trigger: "hover" | "click";
  glow: boolean;
  glowTrigger: (typeof glowTriggers)[number][0];
  glowIntensity: number;
  glowColor: string;
  color: string;
  strokeWidth: number;
  animation?: string;
};

type IconStudioProps = {
  name: IconName;
  settings: StudioSettings;
  onChange: (settings: StudioSettings) => void;
  onReset: () => void;
};

export function IconStudio({ name, settings, onChange, onReset }: IconStudioProps) {
  const [play, setPlay] = useState({ count: 0, clickGlow: false });
  const { speed, trigger, glow, glowTrigger, glowIntensity, glowColor, color, strokeWidth } = settings;
  const groups = animationPresets[name];
  const preset = [...groups.Minimal, ...groups.Elaborate].find(({ id }) => id === settings.animation) ?? groups.Minimal[0];

  const activeGlowTrigger = glow && glowIntensity > 0 ? glowTrigger : undefined;

  function replay(clickGlow = false) {
    setPlay(({ count }) => ({ count: count + 1, clickGlow }));
  }

  const previewStyle = {
    "--playback-rate": speed,
    "--custom-color": color || undefined,
    "--glow-strength": glowIntensity / 100,
    "--custom-glow-color": glowColor || undefined,
    "--motion": preset.motion,
    "--motion-duration": `${preset.duration}s`,
    "--motion-primary": preset.primary ?? "none",
    "--motion-secondary": preset.secondary ?? "none",
    "--motion-accent": preset.accent ?? "none",
  } as CSSProperties;

  return (
    <div className="studio-layout">
      <div className="studio-stage">
        <h2 id="studio-title">{name}</h2>
        <button
          type="button"
          className="studio-preview"
          data-icon={name.toLowerCase()}
          data-trigger={trigger}
          data-glow-trigger={activeGlowTrigger}
          style={previewStyle}
          aria-label={`Replay ${name} animation`}
          onClick={() => replay(activeGlowTrigger === "click")}
        >
          <span
            key={play.count}
            className="motion-icon"
            data-replay={play.count > 0 ? "" : undefined}
            data-click-glow={play.clickGlow ? "" : undefined}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) {
                delete event.currentTarget.dataset.replay;
              } else if (event.animationName === "studio-click-glow") {
                delete event.currentTarget.dataset.clickGlow;
              }
            }}
          >
            <GlintIcon name={name} size="100%" strokeWidth={strokeWidth} />
          </span>
          <span className="studio-play-hint">
            {trigger === "hover" ? "Hover or tap to play" : "Click or tap to play"}
          </span>
        </button>
      </div>

      <div className="studio-controls" aria-label="Animation controls" role="group">
        <div className="studio-control studio-animation">
          <span id="studio-animation-label">Animation</span>
          <div className="studio-presets" role="group" aria-labelledby="studio-animation-label">
            {Object.entries(groups).map(([group, options]) => (
              <div className="studio-preset-group" key={group} role="group" aria-label={group}>
                {options.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={id === preset.id}
                    onClick={() => {
                      onChange({ ...settings, animation: id });
                      replay();
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="studio-control studio-slider">
          <div className="studio-control-heading">
            <label htmlFor="animation-speed">Speed</label>
            <output htmlFor="animation-speed">{speed.toFixed(2)}×</output>
          </div>
          <input
            id="animation-speed"
            type="range"
            min="0.25"
            max="2"
            step="0.25"
            value={speed}
            aria-valuetext={`${speed}× speed`}
            onChange={(event) => onChange({ ...settings, speed: event.currentTarget.valueAsNumber })}
          />
        </div>

        <fieldset className="studio-control studio-trigger">
          <legend className="sr-only">Trigger</legend>
          <span aria-hidden="true">Trigger</span>
          <div className="studio-segmented">
            <label>
              <input type="radio" name="studio-trigger" checked={trigger === "hover"} onChange={() => onChange({ ...settings, trigger: "hover" })} />
              <span>Hover</span>
            </label>
            <label>
              <input type="radio" name="studio-trigger" checked={trigger === "click"} onChange={() => onChange({ ...settings, trigger: "click" })} />
              <span>Click</span>
            </label>
          </div>
        </fieldset>

        <label className="studio-control">
          <span>Glow</span>
          <input className="studio-switch" type="checkbox" role="switch" checked={glow} onChange={(event) => onChange({ ...settings, glow: event.currentTarget.checked })} />
        </label>

        {glow && (
          <>
            <fieldset className="studio-control">
              <legend className="sr-only">Glow timing</legend>
              <span aria-hidden="true">Glow timing</span>
              <div className="studio-segmented">
                {glowTriggers.map(([value, label]) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name="studio-glow-trigger"
                      checked={glowTrigger === value}
                      onChange={() => onChange({ ...settings, glowTrigger: value })}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="studio-control studio-slider">
              <div className="studio-control-heading">
                <label htmlFor="studio-glow-intensity">Glow intensity</label>
                <output htmlFor="studio-glow-intensity">{glowIntensity}%</output>
              </div>
              <input
                id="studio-glow-intensity"
                type="range"
                min="0"
                max="100"
                value={glowIntensity}
                aria-valuetext={`${glowIntensity}%`}
                onChange={(event) => onChange({ ...settings, glowIntensity: event.currentTarget.valueAsNumber })}
              />
            </div>

            <div className="studio-control">
              <label htmlFor="studio-glow-color">Glow color</label>
              <div className="studio-color">
                {glowColor ? (
                  <button
                    type="button"
                    className="studio-color-reset"
                    aria-label="Reset glow color to theme"
                    onClick={() => onChange({ ...settings, glowColor: "" })}
                  >
                    Use theme
                  </button>
                ) : (
                  <span>Theme</span>
                )}
                <input
                  id="studio-glow-color"
                  type="color"
                  value={glowColor || "#68c3ff"}
                  data-default={glowColor === ""}
                  onChange={(event) => onChange({ ...settings, glowColor: event.currentTarget.value })}
                />
              </div>
            </div>
          </>
        )}

        <div className="studio-control studio-slider">
          <div className="studio-control-heading">
            <label htmlFor="studio-stroke-width">Stroke width</label>
            <output htmlFor="studio-stroke-width">{strokeWidth.toFixed(2)}</output>
          </div>
          <input
            id="studio-stroke-width"
            type="range"
            min="0.5"
            max="3"
            step="0.05"
            value={strokeWidth}
            onChange={(event) => onChange({ ...settings, strokeWidth: event.currentTarget.valueAsNumber })}
          />
        </div>

        <div className="studio-control">
          <label htmlFor="studio-color">Stroke color</label>
          <div className="studio-color">
            <span>{color ? color.toUpperCase() : "Theme"}</span>
            <input
              id="studio-color"
              type="color"
              value={color || "#808080"}
              data-default={color === ""}
              onChange={(event) => onChange({ ...settings, color: event.currentTarget.value })}
            />
          </div>
        </div>

        <button type="button" className="studio-reset" onClick={onReset}>Reset settings</button>
      </div>
    </div>
  );
}
