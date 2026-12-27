
import { useLanguage } from "../context/LanguageContext";

function Footer() {
    const { isArabic } = useLanguage();
    const year = new Date().getFullYear();

    return (
        <footer
            dir={isArabic ? "rtl" : "ltr"}
            className="relative isolate overflow-hidden border-t border-[#AAB7C8]/10 bg-[#07111F] px-5 py-8 text-[#F5F7FB] sm:px-8 lg:px-10"
        >
            {/* Subtle glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 left-1/2 -z-10 h-40 w-72 -translate-x-1/2 rounded-full bg-[#FF873F]/[0.07] blur-[80px]"
            />

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
                {/* Brand */}
                <a
                    href="#home"
                    aria-label={isArabic ? "العودة إلى الرئيسية" : "Back to home"}
                    className="group text-xl font-bold tracking-tight text-[#F5F7FB] transition-colors hover:text-[#AAB7C8]"
                >
                    <span className="text-[#FF873F] transition-colors group-hover:text-[#FF9B5E]">
                        A
                    </span>
                    MAL<span className="text-[#FF873F]">.</span>
                </a>

                {/* Copyright */}
                <p className="text-center text-xs leading-6 text-[#9AA8BA]/70">
                    © {year} Amal Mansour.
                    {" "}
                    {isArabic
                        ? "جميع الحقوق محفوظة."
                        : "All rights reserved."}
                </p>

                {/* Back to top */}
                <a
                    href="#home"
                    className="group inline-flex items-center gap-2 rounded-full border border-[#AAB7C8]/15 px-4 py-2.5 text-xs text-[#AAB7C8] transition-all duration-300 hover:border-[#FF873F]/50 hover:bg-[#FF873F]/[0.06] hover:text-[#F5F7FB]"
                >
                    {isArabic ? "العودة للأعلى" : "Back to top"}

                    <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5"
                    >
                        ↑
                    </span>
                </a>
            </div>
        </footer>
    );
}

export default Footer;
