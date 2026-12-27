
import { useLanguage } from "../context/LanguageContext";

function SectionHeading({ title }) {
    const { isArabic } = useLanguage();

    return (
        <div
            dir={isArabic ? "rtl" : "ltr"}
            className="mb-8"
        >
            <div className="flex items-center gap-3">
                {/* <span className="h-8 w-1 rounded-full bg-gradient-to-b from-[#FF873F] to-[#FFB36B]" /> */}

                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight
    bg-gradient-to-r from-[#FFFFFF] via-[#FFB36B] to-[#FF873F]
    bg-clip-text text-transparent">
                    {title}
                </h2>
            </div>

          
        </div>
    );
}

export default SectionHeading;
