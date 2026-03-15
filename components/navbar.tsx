"use client";

import { useState } from "react";
import Button from "./button";

const navLinks = [
  { label: "Product", href: "#features" },
  { label: "Integrations", href: "#how-it-works" },
  { label: "ROI", href: "#dashboard" },
  { label: "Insights", href: "#ask-linkhive" },
  { label: "Data Source", href: "#data-source" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="glass-nav mx-auto max-w-7xl mt-4 mx-4 lg:mx-auto rounded-2xl px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-400 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
            </svg>
          </div>
          <span className="text-lg font-bold text-slate-900">LinkHive</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 rounded-lg hover:bg-indigo-50/50 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop login */}
        <div className="hidden md:block">
          <Button variant="primary" size="sm" isLogin>
            Login
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100/50 transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5 text-slate-700" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-panel mx-4 mt-2 rounded-2xl p-4 animate-fade-in">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-indigo-600 rounded-xl hover:bg-indigo-50/50 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 pt-2 border-t border-slate-200/50">
              <Button variant="primary" size="md" isLogin className="w-full">
                Login
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
