
"use client";

import { useState } from "react";
import Link from "next/link";

// Replace this with your actual Google Drive CV file ID.
const CV_FILE_ID = "1oeZhl2SdqaX0vLS2CZeXYSumpgBwNnpR";

const CV_LINK = `https://drive.google.com/file/d/${CV_FILE_ID}/view`;

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#projects" },
        { label: "Contact", href: "#contact" },
    ];

    const handleScroll = (e, href) => {
        e.preventDefault();
        setIsMenuOpen(false);

        if (href === "#home") {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
            return;
        }

        const targetId = href.replace("#", "");
        const elem = document.getElementById(targetId);

        if (elem) {
            elem.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <nav
            className="
                sticky top-4 z-50
                mx-auto w-[95%]
                rounded-3xl
                border border-white/10
                bg-slate-950/80
                shadow-lg shadow-black/20
                backdrop-blur-xl
                transition-all duration-300
            "
        >
            <header className="flex min-h-20 items-center justify-between gap-3 px-4 sm:px-6">

                {/* Logo */}
                <Link
                    href="/"
                    onClick={(e) => handleScroll(e, "#home")}
                    className="group flex min-w-0 items-center gap-3"
                >
                    <div
                        className="
                            shrink-0 rounded-xl
                            bg-gradient-to-r from-indigo-600 to-violet-600
                            p-2.5 sm:p-3
                            transition-all duration-300
                            group-hover:rotate-6 group-hover:scale-105
                        "
                    >
                        <span className="text-xl font-bold text-white sm:text-2xl">
                            A
                        </span>
                    </div>

                    <div className="min-w-0">
                        <h1 className="whitespace-nowrap text-lg font-bold sm:text-2xl">
                            <span className="text-indigo-400">Ashik</span>{" "}
                            <span className="text-violet-400">Mridha</span>
                        </h1>

                        <p className="truncate text-[10px] text-gray-400 sm:text-xs">
                            Junior Frontend Developer
                        </p>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden items-center gap-5 lg:flex xl:gap-8">

                    <ul className="flex items-center gap-5 xl:gap-8">
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    onClick={(e) =>
                                        handleScroll(e, item.href)
                                    }
                                    className="
                                        relative text-sm text-gray-300
                                        transition-colors duration-300
                                        hover:text-white
                                        after:absolute after:-bottom-2 after:left-0
                                        after:h-0.5 after:w-0
                                        after:bg-gradient-to-r
                                        after:from-indigo-500 after:to-violet-500
                                        after:transition-all after:duration-300
                                        hover:after:w-full
                                    "
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="h-6 w-px bg-white/15" />

                    {/* Desktop CV Button */}
                    <a
                        href={CV_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            inline-flex shrink-0 items-center justify-center
                            rounded-xl
                            bg-gradient-to-r from-indigo-600 to-violet-600
                            px-5 py-3
                            text-sm font-semibold text-white
                            shadow-lg shadow-indigo-500/10
                            transition-all duration-300
                            hover:scale-105
                            hover:shadow-[0_0_25px_rgba(99,102,241,0.4)]
                            active:scale-95
                        "
                    >
                        Download CV
                    </a>
                </div>

                {/* Mobile / Tablet Menu Button */}
                <button
                    type="button"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="
                        flex h-11 w-11 shrink-0 items-center justify-center
                        rounded-xl border border-white/10
                        bg-white/5 transition-colors
                        hover:bg-white/10 lg:hidden
                    "
                >
                    <div className="space-y-1.5">
                        <span
                            className={`block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${isMenuOpen
                                    ? "translate-y-2 rotate-45"
                                    : ""
                                }`}
                        />

                        <span
                            className={`block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""
                                }`}
                        />

                        <span
                            className={`block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${isMenuOpen
                                    ? "-translate-y-2 -rotate-45"
                                    : ""
                                }`}
                        />
                    </div>
                </button>
            </header>

            {/* Mobile / Tablet Menu */}
            <div
                className={`
                    overflow-hidden transition-all duration-300 ease-in-out lg:hidden
                    ${isMenuOpen
                        ? "max-h-[500px] border-t border-white/10 opacity-100"
                        : "max-h-0 border-t border-transparent opacity-0"
                    }
                `}
            >
                <div className="px-5 pb-5 pt-5 sm:px-6">
                    <ul className="space-y-1">
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    onClick={(e) =>
                                        handleScroll(e, item.href)
                                    }
                                    className="
                                        block rounded-xl px-4 py-3
                                        text-sm font-medium text-gray-300
                                        transition-all duration-200
                                        hover:translate-x-1
                                        hover:bg-white/5 hover:text-white
                                    "
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Mobile / Tablet CV Button */}
                    <a
                        href={CV_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            mt-4 flex w-full items-center justify-center
                            rounded-xl
                            bg-gradient-to-r from-indigo-600 to-violet-600
                            px-4 py-3.5
                            text-sm font-semibold text-white
                            shadow-lg shadow-indigo-500/10
                            transition-all duration-300
                            hover:shadow-[0_0_25px_rgba(99,102,241,0.4)]
                            active:scale-[0.98]
                        "
                    >
                        Download CV
                    </a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
