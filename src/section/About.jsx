
import { useLanguage } from "../context/LanguageContext";

function About() {
    const { isArabic } = useLanguage();

    const highlights = isArabic
        ? [
            {
                title: "تطوير الواجهات",
                description: "بناء واجهات تفاعلية ومتجاوبة باستخدام React.",
            },
            {
                title: "تطوير الخلفية",
                description: "إنشاء REST APIs والتعامل مع قواعد البيانات.",
            },
            {
                title: "التصميم وتجربة المستخدم",
                description: "تصميم الأفكار وتخطيط الواجهات وتحسين تجربة المستخدم.",
            },
        ]
        : [
            {
                title: "Frontend Development",
                description: "Building interactive and responsive interfaces with React.",
            },
            {
                title: "Backend Development",
                description: "Developing REST APIs and working with databases.",
            },
            {
                title: "UI/UX & Design",
                description: "Visualizing ideas, planning interfaces, and improving user experience.",
            },
        ];

    const technologies = [
        {
            title: "Frontend Development",
            items: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "React Router",
                "Context API",
                "Tailwind CSS",
                "Bootstrap",
                "Axios",
                "Responsive Design",
            ],
        },
        {
            title: "Backend Development",
            items: [
                "Node.js",
                "Express.js",
                "MongoDB",
                "Mongoose",
                "MongoDB Atlas",
                "MongoDB Compass",
                "REST APIs",
                "JWT",
                "CRUD Operations",
            ],
        },
        {
            title: "UI/UX & Design",
            items: [
                "Figma",
                "Canva",
                "Miro",
                "Wireframing",
                "Prototyping",
                "UI Design",
                "UX Design",
                "User Flow",
            ],
        },
        {
            title: "Tools & Workflow",
            items: [
                "Git",
                "GitHub",
                "Postman",
                "Vite",
                "VS Code",
                "npm",
                "Trello",
            ],
        },
    ];

    return (
        <section
            id="about"
            dir={isArabic ? "rtl" : "ltr"}
            className="bg-[#0A1728] px-5 py-12 text-[#F5F7FB] sm:px-8 lg:px-10"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-6">
                    <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-[#FF873F]">
                        {isArabic ? "نبذة عني" : "ABOUT ME"}
                    </p>

                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                        <span className="bg-gradient-to-r from-white via-[#FFB36B] to-[#FF873F] bg-clip-text text-transparent">
                            {isArabic ? "من أنا؟" : "A Little About Me"}
                        </span>
                    </h2>
                </div>

                <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-xl border border-white/10 bg-[#07111F] p-5 sm:p-6">
                        <p className="text-sm leading-8 text-[#B7C3D2] sm:text-base">
                            {isArabic
                                ? "أنا أمل منصور، مطوّرة Full-Stack وطالبة هندسة النظم والحاسبات بجامعة الأزهر. أهتم بتطوير تطبيقات ويب عملية تجمع بين التصميم الجيد والأداء الفعّال، مع التركيز على بناء واجهات تفاعلية باستخدام React وتطوير حلول Backend باستخدام Node.js وExpress وMongoDB."
                                : "I'm Amal Mansour, a Full-Stack Developer and Systems & Computer Engineering student at Al-Azhar University. I'm passionate about building practical web applications that combine thoughtful design with reliable functionality, with a strong focus on interactive React interfaces and backend development using Node.js, Express, and MongoDB."}
                        </p>

                        <p className="mt-3 text-sm leading-8 text-[#B7C3D2] sm:text-base">
                            {isArabic
                                ? "أهتم بفهم احتياجات المشروع وتحويلها إلى حلول واضحة وقابلة للتطوير، بدايةً من تنظيم الواجهة وتجربة المستخدم وصولًا إلى منطق التطبيق والتعامل مع البيانات. كما أهتم بتخطيط الأفكار وتصميم الواجهات والعمل على تنفيذ المشاريع بصورة منظمة."
                                : "I focus on understanding project requirements and translating them into clear, scalable solutions — from interface structure and user experience to application logic and data handling. I also enjoy planning ideas, designing interfaces, and delivering projects through an organized workflow."}
                        </p>
                    </div>

                    <div className="grid gap-3">
                        {highlights.map((item, index) => (
                            <div
                                key={item.title}
                                className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#07111F] p-4 transition hover:border-[#FF873F]/40"
                            >
                                <span className="text-sm font-semibold text-[#FF873F]">
                                    0{index + 1}
                                </span>

                                <div>
                                    <h3 className="text-sm font-semibold text-white">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1 text-xs leading-6 text-[#9AA8BA]">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-7">
                    <h3 className="mb-4 text-sm font-semibold text-[#F5F7FB]">
                        {isArabic
                            ? "التقنيات والأدوات"
                            : "Technologies & Tools"}
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {technologies.map((group) => (
                            <div
                                key={group.title}
                                className="rounded-xl border border-white/10 bg-[#07111F] p-4"
                            >
                                <h4 className="mb-3 text-xs font-semibold text-[#FF873F]">
                                    {group.title}
                                </h4>

                                <div className="flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-[#B7C3D2] transition hover:border-[#FF873F]/40 hover:text-white"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
