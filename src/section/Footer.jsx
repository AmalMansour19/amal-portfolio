
import { useLanguage } from "../context/LanguageContext";

function Footer() {
    const { isArabic } = useLanguage();
    const year = new Date().getFullYear();

    return (
        <footer
            dir={isArabic ? "rtl" : "ltr"}
            className="border-t border-white/10 bg-[#07111F] px-5 py-5 text-[#9AA8BA] sm:px-8 lg:px-10"
        >
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
                <a
                    href="#home"
                    aria-label={isArabic ? "العودة للرئيسية" : "Back to home"}
                    className="flex items-center gap-2 text-sm font-bold text-[#F5F7FB] transition hover:text-[#FF873F]"
                >
                    
                </a>

                <p className="text-center text-xs">
                    © {year} Amal Mansour.{" "}
                    {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
                </p>

                <a
                    href="#home"
                    className="text-xs transition hover:text-[#FF873F]"
                >
                    {isArabic ? "للأعلى ↑" : "Back to top ↑"}
                </a>
            </div>
        </footer>
    );
}

export default Footer;
