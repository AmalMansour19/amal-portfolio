
import SectionHeading from "../Components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";

import eventoraImage from "../assets/eventora.png";
import store from "../assets/store.png";
import dashboardImage from "../assets/dashboard.png";
import tastecraft from "../assets/tastecraft.png";
import househaven from "../assets/househaven.png";
import shop from "../assets/shop.png";

const projects = [
{ title:"WASLA", category:{en:"Collaborative Graduation Project",ar:"مشروع تخرج جماعي"}, description:{en:"A tourism platform connecting travelers with local guides. Contributed to the React app, role-based navigation, admin experience and destination flows.",ar:"منصة سياحية تربط المسافرين بالمرشدين المحليين. ساهمت في تطبيق React والتنقل حسب الأدوار وتجربة الإدارة والوجهات."}, tech:["React","Vite","Tailwind CSS","React Router","Context API"], number:"01", image:househaven, github:"https://github.com/AmalMansour19/WASLA" },
{ title:"Eventora", category:{en:"Event Discovery Platform",ar:"منصة اكتشاف الفعاليات"}, description:{en:"A React app for discovering events, with search, filters, pagination, event details, favorites and protected user flows.",ar:"تطبيق React لاكتشاف الفعاليات، مع البحث والتصفية وتفاصيل الأحداث والمفضلة ومسارات المستخدم المحمية."}, tech:["React","React Router","Axios","Tailwind CSS","REST APIs"], number:"02", image:eventoraImage, live:"https://eventora-event-platform.vercel.app/", github:"https://github.com/AmalMansour19/eventora-event-platform" },
{ title:"Admin Dashboard", category:{en:"Team-Based Frontend Project",ar:"مشروع واجهات ضمن فريق"}, description:{en:"Contributed product management, add/edit flows, top products and recent orders, integrating REST API data.",ar:"ساهمت في إدارة المنتجات وإضافتها وتعديلها وأقسام المنتجات الأعلى والطلبات الأخيرة مع ربط REST API."}, tech:["React","Tailwind CSS","React Router","REST APIs"], number:"03", image:dashboardImage, live:"https://m2-dashboard-psi.vercel.app/", github:"https://github.com/AmalMansour19/Dashboard" },
{ title:"E-Commerce Store", category:{en:"Frontend Application",ar:"تطبيق واجهة متجر إلكتروني"}, description:{en:"A responsive React storefront focused on reusable components and a straightforward product-browsing experience.",ar:"واجهة متجر إلكتروني متجاوبة باستخدام React ومكونات قابلة لإعادة الاستخدام وتجربة تصفح واضحة."}, tech:["React","JavaScript","Vite"], number:"04", image:store, live:"https://ecommerce-store-tawny-eight.vercel.app/", github:"https://github.com/AmalMansour19/Ecommerce-Store" },
{ title:"E-Commerce Backend API", category:{en:"Collaborative Backend Project",ar:"مشروع Backend تدريبي جماعي"}, description:{en:"Contributed to an API with JWT authentication, role-based authorization, products, carts, wishlists, orders, OTP flows and image uploads.",ar:"ساهمت في API يتضمن JWT والصلاحيات حسب الدور والمنتجات والسلة والمفضلة والطلبات وOTP ورفع الصور."}, tech:["Node.js","Express.js","MongoDB","Mongoose","JWT","Stripe"], number:"05", image:shop, github:"https://github.com/AmalMansour19/e-commerce-backend" },
{ title:"FIXFLOW", category:{en:"Individual Graduation Project · In Progress",ar:"مشروع تخرج فردي · قيد التطوير"}, description:{en:"A maintenance management system in development, planned with role-based access for admins, managers, technicians and employees.",ar:"نظام لإدارة الصيانة قيد التطوير، مع صلاحيات للمسؤولين ومديري الصيانة والفنيين والموظفين."}, tech:["React","TypeScript","Node.js","Express.js","MongoDB"], number:"06", image:tastecraft }
];

function Projects() {
    const { isArabic } = useLanguage();
    const language = isArabic ? "ar" : "en";

    return (
        <section
            id="work"
            dir={isArabic ? "rtl" : "ltr"}
            className="relative isolate overflow-hidden bg-[#07111F] px-5 py-24 text-[#F5F7FB] sm:px-8 lg:px-10 lg:py-32"
        >
            {/* Ambient glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-[#FF873F]/10 blur-[130px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#AAB7C8]/[0.06] blur-[140px]"
            />

            <div className="mx-auto max-w-7xl">
                {/* Heading */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <SectionHeading
                        eyebrow={isArabic ? "أعمال مختارة" : "SELECTED WORK"}
                        title={isArabic ? "مشاريع نفذتها" : "Web applications I've built"}
                        description={
                            isArabic
                                ? "مشاريع متنوعة بين الواجهات الأمامية وتطوير الخلفية وتطبيقات الويب المتكاملة."
                                : "Work across frontend applications, backend APIs and full-stack product development."
                        }
                        number="02"
                    />

                    <a
                        href="#contact"
                        className="mb-12 inline-flex w-fit items-center gap-2 rounded-full border border-[#FF873F]/30 px-4 py-2.5 text-xs font-medium text-[#AAB7C8] transition duration-300 hover:border-[#FF873F]/70 hover:bg-[#FF873F]/10 hover:text-[#F5F7FB] md:mb-16"
                    >
                        {isArabic ? "لديك مشروع؟ تواصل معي" : "Let's work together"}
                        <span aria-hidden="true">{isArabic ? "←" : "→"}</span>
                    </a>
                </div>

                {/* Projects grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {projects.map((project) => (
                        <article
                            key={project.number}
                            className="group relative min-w-0 rounded-2xl border border-[#AAB7C8]/10 bg-[#0D1C30]/80 p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF873F]/45 hover:bg-[#14253B] hover:shadow-[0_12px_45px_rgba(217,101,53,0.10)]"
                        >
                            {/* Image */}
                            <a
                                href={project.live || project.github || "#work"}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${isArabic ? "عرض مشروع" : "View project"} ${project.title}`}
                                className="relative block overflow-hidden rounded-xl bg-[#07111F]"
                            >
                                <div className="aspect-[16/10] overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={`${project.title} ${isArabic ? "معاينة المشروع" : "project preview"}`}
                                        loading="lazy"
                                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                </div>

                                {/* Image overlays */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111F]/60 via-transparent to-transparent opacity-80" />
                                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:shadow-[inset_0_0_35px_rgba(217,101,53,0.16)]" />

                                <span className="absolute start-3 top-3 rounded-full border border-white/15 bg-[#07111F]/75 px-2.5 py-1 font-mono text-[10px] text-[#F5F7FB] backdrop-blur-md">
                                    {project.number}
                                </span>

                                <span className="absolute bottom-3 end-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F7FB]/20 bg-[#07111F]/75 text-sm text-[#F5F7FB] backdrop-blur-md transition-all duration-300 group-hover:border-[#FF873F] group-hover:bg-[#FF873F] group-hover:text-[#07111F]">
                                    {isArabic ? "↖" : "↗"}
                                </span>
                            </a>

                            {/* Content */}
                            <div className="px-3 pb-3 pt-4">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF873F]">
                                    {project.category[language]}
                                </p>

                                <h3 className="mt-2 break-words text-lg font-semibold tracking-tight text-[#F5F7FB] transition-colors duration-300 group-hover:text-[#AAB7C8]">
                                    {project.title}
                                </h3>

                                <p className="mt-2 text-xs leading-6 text-[#9AA8BA]">
                                    {project.description[language]}
                                </p>

                                {/* Technologies */}
                                <div className="mt-4 flex flex-wrap gap-1.5">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-md border border-[#AAB7C8]/10 bg-[#F5F7FB]/[0.025] px-2 py-1 text-[10px] text-[#AAB7C8]/90 transition-colors group-hover:border-[#FF873F]/20"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#AAB7C8]/10 pt-3">
                                    {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-[#F5F7FB] hover:text-[#FF873F]">{isArabic ? "معاينة الموقع" : "Live Demo"} ↗</a>}
                                    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-[#AAB7C8] hover:text-[#FF873F]">GitHub ↗</a>}
                                    {!project.live && !project.github && <span className="text-xs text-[#AAB7C8]">{isArabic ? "قيد التطوير" : "In progress"}</span>}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
