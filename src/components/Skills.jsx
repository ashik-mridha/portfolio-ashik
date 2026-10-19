
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    FaReact,
    FaNodeJs,
    FaCode,
} from "react-icons/fa";

import {
    SiNextdotjs,
    SiTailwindcss,
    SiJavascript,
    SiMongodb,
    SiFirebase,
    SiExpress,
} from "react-icons/si";

const skills = [
    {
        icon: FaReact,
        title: "React",
        color: "from-cyan-500/20 to-blue-500/10",
        border: "border-cyan-400/30",
        iconColor: "text-cyan-400",
    },
    {
        icon: SiNextdotjs,
        title: "Next.js",
        color: "from-slate-400/15 to-white/5",
        border: "border-white/20",
        iconColor: "text-white",
    },
    {
        icon: SiJavascript,
        title: "JavaScript",
        color: "from-yellow-500/20 to-orange-500/10",
        border: "border-yellow-400/30",
        iconColor: "text-yellow-400",
    },
    {
        icon: SiTailwindcss,
        title: "Tailwind CSS",
        color: "from-sky-500/20 to-cyan-500/10",
        border: "border-sky-400/30",
        iconColor: "text-sky-400",
    },
    {
        icon: FaNodeJs,
        title: "Node.js",
        color: "from-green-500/20 to-emerald-500/10",
        border: "border-green-400/30",
        iconColor: "text-green-400",
    },
    {
        icon: SiExpress,
        title: "Express.js",
        color: "from-violet-500/20 to-purple-500/10",
        border: "border-violet-400/30",
        iconColor: "text-violet-400",
    },
    {
        icon: SiMongodb,
        title: "MongoDB",
        color: "from-lime-500/20 to-green-500/10",
        border: "border-lime-400/30",
        iconColor: "text-lime-400",
    },
    {
        icon: SiFirebase,
        title: "Firebase",
        color: "from-orange-500/20 to-yellow-500/10",
        border: "border-orange-400/30",
        iconColor: "text-orange-400",
    },
];

export default function Skills() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="relative isolate flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#020617] py-20 text-white sm:py-24"
        >
            {/* Background pattern */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16]"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(129,140,248,.7) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                }}
            />

            {/* Ambient glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-20 -z-10 h-64 w-64 rounded-full bg-indigo-600/15 blur-[100px] sm:h-96 sm:w-96"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-64 w-64 rounded-full bg-violet-600/15 blur-[100px] sm:h-96 sm:w-96"
            />

            <div className="container relative z-10 mx-auto w-full px-4 sm:px-6 lg:px-8">
                {/* Section heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
                    <motion.div
                        initial={
                            shouldReduceMotion
                                ? false
                                : { opacity: 0, y: 12 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/[0.07] px-4 py-2"
                    >
                        <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.8)]" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-300 sm:text-xs sm:tracking-[0.3em]">
                            Technical Skills
                        </span>
                    </motion.div>

                    <h2 className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        My Tech{" "}
                        <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                            Stack
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
                        Technologies and tools I use to build modern,
                        responsive, and scalable web applications.
                    </p>
                </div>

                {/* Responsive orbit */}
                <div className="flex w-full justify-center">
                    <div className="relative aspect-square w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[560px]">
                        {/* Orbit rings */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-[14%] rounded-full border border-indigo-400/10"
                        />

                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-[27%] rounded-full border border-violet-400/10"
                        />

                        {/* Rotating orbit */}
                        <motion.div
                            animate={
                                shouldReduceMotion ? {} : { rotate: 360 }
                            }
                            transition={{
                                duration: 45,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="absolute inset-0"
                        >
                            {skills.map((skill, index) => {
                                const angle =
                                    (index / skills.length) * 2 * Math.PI;

                                // Percentage positioning scales with the
                                // orbit container at every breakpoint.
                                const position = 50;
                                const radius = 36;

                                const left =
                                    position + radius * Math.cos(angle);
                                const top =
                                    position + radius * Math.sin(angle);

                                const Icon = skill.icon;

                                return (
                                    <div
                                        key={skill.title}
                                        className="absolute"
                                        style={{
                                            left: `${left}%`,
                                            top: `${top}%`,
                                            transform: "translate(-50%, -50%)",
                                        }}
                                    >
                                        {/* Counter-rotate the cards */}
                                        <motion.div
                                            animate={
                                                shouldReduceMotion
                                                    ? {}
                                                    : { rotate: -360 }
                                            }
                                            transition={{
                                                duration: 45,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                        >
                                            <motion.div
                                                whileHover={
                                                    shouldReduceMotion
                                                        ? {}
                                                        : {
                                                            scale: 1.08,
                                                            y: -4,
                                                        }
                                                }
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 300,
                                                    damping: 20,
                                                }}
                                                className={`group flex w-[66px] flex-col items-center justify-center gap-1.5 rounded-xl border bg-gradient-to-br px-1 py-2.5 shadow-lg shadow-black/20 backdrop-blur-xl transition-colors duration-300 sm:w-[96px] sm:gap-2 sm:rounded-2xl sm:px-3 sm:py-4 lg:w-[112px] ${skill.color} ${skill.border}`}
                                            >
                                                <div
                                                    className={`text-xl transition-transform duration-300 group-hover:scale-110 sm:text-3xl ${skill.iconColor}`}
                                                >
                                                    <Icon aria-hidden="true" />
                                                </div>

                                                <span className="whitespace-nowrap text-[9px] font-semibold tracking-tight text-slate-200 sm:text-xs sm:tracking-wide">
                                                    {skill.title}
                                                </span>
                                            </motion.div>
                                        </motion.div>
                                    </div>
                                );
                            })}
                        </motion.div>

                        {/* Center profile */}
                        <motion.div
                            animate={
                                shouldReduceMotion
                                    ? {}
                                    : { scale: [1, 1.035, 1] }
                            }
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute left-1/2 top-1/2 z-20 flex h-[82px] w-[82px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-indigo-500 via-violet-600 to-purple-700 p-2 text-center shadow-[0_0_35px_rgba(139,92,246,0.25)] sm:h-36 sm:w-36 sm:p-3 sm:shadow-[0_0_55px_rgba(139,92,246,0.3)] lg:h-44 lg:w-44"
                        >
                            <div className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg border border-white/20 bg-white/10 sm:mb-3 sm:h-10 sm:w-10 sm:rounded-xl">
                                <FaCode className="text-xs text-white sm:text-xl" />
                            </div>

                            <h3 className="text-[10px] font-bold tracking-tight text-white sm:text-base lg:text-lg">
                                Ashik Mirdha
                            </h3>

                            <p className="mt-1 text-[7px] font-medium uppercase tracking-[0.12em] text-indigo-100 sm:text-[10px] sm:tracking-[0.16em]">
                                Frontend Developer
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom caption */}
                <p className="mt-8 text-center text-xs tracking-wide text-slate-500 sm:mt-10 sm:text-sm">
                    <span className="text-indigo-400">●</span>{" "}
                    Learning, building & improving every day
                </p>
            </div>
        </motion.section>
    );
}
