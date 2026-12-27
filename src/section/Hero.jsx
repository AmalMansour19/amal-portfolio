
import { useLanguage } from "../context/LanguageContext";
import "./Hero.css";

function Hero() {
    const { isArabic } = useLanguage();

    const skills = ["React", "JavaScript", "Node.js", "Express", "MongoDB"];

    return (
        <section
            id="home"
            dir={isArabic ? "rtl" : "ltr"}
            className="hero-section relative flex items-center overflow-hidden bg-[#07111F] px-5 text-[#F5F7FB] sm:px-8 lg:px-20"
        >
            <div
                className="hero-background pointer-events-none absolute inset-0"
                aria-hidden="true"
            >
                <div className="hero-blue-shape" />
                <div className="hero-orange-shape" />
                <div className="hero-grid" />
                <div className="hero-dots" />
                <span className="hero-dot hero-dot-one" />
                <span className="hero-dot hero-dot-two" />
            </div>

            <div className="hero-layout relative z-10 mx-auto grid w-full max-w-[1500px] items-center">
                {/* Text Content */}
                <div className="hero-content relative z-10 order-1 lg:order-1">
                    <p className="hero-reveal hero-delay-1 mb-5 text-sm font-semibold tracking-wide text-[#FFAD70] sm:text-base">
                        {isArabic ? "أهلًا، أنا" : "HELLO, I'M"}
                    </p>

                    <h1 className="hero-reveal hero-delay-2 hero-name">
                        <span className="hero-name-light">
                            {isArabic ? "أمل" : "Amal"}
                        </span>{" "}
                        <span className="hero-name-accent">
                            {isArabic ? "منصور" : "Mansour"}
                        </span>
                    </h1>

                    <h2 className="hero-reveal hero-delay-3 mt-3 text-[clamp(1.7rem,3.2vw,3rem)] font-semibold leading-tight">
                        <span className="text-[#F5F7FB]">
                            {isArabic ? "مطوّرة" : "Full-Stack"}
                        </span>{" "}
                        <span className="hero-role-accent">
                            {isArabic ? "Full-Stack" : "Developer"}
                        </span>
                    </h2>

                    <p className="hero-reveal hero-delay-4 mt-5 max-w-xl text-base leading-8 text-[#B7C3D2] sm:text-lg">
                        {isArabic
                            ? "أبني تطبيقات ويب متكاملة من الواجهة إلى الخلفية باستخدام React وNode.js، مع اهتمام بتجربة المستخدم وجودة التنفيذ."
                            : "I build modern web applications from frontend to backend using React and Node.js, with a focus on user experience and clean implementation."}
                    </p>

                    <div className="hero-reveal hero-delay-4 mt-6 flex flex-wrap gap-2">
                        {skills.map((skill) => (
                            <span key={skill} className="hero-skill">
                                {skill}
                            </span>
                        ))}
                    </div>

                    <div className="hero-reveal hero-delay-5 mt-8 flex flex-wrap gap-3">
                        <a href="#work" className="hero-primary-btn">
                            {isArabic ? "استعرض مشاريعي" : "View My Projects"}
                            <span aria-hidden="true">
                                {isArabic ? "←" : "↗"}
                            </span>
                        </a>

                        <a href="#contact" className="hero-secondary-btn">
                            {isArabic ? "تواصل معي" : "Contact Me"}
                        </a>
                    </div>

                    <div className="hero-reveal hero-delay-5 mt-8 flex flex-wrap items-center gap-6">
                        <a
                            href="https://github.com/AmalMansour19"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social-link"
                        >
                            GitHub ↗
                        </a>

                        <a
                            href="https://www.linkedin.com/in/AmalMansour20/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social-link"
                        >
                            LinkedIn ↗
                        </a>

                        <a
                            href="mailto:amalmansourdev@gmail.com"
                            className="hero-social-link"
                        >
                            Email ↗
                        </a>
                    </div>
                </div>

                {/* Portrait */}
                <div className="hero-portrait-wrap relative order-2 lg:order-2">
                    <img
                        src="/aml%20(2).png"
                        alt={
                            isArabic
                                ? "أمل منصور، مطوّرة Full-Stack"
                                : "Amal Mansour, Full-Stack Developer"
                        }
                        fetchPriority="high"
                        className="hero-portrait"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
