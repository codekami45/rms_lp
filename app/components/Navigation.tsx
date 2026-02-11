"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

/**
 * ARGOS Navigation Bar
 * 
 * Design Intent:
 * - Institutional fintech aesthetic: minimal, serious, non-promotional
 * - Desktop: logo left, nav center-left, auth/CTA right
 * - Mobile/Tablet: hamburger menu with elegant collapse
 * - Single primary CTA, visually calm (no pulse/glow effects)
 * 
 * Responsive Strategy:
 * - Desktop (lg+ / 1024px+): horizontal layout, all items visible
 * - Mobile/Tablet (< 1024px): logo + hamburger + CTA visible, nav links in slide-out menu
 * - Menu animation: subtle fade + slide (Framer Motion optional enhancement)
 * 
 * Extended Features:
 * - Language selection (EN/ES) with localStorage persistence
 * - Light/Dark theme toggle with system preference detection
 */

type Language = "en" | "es";
type Theme = "light" | "dark";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  
  const languageMenuRef = useRef<HTMLDivElement>(null);

  // Language options
  const languages = [
    { code: "en" as Language, label: "English", shortLabel: "EN" },
    { code: "es" as Language, label: "Español", shortLabel: "ES" },
  ];

  // Navigation structure
  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  // Initialize theme and language from localStorage and system preferences
  useEffect(() => {
    // Theme initialization
    const storedTheme = localStorage.getItem("argos-theme") as Theme | null;
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    
    const initialTheme = storedTheme || (systemPrefersDark ? "dark" : "light");
    setTheme(initialTheme);
    
    // Apply theme to document
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Language initialization
    const storedLanguage = localStorage.getItem("argos-language") as Language | null;
    if (storedLanguage) {
      setCurrentLanguage(storedLanguage);
    }
  }, []);

  // Close language dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        languageMenuRef.current &&
        !languageMenuRef.current.contains(event.target as Node)
      ) {
        setLanguageMenuOpen(false);
      }
    }

    if (languageMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [languageMenuOpen]);

  // Theme toggle handler
  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("argos-theme", newTheme);
    
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Language change handler
  const changeLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    localStorage.setItem("argos-language", lang);
    setLanguageMenuOpen(false);
    // Future: trigger content translation here
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[rgb(var(--border))] bg-[rgb(var(--background))] bg-opacity-50 shadow-[0_1px_0_0_rgb(var(--border)_/_0.2)] backdrop-blur-sm">
      {/* Reset: nav uses base --background at 50% opacity and --border from globals.css; adapts to light/dark via :root/.dark. */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* ═══════════════════════════════════════════════════════
              LEFT: Logo + Subtitle
              Intent: Brand anchor, always visible, non-dominant subtitle
          ═══════════════════════════════════════════════════════ */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              {/* RMS Logo */}
              <img 
                src="/logo.webp" 
                alt="RMS Risk Management Simulator"
                className="h-10 w-10 rounded-md object-cover"
              />
              <div className="flex flex-col">
                <span className="text-base font-medium tracking-tight text-primary leading-tight">
                  ARGOS
                </span>
                <span className="hidden text-[10px] text-primary leading-tight sm:inline">
                  Quantitative Risk Management
                </span>
              </div>
            </Link>
          </div>

          {/* ═══════════════════════════════════════════════════════
              CENTER: Navigation Links (Desktop Only)
              Intent: Primary navigation, institutional spacing
              Hidden on mobile/tablet (lg:flex), replaced by hamburger
          ═══════════════════════════════════════════════════════ */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-accent transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ═══════════════════════════════════════════════════════
              RIGHT: Controls + Auth + CTA (Desktop)
              Intent: Language/Theme controls are subtle and secondary
              Order: Language | Theme | Login | Request Access
          ═══════════════════════════════════════════════════════ */}
          <div className="hidden items-center gap-5 lg:flex">
            {/* Language Selector */}
            <div className="relative" ref={languageMenuRef}>
              <button
                type="button"
                onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                className="flex items-center gap-1.5 rounded-sm px-2 py-1.5 text-sm text-secondary transition-colors hover:bg-black/5 hover:text-primary dark:hover:bg-white/10"
                aria-label="Select language"
                aria-expanded={languageMenuOpen}
              >
                {/* Globe icon */}
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
                <span className="font-mono text-xs">
                  {languages.find((l) => l.code === currentLanguage)?.shortLabel}
                </span>
              </button>

              {/* Language Dropdown */}
              {languageMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-36 rounded-sm border border-[#e5e5e5] bg-white shadow-lg dark:border-[#1a1a1a] dark:bg-[#0a0a0a]">
                  <div className="py-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`flex w-full items-center justify-between px-4 py-2 text-sm transition-colors hover:bg-black/5 ${
                          currentLanguage === lang.code
                            ? "text-primary"
                            : "text-secondary"
                        }`}
                      >
                        <span>{lang.label}</span>
                        {currentLanguage === lang.code && (
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-sm p-2 text-secondary transition-colors hover:bg-black/5 hover:text-primary dark:hover:bg-white/10"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                // Sun icon (for switching to light mode)
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                // Moon icon (for switching to dark mode)
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            {/* Login: low emphasis text link */}
            <Link
              href="/login"
              className="text-sm text-accent transition-colors hover:text-primary"
            >
              Login
            </Link>

            {/* Primary CTA: institutional button, no glow/pulse */}
            <Link
              href="#early-access"
              className="rounded-lg border-0 bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Request Access
            </Link>
          </div>

          {/* ═══════════════════════════════════════════════════════
              MOBILE/TABLET: Controls + Hamburger Menu Toggle
              Intent: Collapse nav on screens below 1024px
              Controls visible: Theme toggle, CTA, Hamburger
          ═══════════════════════════════════════════════════════ */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Theme Toggle (Mobile) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-sm p-2 text-secondary transition-colors hover:bg-black/5 hover:text-primary dark:hover:bg-white/10"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            {/* Mobile/Tablet CTA (visible on screens < 1024px) */}
            <Link
              href="#early-access"
              className="rounded-lg border-0 bg-blue-600 px-4 py-1.5 text-xs font-medium text-white"
            >
              Access
            </Link>

            {/* Hamburger button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-sm p-2 text-secondary transition-colors hover:bg-black/5 hover:text-primary"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {/* Hamburger icon (3 lines) */}
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  // X icon when menu is open
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  // Hamburger icon when menu is closed
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          MOBILE/TABLET MENU: Slide-out panel
          Intent: Clean vertical stack, generous spacing, easy tap targets
          Animation: Subtle slide-in from top (Framer Motion enhancement possible)
          
          Framer Motion Enhancement (optional, commented):
          Wrap mobile menu in <motion.div> with:
          - initial={{ opacity: 0, y: -10 }}
          - animate={{ opacity: 1, y: 0 }}
          - exit={{ opacity: 0, y: -10 }}
          - transition={{ duration: 0.2 }}
      ═══════════════════════════════════════════════════════ */}
      {mobileMenuOpen && (
        <div className="border-t border-[rgb(var(--border))] bg-[rgb(var(--surface))] dark:border-[rgb(var(--border))] dark:bg-[rgb(var(--background))] lg:hidden">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {/* Mobile/Tablet navigation links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-sm px-3 py-3 text-sm text-accent transition-colors hover:bg-black/5 hover:text-primary"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile/Tablet auth and settings section */}
            <div className="space-y-1 border-t border-[#e5e5e5] pt-3 dark:border-[#1a1a1a]">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-sm px-3 py-3 text-sm text-accent transition-colors hover:bg-black/5 hover:text-primary"
              >
                Login
              </Link>

              {/* Language selection in mobile menu */}
              <div className="px-3 py-2">
                <div className="text-xs text-muted mb-2">Language</div>
                <div className="flex gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`flex-1 rounded-lg px-3 py-2 text-xs transition-colors ${
                        currentLanguage === lang.code
                          ? "bg-blue-600 text-white"
                          : "bg-black/5 text-secondary hover:text-primary"
                      }`}
                    >
                      {lang.shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
