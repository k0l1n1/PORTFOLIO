import type { Ref } from "react";

interface MenuToggleProps {
  open: boolean;
  onToggle: () => void;
  buttonRef: Ref<HTMLButtonElement>;
}

export function MenuToggle({ open, onToggle, buttonRef }: MenuToggleProps) {
  return (
    <button
      ref={buttonRef}
      className="menu-toggle"
      id="menuToggle"
      type="button"
      aria-expanded={open}
      aria-controls="mobileMenu"
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onToggle}
    >
      <span className="menu-lines" aria-hidden="true">
        <i />
        <i />
      </span>
    </button>
  );
}
