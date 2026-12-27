
import SectionHeading from "../Components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";

function Education() {
    const { isArabic } = useLanguage();

    return (
        <section
            id="education"
            dir={isArabic ? "rtl" : "ltr"}
            className="relative isolate overflow-hidden bg-[#0A1728] px-5 py-24 text-[#F5F7FB] sm:px-8 lg:px-10 lg:py-28"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-[#FF873F]/10 blur-[130px]"
            />

            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow={isArabic ? "رحلتي الأكاديمية" : "ACADEMIC BACKGROUND"}
                    title={
                        isArabic
                            ? "التعليم والخلفية الأكاديمية"
                            : "Education & Background"
                    }
                    description={
                        isArabic
                            ? "رحلتي في الهندسة وبناء أساس قوي في التفكير المنطقي وحل المشكلات."
                            : "My engineering journey and the foundation I'm building in analytical thinking and problem-solving."
                    }
                    number="05"
                />

                <div className="mt-12 max-w-4xl">
                    <article className="group relative overflow-hidden rounded-2xl border border-[#AAB7C8]/15 bg-[#07111F]/80 p-6 transition-all duration-300 hover:border-[#FF873F]/40 hover:shadow-[0_15px_45px_rgba(217,101,53,0.08)] sm:p-8 md:p-10">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#FF873F]/0 blur-[80px] transition-colors duration-500 group-hover:bg-[#FF873F]/10"
                        />

                        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FF873F]/20 bg-[#FF873F]/[0.08] text-2xl text-[#FF873F]">
                                <span aria-hidden="true">✦</span>
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="rounded-full border border-[#FF873F]/25 bg-[#FF873F]/[0.07] px-3 py-1 text-[10px] font-medium text-[#AAB7C8]">
                                        {isArabic ? "قيد الدراسة" : "IN PROGRESS"}
                                    </span>

                                    <span className="text-xs text-[#9AA8BA]">
                                        {isArabic ? "السنة الرابعة" : "Fourth Year"}
                                    </span>
                                </div>

                                <h3 className="mt-4 text-xl font-semibold leading-relaxed text-[#F5F7FB] sm:text-2xl">
                                    {isArabic
                                        ? "كلية الهندسة — جامعة الأزهر"
                                        : "Faculty of Engineering — Al-Azhar University"}
                                </h3>

                                <p className="mt-2 text-sm font-medium leading-7 text-[#FF873F]">
                                    {isArabic
                                        ? "هندسة النظم والحاسبات"
                                        : "Systems & Computer Engineering"}
                                </p>

                                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#9AA8BA]">
                                    {isArabic
                                        ? "أدرس هندسة النظم والحاسبات، وبالتوازي أطور مهاراتي العملية في تطوير الويب وبناء تطبيقات تفاعلية باستخدام React وتقنيات الويب الحديثة."
                                        : "Studying Systems & Computer Engineering while developing practical web development skills and building interactive applications with React and modern web technologies."}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {(isArabic
                                        ? ["هندسة البرمجيات", "حل المشكلات", "تطوير الويب"]
                                        : ["Engineering", "Problem Solving", "Web Development"]
                                    ).map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-lg border border-[#AAB7C8]/10 px-3 py-2 text-xs text-[#AAB7C8]"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="relative mt-8 h-px bg-gradient-to-l from-[#FF873F]/40 via-[#AAB7C8]/10 to-transparent" />
                    </article>
                </div>
            </div>
        </section>
    );
}

export default Education;
