"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaLinkedinIn, FaArrowRight } from "react-icons/fa";
import { HiOutlineBriefcase } from "react-icons/hi";
export default function About() {
    const tags = [
        "Frontend Web Developer",
        "React & Next.js Specialist",
        "MERN Stack Developer",
    ];

    const fadeUp = {
        hidden: {
            opacity: 0,
            y: 40,
        },
        visible: (i = 1) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * .15,
                duration: .8,
            },
        }),
    };

    return (
        <section className="relative overflow-hidden min-h-screen bg-[#060814] text-white w-full">

            {/* Dotted BG */}

            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(120,120,255,.5) 1px, transparent 1px)",
                    backgroundSize: "22px 22px",
                }}
            />

            {/* Animated glow */}

            <motion.div
                animate={{
                    x: [0, 50, 0],
                    y: [0, -50, 0]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity
                }}
                className="absolute top-40 right-[20%] w-32 h-32 rounded-full bg-purple-500 blur-[120px]"
            />

            <motion.div
                animate={{
                    x: [0, -40, 0],
                    y: [0, 50, 0]
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity
                }}
                className="absolute bottom-32 left-20 w-32 h-32 rounded-full bg-cyan-500 blur-[120px]"
            />

            <div className="container mx-auto px-5 lg:px-20 py-16 relative z-10">

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* LEFT */}

                    <div className="order-2 lg:order-1 text-center lg:text-left">

                        <motion.h2
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                            custom={1}
                            className="uppercase tracking-[5px] text-blue-300 text-xl sm:text-3xl mb-4"
                        >
                            Hello, I'm
                        </motion.h2>

                        <motion.h1
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                            custom={2}
                            className="font-black leading-none"
                        >
                            <span className="block text-5xl sm:text-7xl lg:text-8xl">
                                ASHIK
                            </span>

                            <span className="block text-violet-400 text-5xl sm:text-7xl lg:text-8xl">
                                MRIDHA
                            </span>

                        </motion.h1>

                        <motion.h3
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                            custom={3}
                            className="italic mt-6 text-xl lg:text-3xl text-gray-300"
                        >
                            Strategy. Execution. Growth.
                        </motion.h3>

                        {/* Tags */}

                        <motion.div
                            className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8"
                        >

                            {tags.map((tag, index) => (

                                <motion.div
                                    key={tag}
                                    initial={{ opacity: 0, y: 25, scale: 0.95 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        delay: index * .1,
                                        duration: 0.5
                                    }}
                                    whileHover={{
                                        scale: 1.1,
                                        y: -5
                                    }}
                                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl cursor-pointer"
                                >
                                    {tag}
                                </motion.div>

                            ))}

                        </motion.div>

                        <motion.p
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                            custom={4}
                            className="mt-8 text-gray-300 leading-8 max-w-xl mx-auto lg:mx-0"
                        >
                            Frontend Web Developer proficient in React, Next.js, Node.js, and Tailwind CSS. Passionate about building responsive, high-performance web applications and eager to contribute innovative solutions to a dynamic team.
                        </motion.p>

                        {/* Buttons */}

                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                            custom={5}
                            className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-10"
                        >

                            <motion.button
                                whileHover={{
                                    scale: 1.05
                                }}
                                whileTap={{
                                    scale: .95
                                }}
                                className="px-8 py-4 rounded-full bg-white text-black font-semibold flex items-center justify-center gap-3"
                            >
                                Let's Connect
                                <FaArrowRight />
                            </motion.button>

                            <motion.button
                                whileHover={{
                                    scale: 1.05
                                }}
                                whileTap={{
                                    scale: .95
                                }}
                                className="px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center gap-3"
                            >
                                <FaLinkedinIn />
                                LinkedIn
                            </motion.button>

                        </motion.div>

                    </div>

                    {/* RIGHT */}

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                            duration: 1
                        }}
                        className="order-1 lg:order-2 flex justify-center"
                    >

                        <div className="relative">

                            <motion.div
                                animate={{
                                    y: [0, -15, 0]
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity
                                }}
                                className="absolute inset-0 rounded-full bg-violet-500 blur-[60px] opacity-30"
                            />

                            <motion.div
                                animate={{
                                    y: [0, -20, 0]
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity
                                }}
                                className="w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[430px] lg:h-[430px] rounded-full border-[8px] border-violet-400 overflow-hidden relative"
                            >

                                <div className="absolute inset-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500" />

                                <Image
                                    src="https://lh3.googleusercontent.com/a/ACg8ocKWcKrg38LTV7q06m5B-knt4-e14LZ3Rh8n4aRizqVr3eJVMxkN4bRqTodx0JNqP2KiKXzLO3LH7aJ5CyeIoLsCF_SmnxU=s288-c-no"
                                    alt="Ashik"
                                    width={400}
                                    height={400}
                                    className="w-full h-full object-cover relative z-10"
                                />

                            </motion.div>

                            {/* Floating card */}

                            <motion.div
                                animate={{
                                    y: [0, -10, 0]
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity
                                }}
                                className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[300px] bg-[#081122]/80 backdrop-blur-xl rounded-3xl border border-white/10 p-4"
                            >

                                <div className="flex items-center gap-4">

                                    <div className="w-12 h-12 rounded-xl bg-cyan-500 flex items-center justify-center">
                                        <HiOutlineBriefcase />
                                    </div>

                                    <div>

                                        <p className="text-xs uppercase text-gray-400">
                                            Current Role
                                        </p>

                                        <h3 className="font-semibold">
                                            MERN Stack Developer
                                        </h3>

                                    </div>

                                </div>

                            </motion.div>

                        </div>

                    </motion.div>

                </div>

            </div>

            {/* Scroll indicator */}

            <motion.div
                animate={{
                    y: [0, 10, 0]
                }}
                transition={{
                    repeat: Infinity,
                    duration: 1.5
                }}
                className="hidden lg:block absolute bottom-6 left-1/2 -translate-x-1/2 text-center"
            >
                <p className="uppercase text-xs tracking-[4px] text-gray-400">
                    Explore
                </p>

                ↓
            </motion.div>

        </section>
    );
}