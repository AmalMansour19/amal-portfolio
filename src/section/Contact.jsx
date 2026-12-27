
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "../context/LanguageContext";

function Contact() {
    const formRef = useRef(null);
    const [status, setStatus] = useState("idle");
    const { isArabic } = useLanguage();

    const text = isArabic
        ? {
            title: "خلينا نتواصل",
            description: "عندك مشروع أو فرصة تعاون؟ ابعتلي رسالة.",
            name: "اسمك",
            email: "بريدك الإلكتروني",
            service: "نوع الخدمة",
            subject: "موضوع الرسالة",
            message: "اكتب رسالتك هنا...",
            send: "إرسال الرسالة",
            sending: "جاري الإرسال...",
            sent: "تم الإرسال ✓",
            success: "وصلت رسالتك بنجاح، شكرًا لتواصلك.",
            error: "حصلت مشكلة أثناء الإرسال. حاولي مرة تانية.",
            services: [
                ["React Development", "تطوير React"],
                ["Figma to React", "تحويل تصميم Figma إلى React"],
                ["Landing Page", "صفحة هبوط"],
                ["E-Commerce Website", "متجر إلكتروني"],
                ["API Integration", "ربط API"],
                ["Backend API", "تطوير Backend"],
                ["Database Integration", "ربط قواعد البيانات"],
                ["Bug Fixes", "إصلاح الأخطاء"],
                ["Responsive Design", "تصميم متجاوب"],
                ["Other", "أخرى"],
            ],
        }
        : {
            title: "Let's work together",
            description: "Have a project or collaboration in mind? Send me a message.",
            name: "Your name",
            email: "Email address",
            service: "Service type",
            subject: "Subject",
            message: "Write your message...",
            send: "Send Message",
            sending: "Sending...",
            sent: "Message Sent ✓",
            success: "Your message has been sent successfully.",
            error: "Something went wrong. Please try again.",
            services: [
                ["React Development", "React Development"],
                ["Figma to React", "Figma to React"],
                ["Landing Page", "Landing Page"],
                ["E-Commerce Website", "E-Commerce Website"],
                ["API Integration", "API Integration"],
                ["Backend API", "Backend API"],
                ["Database Integration", "Database Integration"],
                ["Bug Fixes", "Bug Fixes"],
                ["Responsive Design", "Responsive Design"],
                ["Other", "Other"],
            ],
        };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                }
            );

            setStatus("success");
            formRef.current.reset();
        } catch (error) {
            console.error("EmailJS Error:", error);
            setStatus("error");
        }
    };

    const inputClass =
        "w-full rounded-lg border border-white/10 bg-[#07111F] px-4 py-3 text-sm text-[#F5F7FB] outline-none transition placeholder:text-[#9AA8BA]/50 focus:border-[#FF873F]/60";

    return (
        <section
            id="contact"
            dir={isArabic ? "rtl" : "ltr"}
            className="bg-[#07111F] px-5 py-12 text-[#F5F7FB] sm:px-8 lg:px-10"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-7">
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                        <span className="bg-gradient-to-r from-white via-[#FFB36B] to-[#FF873F] bg-clip-text text-transparent">
                            {text.title}
                        </span>
                    </h2>
                    <p className="mt-2 text-sm text-[#9AA8BA]">
                        {text.description}
                    </p>
                </div>

                <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
                    {/* Contact details */}
                    <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#0A1728] p-5">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF873F]">
                                EMAIL
                            </p>
                            <a
                                href="mailto:amalmansourdev@gmail.com"
                                className="mt-2 block break-all text-sm transition hover:text-[#FF9B5E]"
                            >
                                amalmansourdev@gmail.com
                            </a>
                        </div>

                        <div>
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#FF873F]">
                                SOCIAL
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <a
                                    href="https://github.com/AmalMansour19"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-lg border border-white/10 px-4 py-2 text-xs text-[#AAB7C8] transition hover:border-[#FF873F]/50 hover:text-white"
                                >
                                    GitHub ↗
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/amalmansour20/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-lg border border-white/10 px-4 py-2 text-xs text-[#AAB7C8] transition hover:border-[#FF873F]/50 hover:text-white"
                                >
                                    LinkedIn ↗
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#9AA8BA]">
                            <span className="h-2 w-2 rounded-full bg-[#FF873F]" />
                            {isArabic ? "متاحة لفرص التعاون المناسبة" : "Open to suitable opportunities"}
                        </div>
                    </div>

                    {/* Contact form */}
                    <form
                        ref={formRef}
                        onSubmit={handleSubmit}
                        className="rounded-xl border border-white/10 bg-[#0A1728] p-4 sm:p-5"
                    >
                        <div className="grid gap-3 sm:grid-cols-2">
                            <input
                                type="text"
                                name="name"
                                placeholder={text.name}
                                aria-label={text.name}
                                autoComplete="name"
                                required
                                className={inputClass}
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder={text.email}
                                aria-label={text.email}
                                autoComplete="email"
                                required
                                className={inputClass}
                            />
                        </div>

                        <div className="mt-3">
                            <select
                                name="service"
                                defaultValue=""
                                aria-label={text.service}
                                required
                                className={`${inputClass} appearance-none ${isArabic ? "text-right" : "text-left"
                                    }`}
                            >
                                <option value="" disabled className="bg-[#0A1728]">
                                    {text.service}
                                </option>
                                {text.services.map(([value, label]) => (
                                    <option
                                        key={value}
                                        value={value}
                                        className="bg-[#0A1728]"
                                    >
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <input
                            type="text"
                            name="subject"
                            placeholder={text.subject}
                            aria-label={text.subject}
                            required
                            className={`${inputClass} mt-3`}
                        />

                        <textarea
                            name="message"
                            rows={4}
                            placeholder={text.message}
                            aria-label={text.message}
                            required
                            className={`${inputClass} mt-3 resize-y`}
                        />

                        <div className="mt-3 flex flex-wrap items-center gap-4">
                            <button
                                type="submit"
                                disabled={status === "sending"}
                                className="rounded-lg bg-[#FF873F] px-6 py-3 text-sm font-semibold text-[#07111F] transition hover:bg-[#FF9B5E] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {status === "sending"
                                    ? text.sending
                                    : status === "success"
                                        ? text.sent
                                        : text.send}
                            </button>

                            {status === "success" && (
                                <p role="status" className="text-xs text-emerald-400">
                                    {text.success}
                                </p>
                            )}

                            {status === "error" && (
                                <p role="alert" className="text-xs text-red-400">
                                    {text.error}
                                </p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default Contact;
