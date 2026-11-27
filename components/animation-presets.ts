import type { IconName } from "./icons";

type AnimationPreset = {
  id: string;
  label: string;
  motion: string;
  duration: number;
  primary?: string;
  secondary?: string;
  accent?: string;
};

type PresetPair = readonly [AnimationPreset, AnimationPreset];

export const animationPresets: Record<IconName, { Minimal: PresetPair; Elaborate: PresetPair }> = {
  Bell: {
    Minimal: [
      { id: "jiggle", label: "Jiggle", motion: "bell-jiggle", primary: "clink", duration: .44 },
      { id: "tap", label: "Tap", motion: "bell-tap", duration: .38 },
    ],
    Elaborate: [
      { id: "double-ring", label: "Double Ring", motion: "bell-double-ring", primary: "bell-double-clink", duration: 1.05 },
      { id: "ring-and-ripple", label: "Ring & Ripple", motion: "bell-ripple-ring", primary: "clink", secondary: "bell-wave-inner", accent: "bell-wave-outer", duration: .88 },
    ],
  },
  Zap: {
    Minimal: [
      { id: "charge", label: "Charge", motion: "charge", duration: .5 },
      { id: "tilt", label: "Tilt", motion: "zap-tilt", duration: .42 },
    ],
    Elaborate: [
      { id: "surge", label: "Surge", motion: "zap-surge", duration: .78 },
      { id: "trace", label: "Trace", motion: "trace-settle", primary: "trace-stroke", duration: .83 },
    ],
  },
  Check: {
    Minimal: [
      { id: "draw", label: "Draw", motion: "rest", primary: "draw", duration: .48 },
      { id: "nod", label: "Nod", motion: "check-nod", duration: .4 },
    ],
    Elaborate: [
      { id: "stamp", label: "Stamp", motion: "check-stamp", secondary: "expand-halo", duration: .78 },
      { id: "draw-pop", label: "Draw & Pop", motion: "draw-pop", primary: "trace-stroke", duration: .84 },
    ],
  },
  Heart: {
    Minimal: [
      { id: "pulse", label: "Pulse", motion: "heart-pulse", duration: .46 },
      { id: "sway", label: "Sway", motion: "heart-sway", duration: .51 },
    ],
    Elaborate: [
      { id: "heartbeat", label: "Heartbeat", motion: "heartbeat", duration: .86 },
      { id: "bloom", label: "Bloom", motion: "heart-bloom", primary: "expand-halo", secondary: "expand-halo-late", duration: .94 },
    ],
  },
  Download: {
    Minimal: [
      { id: "drop", label: "Drop", motion: "rest", primary: "drop", duration: .5 },
      { id: "tray-tap", label: "Tray Tap", motion: "rest", secondary: "tray-tap", duration: .41 },
    ],
    Elaborate: [
      { id: "land", label: "Land", motion: "rest", primary: "download-land", secondary: "tray-rebound", duration: .82 },
      { id: "draw-down", label: "Draw Down", motion: "rest", primary: "trace-stroke", secondary: "tray-rise", duration: .85 },
    ],
  },
  Sparkles: {
    Minimal: [
      { id: "twinkle", label: "Twinkle", motion: "rest", primary: "twinkle", secondary: "twinkle", duration: .49 },
      { id: "shimmer", label: "Shimmer", motion: "shimmer", duration: .49 },
    ],
    Elaborate: [
      { id: "starburst", label: "Starburst", motion: "sparkle-burst", primary: "sparkle-out-right", secondary: "sparkle-out-left", duration: .8 },
      { id: "cascade", label: "Cascade", motion: "sparkle-cascade", primary: "sparkle-early", secondary: "sparkle-late", duration: .95 },
    ],
  },
  Sun: {
    Minimal: [
      { id: "turn", label: "Turn", motion: "sun-turn", duration: .48 },
      { id: "brighten", label: "Brighten", motion: "rest", primary: "sun-brighten", duration: .53 },
    ],
    Elaborate: [
      { id: "sunrise", label: "Sunrise", motion: "sun-lift", primary: "sun-ray-rise", duration: .83 },
      { id: "radiate", label: "Radiate", motion: "rest", primary: "sun-ray-turn", secondary: "expand-halo", duration: .91 },
    ],
  },
  Moon: {
    Minimal: [
      { id: "drift", label: "Drift", motion: "moon-drift", duration: .54 },
      { id: "tilt", label: "Tilt", motion: "moon-tilt", duration: .46 },
    ],
    Elaborate: [
      { id: "orbit", label: "Orbit", motion: "moon-orbit", duration: .91 },
      { id: "moonrise", label: "Moonrise", motion: "moon-lift", primary: "moon-star", secondary: "moon-star-late", duration: .95 },
    ],
  },
  "Arrow Right": {
    Minimal: [
      { id: "nudge", label: "Nudge", motion: "nudge", duration: .45 },
      { id: "tip", label: "Tip", motion: "rest", primary: "arrow-tip", duration: .4 },
    ],
    Elaborate: [
      { id: "dash", label: "Dash", motion: "arrow-dash", duration: .74 },
      { id: "draw-go", label: "Draw & Go", motion: "arrow-release", primary: "trace-stroke-late", secondary: "trace-stroke", duration: .84 },
    ],
  },
  Refresh: {
    Minimal: [
      { id: "spin", label: "Spin", motion: "refresh", duration: .65 },
      { id: "pulse", label: "Pulse", motion: "refresh-pulse", duration: .47 },
    ],
    Elaborate: [
      { id: "double-spin", label: "Double Spin", motion: "refresh-double", duration: 1.03 },
      { id: "rewind", label: "Rewind", motion: "refresh-rewind", primary: "trace-stroke", secondary: "trace-stroke-late", duration: .95 },
    ],
  },
  Search: {
    Minimal: [
      { id: "scan", label: "Scan", motion: "search-scan", duration: .5 },
      { id: "zoom", label: "Zoom", motion: "charge", duration: .46 },
    ],
    Elaborate: [
      { id: "sweep", label: "Sweep", motion: "search-sweep", duration: .86 },
      { id: "find", label: "Find", motion: "search-find", accent: "expand-halo", duration: .8 },
    ],
  },
  Plus: {
    Minimal: [
      { id: "pop", label: "Pop", motion: "confirm", duration: .42 },
      { id: "turn", label: "Turn", motion: "plus-turn", duration: .45 },
    ],
    Elaborate: [
      { id: "spring", label: "Spring", motion: "plus-spring", duration: .78 },
      { id: "assemble", label: "Assemble", motion: "trace-settle", primary: "trace-stroke", secondary: "trace-stroke-late", duration: .85 },
    ],
  },
  X: {
    Minimal: [
      { id: "shrink", label: "Shrink", motion: "x-shrink", duration: .42 },
      { id: "twist", label: "Twist", motion: "check-nod", duration: .43 },
    ],
    Elaborate: [
      { id: "close-in", label: "Close In", motion: "rest", primary: "x-close-right", secondary: "x-close-left", duration: .71 },
      { id: "snap", label: "Snap", motion: "x-snap", duration: .73 },
    ],
  },
  "Chevron Down": {
    Minimal: [
      { id: "nod", label: "Nod", motion: "chevron-nod", duration: .44 },
      { id: "tilt", label: "Tilt", motion: "moon-tilt", duration: .44 },
    ],
    Elaborate: [
      { id: "drop", label: "Drop", motion: "chevron-drop", duration: .74 },
      { id: "flip", label: "Flip", motion: "chevron-flip", duration: .84 },
    ],
  },
  Menu: {
    Minimal: [
      { id: "stagger", label: "Stagger", motion: "rest", primary: "menu-nudge", secondary: "menu-nudge-middle", accent: "menu-nudge-last", duration: .63 },
      { id: "squeeze", label: "Squeeze", motion: "menu-squeeze", duration: .42 },
    ],
    Elaborate: [
      { id: "wave", label: "Wave", motion: "menu-wave", primary: "menu-wave-top", secondary: "menu-wave-middle", accent: "menu-wave-bottom", duration: .85 },
      { id: "stack", label: "Stack", motion: "rest", primary: "menu-stack-top", secondary: "heart-pulse", accent: "menu-stack-bottom", duration: .73 },
    ],
  },
  Ellipsis: {
    Minimal: [
      { id: "blink", label: "Blink", motion: "rest", primary: "twinkle", secondary: "twinkle", accent: "twinkle", duration: .48 },
      { id: "ripple", label: "Ripple", motion: "rest", primary: "dot-pulse-first", secondary: "dot-pulse-middle", accent: "dot-pulse-last", duration: .65 },
    ],
    Elaborate: [
      { id: "bounce", label: "Bounce", motion: "rest", primary: "dot-hop-first", secondary: "dot-hop-middle", accent: "dot-hop-last", duration: .84 },
      { id: "spread", label: "Spread", motion: "heart-pulse", primary: "dot-spread-left", secondary: "dot-pulse-middle", accent: "dot-spread-right", duration: .73 },
    ],
  },
  Settings: {
    Minimal: [
      { id: "nudge", label: "Nudge", motion: "sun-turn", duration: .49 },
      { id: "tick", label: "Tick", motion: "refresh-pulse", duration: .47 },
    ],
    Elaborate: [
      { id: "crank", label: "Crank", motion: "gear-crank", duration: .8 },
      { id: "recalibrate", label: "Recalibrate", motion: "gear-recalibrate", primary: "heart-pulse", duration: .91 },
    ],
  },
  Copy: {
    Minimal: [
      { id: "lift", label: "Lift", motion: "rest", primary: "copy-lift", duration: .45 },
      { id: "nudge", label: "Nudge", motion: "rest", secondary: "copy-nudge", duration: .44 },
    ],
    Elaborate: [
      { id: "separate", label: "Separate", motion: "rest", primary: "copy-front-out", secondary: "copy-back-out", duration: .8 },
      { id: "stamp", label: "Stamp", motion: "rest", primary: "copy-stamp", secondary: "copy-nudge", duration: .77 },
    ],
  },
  Pencil: {
    Minimal: [
      { id: "tilt", label: "Tilt", motion: "zap-tilt", duration: .45 },
      { id: "nudge", label: "Nudge", motion: "pencil-nudge", duration: .44 },
    ],
    Elaborate: [
      { id: "write", label: "Write", motion: "pencil-write", accent: "pencil-mark", duration: .91 },
      { id: "draw-in", label: "Draw In", motion: "trace-settle", primary: "trace-stroke", secondary: "trace-stroke-late", duration: .84 },
    ],
  },
  Trash: {
    Minimal: [
      { id: "lid-lift", label: "Lid Lift", motion: "rest", primary: "trash-lid-lift", duration: .46 },
      { id: "tap", label: "Tap", motion: "rest", secondary: "tray-tap", duration: .42 },
    ],
    Elaborate: [
      { id: "open-shut", label: "Open & Shut", motion: "rest", primary: "trash-lid-open", secondary: "tray-rebound", duration: .77 },
      { id: "toss", label: "Toss", motion: "rest", primary: "trash-lid-hold", secondary: "trash-body-catch", accent: "trash-scrap", duration: .98 },
    ],
  },
};
