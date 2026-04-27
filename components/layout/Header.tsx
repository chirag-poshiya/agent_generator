"use client";

import { HiBars3 } from "react-icons/hi2";

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="bg-white border-b border-neutral-200 flex items-center p-5">
      <button
        onClick={onMenuClick}
        className="md:hidden mr-4 w-8 h-8 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
        aria-label="Open menu"
      >
        <HiBars3 className="w-6 h-6" />
      </button>
      <h2 className="text-lg font-semibold text-neutral-800">AI Studio</h2>
    </header>
  );
};

