import SectionHeading from "../Components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";

const certificates = [
    { title: "React Frontend Development", issuer: "Digital Egypt Pioneers Initiative (DEPI)", detail: "Practical training in React and modern frontend development.", arDetail: "تدريب عملي على React وتطوير الواجهات الأمامية الحديثة." },
    { title: "React.js Track", issuer: "Information Technology Institute (ITI)", detail: "React.js training and frontend application development.", arDetail: "تدريب على React.js وتطوير تطبيقات الواجهات الأمامية." },
    { title: "Full-Stack Development", issuer: "SEF Academy", detail: "Backend exam: 99.05% · Assessment: 97.98% · Project: 99% · Ranked 4th.", arDetail: "اختبار Backend: 99.05% · التقييم: 97.98% · المشروع: 99% · المركز الرابع." },
    { title: "Exploratory Tester & Reproduction Tester", issuer: "Test IO", detail: "Certified in exploratory testing and bug reproduction.", arDetail: "حاصلة على شهادتي الاختبار الاستكشافي وإعادة إنتاج الأخطاء." }
];

export default function Certifications() {
    const { isArabic } = useLanguage();
    return (
        <section id="certifications" dir={isArabic ? "rtl" : "ltr"} className="bg-[#0A1728] px-5 py-24 text-[#F5F7FB] sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow={isArabic ? "التدريب والشهادات" : "TRAINING & CERTIFICATIONS"}
                    title={isArabic ? "التعلم والتطوير" : "Learning and development"}
                    description={isArabic ? "برامج تدريبية وإنجازات ساهمت في تطوير خبرتي العملية." : "Training programs and achievements that support my practical development."}
                    number="06"
                />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {certificates.map((certificate, index) => (
                        <article key={certificate.title} className="rounded-xl border border-[#AAB7C8]/15 bg-[#0D1C30] p-6 transition-colors hover:border-[#FF873F]/50">
                            <span className="font-mono text-xs text-[#FF873F]">0{index + 1}</span>
                            <h3 className="mt-7 text-lg font-semibold leading-7 text-[#F5F7FB]">{certificate.title}</h3>
                            <p className="mt-3 text-sm font-medium text-[#FF9B5E]">{certificate.issuer}</p>
                            <p className="mt-4 text-sm leading-7 text-[#9AA8BA]">{isArabic ? certificate.arDetail : certificate.detail}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
