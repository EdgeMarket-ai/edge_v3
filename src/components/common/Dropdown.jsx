"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckIcon, ChevronIcon } from "@/components/icons";

/**
 * Pill button that opens a single-choice menu.
 * `options` is [{ id, label }]; `onChange(id)` fires when one is picked.
 * Closes on outside click, Escape, or after a pick.
 * `menuAlign="right"` lines the menu up with the button's right edge, for
 * buttons near the right side of the screen.
 */
export default function Dropdown({
  label,
  value,
  options,
  onChange,
  className = "",
  buttonClassName = "",
  menuLabel,
  menuAlign = "left",
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className={`cursor-pointer ${buttonClassName}`}
      >
        <span className="truncate">{label}</span>
        <ChevronIcon
          direction="down"
          size={12}
          className={`shrink-0 text-chevron transition-transform 2xl:size-[14px] ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <ul
          id={menuId}
          role="menu"
          aria-label={menuLabel ?? label}
          className={`absolute ${menuAlign === "right" ? "right-0" : "left-0"} top-full z-50 mt-2 min-w-full overflow-hidden rounded-2xl border border-blue/40 bg-surface p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.45),0_0_14px_rgba(37,99,235,0.3)] light:shadow-[0_12px_32px_rgba(15,23,42,0.15)]`}
        >
          {options.map((option) => {
            const selected = option.id === value;
            return (
              <li key={option.id} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    onChange(option.id);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 whitespace-nowrap rounded-xl px-3 py-2 text-left text-sm transition sm:text-base ${
                    selected ? "bg-blue-fill font-semibold text-primary" : "text-body hover:bg-control"
                  }`}
                >
                  {option.label}
                  {selected ? <CheckIcon size={16} className="text-yellow" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
