import { useLanguage } from "../context/LanguageContext";
import "./Hero.css";

function Hero() {
    const { isArabic } = useLanguage();

    return (
        <section
            id="home"
            dir={isArabic ? "rtl" : "ltr"}
            className="hero-section relative isolate flex min-h-screen items-center overflow-hidden bg-[#07111F] px-5 pb-12 pt-28 text-[#F5F7FB] sm:px-8 lg:px-12 lg:pt-24"
        >
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
                <div className="absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-[#15345A]/40 blur-[130px]" />
                <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#FF873F]/10 blur-[130px]" />
                <div className="hero-grid absolute inset-0 opacity-30" />
            </div>

            <div className="mx-auto grid w-full max-w-7xl items-center gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
                <div className="hero-content relative z-10 order-2 max-w-2xl py-8 lg:order-1 lg:py-16">
                    <p className="hero-reveal hero-delay-1 mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#FF9B5E] sm:text-sm">
                        <span className="h-px w-9 bg-[#FF873F]" />
                        {isArabic ? "أمل منصور" : "AMAL MANSOUR"}
                    </p>

                    <h1 className="hero-reveal hero-delay-2 text-[clamp(2.8rem,6.2vw,5.6rem)] font-semibold leading-[1.04] tracking-[-0.055em]">
                        <span className="block">{isArabic ? "مطوّرة" : "Full-Stack"}</span>
                        <span className="hero-highlight mt-2 block text-[#FF873F]">
                            {isArabic ? "Full-Stack" : "Developer"}
                        </span>
                    </h1>

                    <p className="hero-reveal hero-delay-3 mt-7 max-w-xl text-base leading-8 text-[#B7C3D2] sm:text-lg">
                        {isArabic
                            ? "أبني تطبيقات ويب من الواجهة إلى الخلفية باستخدام React وNode.js وMongoDB، مع اهتمام بالتفاصيل وجودة التنفيذ."
                            : "I build web applications from interface to backend using React, Node.js and MongoDB, with attention to clear structure and practical details."}
                    </p>

                    <div className="hero-reveal hero-delay-4 mt-8 flex flex-wrap gap-2.5">
                        {["React", "JavaScript", "Node.js", "Express", "MongoDB"].map((skill) => (
                            <span key={skill} className="rounded-md border border-[#AAB7C8]/15 bg-white/[0.035] px-3 py-2 text-xs font-medium text-[#C5D0DD]">
                                {skill}
                            </span>
                        ))}
                    </div>

                    <div className="hero-reveal hero-delay-5 mt-9 flex flex-wrap gap-3">
                        <a href="#work" className="hero-primary-btn inline-flex items-center gap-3 rounded-lg bg-[#FF873F] px-6 py-3.5 text-sm font-semibold text-[#07111F]">
                            {isArabic ? "استعرض مشاريعي" : "View Projects"}
                            <span aria-hidden="true">{isArabic ? "←" : "↗"}</span>
                        </a>
                        <a href="#contact" className="hero-secondary-btn inline-flex items-center gap-3 rounded-lg border border-[#AAB7C8]/25 px-6 py-3.5 text-sm font-semibold text-[#F5F7FB]">
                            {isArabic ? "تواصل معي" : "Contact Me"}
                        </a>
                    </div>

                    <div className="hero-reveal hero-delay-5 mt-10 flex items-center gap-5 border-t border-white/10 pt-6">
                        <a href="https://github.com/AmalMansour19" target="_blank" rel="noopener noreferrer" className="hero-social-link text-sm text-[#AAB7C8]">GitHub ↗</a>
                        <a href="https://www.linkedin.com/in/AmalMansour20/" target="_blank" rel="noopener noreferrer" className="hero-social-link text-sm text-[#AAB7C8]">LinkedIn ↗</a>
                        <a href="mailto:amalmansourdev@gmail.com" className="hero-social-link text-sm text-[#AAB7C8]">Email ↗</a>
                    </div>
                </div>

                <div className="hero-portrait-wrap relative order-1 mx-auto flex w-full max-w-[520px] items-end justify-center lg:order-2 lg:h-[calc(100svh-6rem)] lg:max-w-none">
                    <div className="pointer-events-none absolute bottom-12 left-1/2 h-3/4 w-4/5 -translate-x-1/2 rounded-full bg-[#FF873F]/10 blur-[100px]" aria-hidden="true" />
                    <div className="hero-orbit pointer-events-none absolute right-[8%] top-[12%] h-[72%] w-[72%] rounded-t-full border border-[#FF873F]/35" aria-hidden="true" />
                    <img
                        src="/aml.png"
                        alt={isArabic ? "أمل منصور، مطوّرة Full-Stack" : "Amal Mansour, Full-Stack Developer"}
                        fetchPriority="high"
                        className="relative z-10 h-[48svh] min-h-[330px] max-h-[660px] w-full object-contain object-bottom lg:h-full lg:max-h-[780px]"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
