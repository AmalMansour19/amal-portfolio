
import { useState } from "react";
import SectionHeading from "../Components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";

import eventoraImage from "../assets/eventora.png";
import storeImage from "../assets/store.png";
import dashboardImage from "../assets/dashboard.png";
import tastecraftImage from "../assets/tastecraft.png";
import househavenImage from "../assets/househaven.png";
import shopImage from "../assets/shop.png";

const filters = [
    { id: "all", en: "All", ar: "الكل" },
    { id: "frontend", en: "Frontend", ar: "فرونت إند" },
    { id: "backend", en: "Backend", ar: "باك إند" },
    { id: "fullstack", en: "Full Stack", ar: "Full Stack" },
];

const projectGroups = [
    {
        id: "frontend",
        title: { en: "Frontend", ar: "Frontend" },
        projects: [
            {
                title: "Eventora",
                tech: "React · React Router · Axios",
                image: eventoraImage,
                live: "https://eventora-event-platform.vercel.app/",
                github: "https://github.com/AmalMansour19/eventora-event-platform",
            },
            {
                title: "E-Commerce Store",
                tech: "React · JavaScript · Vite",
                image: storeImage,
                live: "https://ecommerce-store-tawny-eight.vercel.app/",
                github: "https://github.com/AmalMansour19/Ecommerce-Store",
            },
            {
                title: "Admin Dashboard",
                tech: "React · Tailwind · REST APIs",
                image: dashboardImage,
                live: "https://koda-store-dashboard.vercel.app/",
                github: "https://github.com/AmalMansour19/Dashboard",
            },
            {
                title: "TasteCraft",
                tech: "JavaScript · HTML · Tailwind",
                image: tastecraftImage,
                live: "https://amalmansour19.github.io/TasteCraft/",
            },
            {
                title: "House Heaven",
                tech: "React · Bootstrap · Framer Motion",
                image: househavenImage,
                live: "https://amalmansour19.github.io/project3/",
            },
            {
                title: "Store",
                tech: "HTML · CSS",
                image: shopImage,
                live: "https://amalmansour19.github.io/project2/",
            },
        ],
    },
    {
        id: "backend",
        title: { en: "Backend", ar: "Backend" },
        projects: [
            {
                title: "E-Commerce Backend API",
                tech: "Node.js · Express · MongoDB · JWT",
                label: "API",
                github: "https://github.com/AmalMansour19/e-commerce-backend",
            },
        ],
    },
    {
        id: "fullstack",
        title: { en: "Full Stack", ar: "Full Stack" },
        projects: [
            {
                title: "WASLA",
                tech: "React · Vite · Tailwind CSS",
                label: "W",
                live: "https://wasla-tourism-platform.vercel.app/",
                github: "https://github.com/AmalMansour19/WASLA",
            },
            {
                title: "FIXFLOW",
                tech: "React · TypeScript · Node.js · MongoDB",
                label: "F",
                status: { en: "In Progress", ar: "قيد التطوير" },
            },
        ],
    },
];

function ProjectCard({ project, isArabic }) {
    return (
        <article className="group w-[260px] shrink-0 snap-start overflow-hidden rounded-xl border border-white/10 bg-[#0D1C30] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF873F]/50 sm:w-[280px] lg:w-auto">
            <div className="aspect-[16/10] overflow-hidden bg-[#14253B]">
                {project.image ? (
                    <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#14253B] to-[#07111F]">
                        <span className="font-mono text-5xl font-bold text-[#FF873F]/80">
                            {project.label}
                        </span>
                    </div>
                )}
            </div>

            <div className="p-4">
                <h4 className="text-base font-semibold text-[#F5F7FB]">
                    {project.title}
                </h4>

                <p className="mt-2 text-xs text-[#9AA8BA]">
                    {project.tech}
                </p>

                <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-3">
                    {project.live && (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-medium text-[#F5F7FB] transition hover:text-[#FF873F]"
                        >
                            {isArabic ? "معاينة المشروع ↗" : "Live Demo ↗"}
                        </a>
                    )}

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-medium text-[#AAB7C8] transition hover:text-[#FF873F]"
                        >
                            GitHub ↗
                        </a>
                    )}

                    {project.status && (
                        <span className="text-xs text-[#FF873F]">
                            {project.status[isArabic ? "ar" : "en"]}
                        </span>
                    )}

                    
                </div>
            </div>
        </article>
    );
}

function Projects() {
    const { isArabic } = useLanguage();
    const [activeFilter, setActiveFilter] = useState("all");

    const visibleGroups =
        activeFilter === "all"
            ? projectGroups
            : projectGroups.filter((group) => group.id === activeFilter);

    return (
        <section
            id="work"
            dir={isArabic ? "rtl" : "ltr"}
            className="overflow-hidden bg-[#07111F] px-5 py-8 text-[#F5F7FB] sm:px-5 lg:px-8 lg:py-10"
        >
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    title={isArabic ? "المشاريع" : "Projects"}
                />

                <div className="flex flex-wrap gap-2">
                    {filters.map((filter) => {
                        const isActive = activeFilter === filter.id;

                        return (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`rounded-full border px-5 py-2 text-xs font-medium transition-all duration-300 ${isActive
                                        ? "border-[#FF873F] bg-[#FF873F] text-[#07111F]"
                                        : "border-white/10 text-[#AAB7C8] hover:border-[#FF873F]/50 hover:text-white"
                                    }`}
                            >
                                {isArabic ? filter.ar : filter.en}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-5 space-y-7">
                    {visibleGroups.map((group) => (
                        <div key={group.id}>
                            {activeFilter === "all" && (
                                <h3 className="mb-3 text-base font-semibold text-[#F5F7FB]">
                                    {group.title[isArabic ? "ar" : "en"]}
                                    <span className="ms-1 text-[#FF873F]">.</span>
                                </h3>
                            )}

                            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden pb-3 scrollbar-hide lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:pb-0">
                                {group.projects.map((project) => (
                                    <ProjectCard
                                        key={project.title}
                                        project={project}
                                        isArabic={isArabic}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
