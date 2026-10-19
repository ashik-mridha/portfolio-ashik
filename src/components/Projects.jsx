
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaArrowRight,
} from "react-icons/fa";

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 15,
        },
    },
};

const skeletonCards = Array.from({ length: 6 });

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isCanceled = false;

        fetch("/projects.json")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to load project data");
                }

                return res.json();
            })
            .then((data) => {
                if (!isCanceled) {
                    setProjects(Array.isArray(data) ? data : []);
                    setError(null);
                }
            })
            .catch((fetchError) => {
                if (!isCanceled) {
                    console.error(
                        "Failed to load projects.json",
                        fetchError
                    );

                    setError(
                        fetchError.message || "Unable to load projects."
                    );
                }
            })
            .finally(() => {
                if (!isCanceled) {
                    setIsLoading(false);
                }
            });

        return () => {
            isCanceled = true;
        };
    }, []);

    return (
        <section className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#020617] py-20 text-white sm:py-24">

            {/* Background Dots */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(100,100,255,.4) 1px,transparent 1px)",
                    backgroundSize: "22px 22px",
                }}
            />

            {/* Ambient Background Glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[-10%] top-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1/4 left-[-10%] h-80 w-80 rounded-full bg-purple-500/10 blur-[120px]"
            />

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:mb-16 md:flex-row md:items-end">

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[5px] text-purple-400 sm:text-sm sm:tracking-[6px]">
                            My Portfolio
                        </p>

                        <h2 className="mt-3 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-3xl font-bold text-transparent sm:text-5xl">
                            Recent Projects
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
                            Explore my latest projects, featuring modern
                            technologies, creative solutions, and
                            user-focused experiences.
                        </p>
                    </div>

                    <motion.a
                        href="/#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
                    >
                        Contact Me
                        <FaArrowRight size={13} />
                    </motion.a>

                </div>

                {/* Responsive Projects Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
                >

                    {/* Loading Skeleton */}
                    {isLoading ? (
                        skeletonCards.map((_, index) => (
                            <motion.div
                                key={index}
                                variants={cardVariants}
                                className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-4 backdrop-blur-xl sm:p-5"
                            >
                                <div className="animate-pulse space-y-4">
                                    <div className="aspect-[16/10] rounded-2xl bg-slate-900/70" />

                                    <div className="h-5 w-2/3 rounded-full bg-slate-900/70" />

                                    <div className="h-4 w-1/2 rounded-full bg-slate-900/70" />

                                    <div className="flex flex-wrap gap-3">
                                        <span className="block h-7 w-20 rounded-full bg-slate-900/70" />
                                        <span className="block h-7 w-24 rounded-full bg-slate-900/70" />
                                    </div>

                                    <div className="h-10 rounded-full bg-slate-900/70" />
                                </div>
                            </motion.div>
                        ))
                    ) : error ? (

                        /* Error State */
                        <div className="col-span-full rounded-3xl border border-rose-500/20 bg-slate-950/80 p-8 text-center text-rose-300 sm:p-10">
                            <p className="text-lg font-semibold">
                                Unable to load projects
                            </p>

                            <p className="mt-2 text-sm text-rose-300/80">
                                {error}
                            </p>
                        </div>

                    ) : projects.length === 0 ? (

                        /* Empty State */
                        <div className="col-span-full rounded-3xl border border-white/10 bg-slate-950/70 p-8 text-center text-gray-300 sm:p-10">
                            No projects available right now.
                        </div>

                    ) : (

                        /* Project Cards */
                        projects.map((project) => (
                            <motion.article
                                key={project.id}
                                variants={cardVariants}
                                whileHover={{ y: -5 }}
                                className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border bg-gradient-to-br p-4 backdrop-blur-xl transition-all duration-300 sm:p-5 ${project.color || "from-slate-900 to-slate-950"} ${project.border || "border-white/10"}`}
                            >

                                {/* Hover Glow */}
                                <div
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute inset-0 rounded-3xl opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${project.glow || "bg-indigo-500/10"}`}
                                />

                                {/* Project Image */}
                                <div className="relative z-10 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/5 bg-slate-900">

                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc(50vw - 48px), (max-width: 1279px) calc(33.33vw - 40px), 400px"
                                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                                    />

                                    {/* Image Overlay Links */}
                                    <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 bg-slate-950/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">

                                        {project.githubLink && (
                                            <a
                                                href={project.githubLink}
                                                target="_blank"
                                                rel="noreferrer noopener"
                                                aria-label={`View ${project.title} source code`}
                                                className="rounded-full border border-white/10 bg-slate-900/90 p-3 text-white shadow-lg transition-colors duration-300 hover:bg-purple-600"
                                            >
                                                <FaGithub size={18} />
                                            </a>
                                        )}

                                        {project.liveLink && (
                                            <a
                                                href={project.liveLink}
                                                target="_blank"
                                                rel="noreferrer noopener"
                                                aria-label={`Open ${project.title} live demo`}
                                                className="rounded-full border border-white/10 bg-slate-900/90 p-3 text-white shadow-lg transition-colors duration-300 hover:bg-indigo-600"
                                            >
                                                <FaExternalLinkAlt size={16} />
                                            </a>
                                        )}

                                    </div>
                                </div>

                                {/* Project Information */}
                                <div className="relative z-10 mt-5 flex grow flex-col">

                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-400 sm:text-xs">
                                        {project.subtitle}
                                    </span>

                                    <h3 className="mt-2 break-words text-xl font-bold text-white transition-colors duration-300 group-hover:text-purple-300 sm:text-2xl">
                                        {project.title}
                                    </h3>

                                    {/* Optional Description */}
                                    {project.description && (
                                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-400">
                                            {project.description}
                                        </p>
                                    )}

                                    {/* Technology Tags */}
                                    <div className="mb-5 mt-4 flex flex-wrap gap-2">
                                        {(project.tags || []).map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full border border-white/5 bg-slate-950/60 px-3 py-1 text-[10px] font-medium text-gray-300 backdrop-blur-md sm:text-xs"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-4">

                                        <div className="flex flex-wrap gap-2">

                                            {project.githubLink && (
                                                <a
                                                    href={project.githubLink}
                                                    target="_blank"
                                                    rel="noreferrer noopener"
                                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-3 py-2.5 text-xs font-semibold text-gray-200 transition-colors hover:bg-slate-900"
                                                >
                                                    <FaGithub size={14} />
                                                    GitHub
                                                </a>
                                            )}

                                            {project.liveLink && (
                                                <a
                                                    href={project.liveLink}
                                                    target="_blank"
                                                    rel="noreferrer noopener"
                                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-3 py-2.5 text-xs font-semibold text-gray-200 transition-colors hover:bg-slate-900"
                                                >
                                                    <FaExternalLinkAlt size={12} />
                                                    Live Demo
                                                </a>
                                            )}

                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))
                    )}

                </motion.div>
            </div>
        </section>
    );
}
