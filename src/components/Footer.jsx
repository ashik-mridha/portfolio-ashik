"use client";

import Link from "next/link";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="relative w-full bg-[#020617] text-white border-t border-white/10 py-16 overflow-hidden">

            {/* Subtle glow for footer depth */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">

                    {/* Brand / Logo */}
                    <div className="md:col-span-5 flex items-center">
                        <Link href="/" className="group flex items-center gap-2">
                            <span className="text-2xl font-bold text-violet-400 tracking-tight flex items-center gap-1 font-mono">
                                &lt;/&gt; AshikDev
                            </span>
                            <span className="text-xs font-semibold bg-white/5 border border-white/10 text-indigo-400 px-2 py-0.5 rounded-md mt-1 group-hover:bg-indigo-900/20 transition-colors">
                                MernDeveloper
                            </span>
                        </Link>
                    </div>

                    {/* Quick Access Links */}
                    <div className="md:col-span-3 space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-[3px] text-purple-400">
                            Quick Access
                        </h4>
                        <ul className="flex flex-col gap-2.5 text-sm text-gray-400">
                            {[
                                { name: "Home", path: "/" },
                                { name: "About", path: "/about" },
                                { name: "Skills", path: "/skills" },
                                { name: "Contact", path: "#contact" }
                            ].map((item, index) => (
                                <li key={index}>
                                    <Link href={item.path} className="hover:text-lime-400 transition-colors duration-200">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Address / Contact Info */}
                    <div className="md:col-span-4 space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-[3px] text-purple-400">
                            Address
                        </h4>
                        <ul className="flex flex-col gap-3.5 text-sm text-gray-400">
                            <li className="flex items-start gap-2.5">
                                <FaMapMarkerAlt className="text-violet-400 mt-0.5 flex-shrink-0" size={14} />
                                <span>Nilphamari, Rangpur, Bangladesh</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <FaEnvelope className="text-violet-400 flex-shrink-0" size={14} />
                                <a href="mailto:ashikmridha792@gmail.com" className="hover:text-violet-400 transition-colors">
                                    ashikmridha792@gmail.com
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <FaPhoneAlt className="text-violet-400 flex-shrink-0" size={12} />
                                <a href="tel:+8801341468079" className="hover:text-violet-400 transition-colors">
                                    +88013 4146 8079
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright Line */}
                <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p>© {new Date().getFullYear()} AshikDev. All rights reserved.</p>
                    <p className="text-[10px] text-gray-600">Designed with passion</p>
                </div>
            </div>
        </footer>
    );
}