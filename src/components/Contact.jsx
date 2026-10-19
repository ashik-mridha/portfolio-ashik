"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaFacebookF, FaLinkedinIn, FaWhatsapp, } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
    };
    return (
        <section className="relative overflow-hidden min-h-screen w-full bg-[#020617] text-white py-24 flex flex-col justify-center">

            {/* Background Dots */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: "radial-gradient(rgba(100,100,255,.4) 1px,transparent 1px)",
                    backgroundSize: "22px 22px",
                }}
            />

            {/* Ambient Background Glows */}
            <div className="absolute top-1/3 left-[-10%] w-96 h-96 bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/3 right-[-10%] w-96 h-96 bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-6xl">

                {/* Heading */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl sm:text-5xl font-bold tracking-tight text-indigo-300 drop-shadow-[0_0_15px_rgba(163,230,53,0.2)]"
                    >
                        Contact Me
                    </motion.h2>
                </div>

                {/* Main Content Box */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-slate-950/40 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 sm:p-12 shadow-2xl"
                >

                    {/* Left Column: Info */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
                        <div>
                            <span className="text-xs uppercase tracking-[4px] text-purple-400 font-semibold block mb-3">
                                Get In Touch
                            </span>
                            <h3 className="text-3xl sm:text-4xl font-bold leading-tight">
                                <span className="text-indigo-400">Let`s Talk</span> About More
                            </h3>
                            <p className="text-gray-400 mt-5 text-sm sm:text-base leading-relaxed">
                                Have questions or want to collaborate? Feel free to reach out! Whether you have a project idea, feedback, or just want to say hello, I`d love to hear from you. Let`s connect and create something amazing together!
                            </p>
                        </div>

                        {/* Contact Details */}
                        <div className="space-y-6">
                            <div>
                                <h4 className="text-lg font-semibold tracking-wide text-gray-200 mb-2">Find Me Here:</h4>
                                <p className="text-gray-400 text-sm sm:text-base">
                                    Email: <a href="mailto:ashikmridha792@gmail.com" className="hover:text-indigo-400 transition-colors">ashikmridha792@gmail.com</a>
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="text-gray-400 text-sm font-medium">whatsapp:</span>
                                <motion.a
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    href="https://wa.me/8801645072790"
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r
                            from-indigo-600
                            to-violet-600 hover:bg-blue-400 text-white font-bold text-xs rounded-lg shadow-[0_0_15px_rgba(132,204,22,0.4)] transition-colors"
                                >
                                    <FaWhatsapp size={14} /> send message
                                </motion.a>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-[2px] text-gray-400 mb-4">Or Social:</h4>
                            <div className="flex gap-4">
                                {[
                                    { icon: <FaGithub size={18} />, link: "https://github.com/ashikmridha793" },
                                    { icon: <FaFacebookF size={16} />, link: "https://www.facebook.com/md.ashik.mirdha.2024" },
                                    { icon: <FaLinkedinIn size={18} />, link: "https://www.linkedin.com/in/ashik-mridha-793" }
                                ].map((social, i) => (
                                    <motion.a
                                        key={i}
                                        whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.1)", borderColor: "rgba(163,230,53,0.6)", color: "#a3e635" }}
                                        href={social.link}
                                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 transition-colors duration-300"
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-semibold text-gray-400 tracking-wider">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="write your full name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-semibold text-gray-400 tracking-wider">Email</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="your Valid Email Address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-semibold text-gray-400 tracking-wider">Your Message</label>
                            <textarea
                                rows={6}
                                required
                                placeholder="Write Your Message"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
                            />
                        </div>

                        <div className="mt-2">
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                type="submit"
                                className="px-8 py-3 bg-gradient-to-r
                            from-indigo-600
                            to-violet-600 text-white font-bold text-sm rounded-xl shadow-[0_0_20px_rgba(132,204,22,0.3)] transition-colors"
                            >
                                Send
                            </motion.button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}