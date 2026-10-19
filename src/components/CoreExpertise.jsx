"use client";

import { motion } from "framer-motion";
import {
    HiOutlineCode,
    HiOutlineServer,
    HiOutlineDatabase,
    HiOutlineCloud,
    HiOutlineArrowRight
} from "react-icons/hi";

const expertise = [
    {
        id: "01",
        icon: <HiOutlineCode size={28} />,
        title: "Frontend Development",
        description:
            "Building responsive, scalable and modern user interfaces using React.js, Next.js and Tailwind CSS.",
    },

    {
        id: "02",
        icon: <HiOutlineServer size={28} />,
        title: "Backend Integration",
        description:
            "Creating APIs and handling server-side logic with Node.js and Express.js.",
    },

    {
        id: "03",
        icon: <HiOutlineDatabase size={28} />,
        title: "Database & Authentication",
        description:
            "Managing MongoDB databases and implementing secure authentication systems with Firebase.",
    },

    {
        id: "04",
        icon: <HiOutlineCloud size={28} />,
        title: "Deployment & Tools",
        description:
            "Deploying applications using Vercel and Netlify while managing workflow with Git & GitHub.",
    },
];

export default function CoreExpertise() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-[#020617] text-white py-24">

            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(120,120,255,.4) 1px, transparent 1px)",
                    backgroundSize: "22px 22px",
                }}
            />

            {/* Glow */}

            <div className="absolute left-20 top-40 w-72 h-72 bg-blue-500/20 blur-[140px]" />

            <div className="container mx-auto px-6 lg:px-16 relative z-10">

                {/* heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                        duration: .8
                    }}
                    className="text-center mb-20"
                >

                    <p className="uppercase tracking-[7px] text-blue-400 text-sm mb-4">

                        What I Bring

                    </p>

                    <h2 className="text-4xl lg:text-6xl font-bold">

                        Core Expertise

                    </h2>

                    <p className="max-w-2xl mx-auto mt-6 text-gray-400 leading-8">

                        From frontend interfaces to backend integration —
                        I build responsive and scalable web applications
                        focused on performance and user experience.

                    </p>

                </motion.div>

                {/* cards */}

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

                    {expertise.map((item, index) => (

                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                delay: index * .2,
                                duration: .6
                            }}
                            whileHover={{
                                y: -12,
                                scale: 1.03
                            }}
                            className="group p-7 rounded-[30px]
              bg-gradient-to-b
              from-[#091127]
              to-[#08101f]
              border border-white/10
              backdrop-blur-xl
              relative overflow-hidden"
                        >

                            {/* hover glow */}

                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-blue-500/10 blur-3xl" />

                            <div className="flex justify-between items-center">

                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex justify-center items-center text-blue-400">

                                    {item.icon}

                                </div>

                                <span className="text-gray-500 font-bold">

                                    {item.id}

                                </span>

                            </div>

                            <h3 className="mt-8 text-xl font-bold">

                                {item.title}

                            </h3>

                            <p className="mt-4 text-gray-400 leading-7">

                                {item.description}

                            </p>

                            <button
                                className="mt-8 w-full px-4 py-4 rounded-2xl
                bg-white/5 border border-white/10
                flex justify-between items-center
                uppercase tracking-[3px]
                text-sm"
                            >

                                View Capabilities

                                <HiOutlineArrowRight />

                            </button>

                        </motion.div>

                    ))}

                </div>

            </div>
        </section>
    );
}