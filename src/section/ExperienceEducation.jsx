
import { useEffect, useState } from "react";
import SectionHeading from "../Components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";

function ExperienceEducation() {
    const { isArabic } = useLanguage();
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    const certificates = [
        {
            title: "React Frontend Development",
            issuer: "DEPI",
            image: "/react.jpeg",
        },
        {
            title: "React.js Track",
            issuer: "ITI",
            image: "/iti.jpeg",
        },
        {
            title: "Full-Stack Development",
            issuer: "SEF Academy",
            image: "/BACKEND.jpeg",
            detail: isArabic
                ? "99.05% Backend · 97.98% تقييم · 99% مشروع · المركز الرابع"
                : "99.05% Backend · 97.98% Assessment · 99% Project · Rank 4",
        },
        {
            title: "Exploratory Tester & Reproduction Tester",
            issuer: "Test IO",
            image: "/UIUX.jpeg",
        },
    ];

    useEffect(() => {
        if (!selectedCertificate) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setSelectedCertificate(null);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [selectedCertificate]);

    return (
        <section
            id="education"
            dir={isArabic ? "rtl" : "ltr"}
            className="bg-[#0A1728] px-5 py-12 text-[#F5F7FB] sm:px-8 lg:px-10"
        >
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    title={
                        isArabic
                            ? "التعليم والشهادات"
                            : "Education & Certifications"
                    }
                />

                <div className="mt-7 grid gap-6 lg:grid-cols-[0.8fr_1.5fr]">
                    {/* Education */}
                    <div>
                        <p className="mb-3 text-xs font-semibold tracking-widest text-[#FF873F]">
                            {isArabic ? "التعليم" : "EDUCATION"}
                        </p>

                        <div className="flex h-full min-h-[150px] items-start gap-4 rounded-xl border border-white/10 bg-[#07111F] p-5 transition-colors hover:border-[#FF873F]/40">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FF873F]/10 text-xl text-[#FF873F]">
                                <span>✦</span>
                            </div>

                            <div>
                                <h3 className="text-base font-semibold leading-6">
                                    {isArabic
                                        ? "كلية الهندسة — جامعة الأزهر"
                                        : "Faculty of Engineering — Al-Azhar University"}
                                </h3>

                                <p className="mt-1 text-sm text-[#FF9B5E]">
                                    {isArabic
                                        ? "هندسة النظم والحاسبات"
                                        : "Systems & Computer Engineering"}
                                </p>

                                <p className="mt-3 text-xs text-[#9AA8BA]">
                                    {isArabic
                                        ? "السنة الرابعة · 2023 – 2028"
                                        : "Fourth Year · 2023 – 2028"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <p className="mb-3 text-xs font-semibold tracking-widest text-[#FF873F]">
                            {isArabic ? "الشهادات والإنجازات" : "CERTIFICATIONS"}
                        </p>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {certificates.map((certificate, index) => (
                                <article
                                    key={certificate.issuer}
                                    className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-[#07111F] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF873F]/40"
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setSelectedCertificate(certificate)
                                        }
                                        className="relative h-[76px] w-[88px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#0D1C30]"
                                        aria-label={
                                            isArabic
                                                ? `عرض شهادة ${certificate.issuer}`
                                                : `View ${certificate.issuer} certificate`
                                        }
                                    >
                                        <img
                                            src={certificate.image}
                                            alt={`${certificate.issuer} certificate`}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                        />
                                        <span className="absolute inset-0 flex items-center justify-center bg-[#07111F]/0 text-white opacity-0 transition-all group-hover:bg-[#07111F]/40 group-hover:opacity-100">
                                            ↗
                                        </span>
                                    </button>

                                    <div className="min-w-0">
                                        <span className="text-[10px] font-semibold tracking-wider text-[#FF873F]">
                                            0{index + 1} / {certificate.issuer}
                                        </span>

                                        <h3 className="mt-1 text-sm font-semibold leading-5 text-[#F5F7FB]">
                                            {certificate.title}
                                        </h3>

                                        {certificate.detail && (
                                            <p className="mt-1 text-[11px] leading-5 text-[#9AA8BA]">
                                                {certificate.detail}
                                            </p>
                                        )}

                                        <p className="mt-1 text-[10px] text-[#FF9B5E]">
                                            {isArabic
                                                ? "اضغطي لعرض الشهادة"
                                                : "Click to view certificate"}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Certificate Preview */}
            {selectedCertificate && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedCertificate(null)}
                    role="presentation"
                >
                    <div
                        className="relative max-h-[90vh] w-full max-w-4xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedCertificate(null)}
                            className="absolute -top-11 end-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0A1728] text-xl text-white transition hover:border-[#FF873F] hover:text-[#FF873F]"
                            aria-label={isArabic ? "إغلاق" : "Close"}
                        >
                            ×
                        </button>

                        <img
                            src={selectedCertificate.image}
                            alt={selectedCertificate.title}
                            className="mx-auto max-h-[82vh] w-auto max-w-full rounded-lg object-contain"
                        />

                        <p className="mt-3 text-center text-sm font-medium text-white">
                            {selectedCertificate.title} — {selectedCertificate.issuer}
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}

export default ExperienceEducation;
