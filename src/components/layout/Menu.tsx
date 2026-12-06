"use client";

import { useRef, useCallback, type RefObject } from "react";
import useOnClickOutside from "@/hooks/useOnClickOutside";
import { navLinks } from "@/lib/config";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  toggleRef?: RefObject<HTMLButtonElement | null>;
}

export default function Menu({ isOpen, onClose, toggleRef }: MenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(
    (event: MouseEvent | TouchEvent) => {
      if (!isOpen) return;
      const target = event.target as Node | null;
      if (target && toggleRef?.current?.contains(target)) return;
      onClose();
    },
    [isOpen, onClose, toggleRef]
  );

  useOnClickOutside(menuRef, handleClose);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-bark/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Slide-out panel */}
      <aside
        ref={menuRef}
        className={`fixed top-0 right-0 z-40 h-full w-[min(75vw,320px)] bg-warm-sand shadow-xl flex flex-col items-center justify-center gap-8 transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
        role="dialog"
        aria-modal={isOpen}
      >
        <nav className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              className="text-bark text-lg hover:text-honey-dark transition-colors text-center"
              onClick={onClose}
            >
              <span className="block font-mono text-honey-dark text-sm mb-1">
                {link.number}.
              </span>
              {link.name}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
