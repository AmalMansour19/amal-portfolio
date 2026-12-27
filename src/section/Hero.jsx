import { useLanguage } from "../context/LanguageContext";
import "./Hero.css";

function Hero() {
    const { isArabic, t } = useLanguage();
    const hero = t.hero;

    return (
        <section
            id="home"
            dir={isArabic ? "rtl" : "ltr"}
            className="hero-section relative isolate flex items-center overflow-hidden bg-[#171411] px-5 pb-12 pt-24 text-[#F4EBDD] sm:px-8 lg:min-h-[calc(100svh-72px)] lg:px-12 lg:py-0"
        >
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
                <div className="hero-glow absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#A66F4E]/15 blur-[120px]" />
                <div className="hero-glow hero-glow-two absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#D96535]/10 blur-[130px]" />
                <div className="hero-grid absolute inset-0 opacity-[0.10]" />
            </div>

            <div className="mx-auto grid w-full max-w-7xl items-center gap-5 sm:gap-8 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 xl:gap-12">
                <div className="hero-content relative z-10 order-1 max-w-2xl py-8 lg:py-12">
                    <p className="hero-reveal hero-delay-1 mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#D5B895] sm:mb-5 sm:text-sm">
                        <span className="h-px w-8 shrink-0 bg-[#D96535]" />
                        {hero.eyebrow}
                    </p>

                    <h1 className="hero-reveal hero-delay-2 text-[clamp(2.8rem,6vw,5.2rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
                        {hero.titleStart}
                        <br />
                        <span className="hero-highlight font-serif font-normal italic text-[#D5B895]">
                            {hero.titleHighlight}
                        </span>
                        <br />
                        <span className="text-[#F4EBDD]">{hero.titleEnd}</span>
                    </h1>

                    <p className="hero-reveal hero-delay-3 mt-6 max-w-lg text-sm leading-7 text-[#B6A99A] sm:mt-7 sm:text-base sm:leading-8">
                        {hero.description}
                    </p>

                    <div className="hero-reveal hero-delay-4 mt-7 flex flex-wrap gap-3 sm:mt-9">
                        <a
                            href="#work"
                            className="hero-primary-btn group inline-flex items-center gap-3 rounded-lg bg-[#D96535] px-5 py-3 text-sm font-semibold text-white sm:px-6 sm:py-3.5"
                        >
                            {hero.primary}
                            <span className="hero-arrow text-lg transition-transform duration-300" aria-hidden="true">↗</span>
                        </a>
                        <a
                            href="#contact"
                            className="hero-secondary-btn group inline-flex items-center gap-3 rounded-lg border border-[#D5B895]/25 px-5 py-3 text-sm font-semibold text-[#F4EBDD] sm:px-6 sm:py-3.5"
                        >
                            {hero.secondary}
                            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                                {isArabic ? "←" : "→"}
                            </span>
                        </a>
                    </div>

                    <div className="hero-reveal hero-delay-5 mt-8 flex items-center gap-5 border-t border-white/10 pt-5">
                        <a
                            href="https://github.com/AmalMansour19"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social-link text-sm text-[#B6A99A]"
                        >
                            GitHub <span aria-hidden="true">↗</span>
                        </a>
                        <span className="h-4 w-px bg-white/15" />
                        <a
                            href="https://www.linkedin.com/in/amalmansour20/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social-link text-sm text-[#B6A99A]"
                        >
                            LinkedIn <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>

                <div className="hero-portrait-wrap relative order-2 mx-auto flex w-full max-w-[430px] items-end justify-center lg:h-[calc(100svh-72px)] lg:max-w-none">
                    <div className="hero-image-glow pointer-events-none absolute bottom-10 left-1/2 h-3/4 w-4/5 -translate-x-1/2 rounded-full bg-[#D96535]/10 blur-[100px]" aria-hidden="true" />
                    <img
                        src="/aml.png"
                        alt={isArabic ? "أمل منصور - مطوّرة واجهات أمامية" : "Amal Mansour — Frontend Developer"}
                        fetchPriority="high"
                        className="relative z-10 h-[54svh] min-h-[360px] max-h-[650px] w-full object-contain object-bottom lg:h-full lg:max-h-[820px]"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
