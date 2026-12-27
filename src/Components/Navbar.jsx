
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./Navbar.css";

function AmalLogo() {
    return (
        <a
            href="#home"
            className="amal-logo"
            aria-label="Amal Mansour - Home"
        >
            <svg
                viewBox="0 0 64 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="amal-logo-mark"
            >
                <path
                    d="M5 49L24 7L43 49"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                <path
                    d="M21 49L32 25L43 49L54 7L63 49"
                    stroke="#FF873F"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                <path
                    d="M15 36H48"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity=".55"
                />
            </svg>
        </a>
    );
}

export default function Navbar() {
    const { t, language, toggleLanguage } = useLanguage();
    const [menuOpen, setMenuOpen] = useState(false);
    const isArabic = language === "ar";

    const links = [
        { label: t.nav.home, href: "#home" },
        { label: t.nav.about, href: "#about" },
        { label: t.nav.work, href: "#work" },
        {
            label: isArabic ? "التعليم والخبرات" : "Education & Experience",
            href: "#education",
        },
        { label: t.nav.contact, href: "#contact" },
    ];

    const closeMenu = () => setMenuOpen(false);

    return (
        <header
            className="navbar-header"
            dir={isArabic ? "rtl" : "ltr"}
        >
            <nav className="navbar-glass" aria-label="Main navigation">
                <AmalLogo />

                <div className="navbar-links">
                    {links.map((link, index) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`navbar-link ${index === 0 ? "navbar-link-active" : ""
                                }`}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                <div className="navbar-actions">
                    <button
                        type="button"
                        onClick={() => {
                            toggleLanguage();
                            closeMenu();
                        }}
                        className="navbar-language"
                        aria-label={
                            language === "en"
                                ? "Switch to Arabic"
                                : "Switch to English"
                        }
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            className="h-4 w-4"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="9" />
                            <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                        </svg>
                        <span>{t.nav.language}</span>
                    </button>

                    <a href="#contact" className="navbar-contact">
                        {t.nav.talk}
                        <span aria-hidden="true">↗</span>
                    </a>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="navbar-menu-button"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </nav>

            <div
                className={`navbar-mobile-menu ${menuOpen
                        ? "navbar-mobile-open"
                        : "navbar-mobile-closed"
                    }`}
            >
                {links.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        tabIndex={menuOpen ? 0 : -1}
                        className="navbar-mobile-link"
                    >
                        {link.label}
                    </a>
                ))}

                <a
                    href="#contact"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                    className="navbar-mobile-contact"
                >
                    {t.nav.talk} ↗
                </a>
            </div>
        </header>
    );
}
