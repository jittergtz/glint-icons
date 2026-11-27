import type { MouseEventHandler } from "react";
import { GlintIcon, type IconName } from "./icons";

export function IconPreview({ name, onClick }: {
  name: IconName;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      className="icon-preview"
      data-icon={name.toLowerCase()}
      aria-label={`Customize ${name}`}
      onClick={onClick}
    >
      <span className="motion-icon">
        <GlintIcon name={name} size="100%" strokeWidth="1.15" />
      </span>
    </button>
  );
}
