"use client";

import { useEffect, useState } from "react";

export default function MouseGlow() {
    const [position, setPosition] = useState({
        x: 0,
        y: 0,
    });

    useEffect(() => {
        const handleMove = (e) => {
            setPosition({
                x: e.clientX,
                y: e.clientY,
            });
        };

        window.addEventListener("mousemove", handleMove);

        return () =>
            window.removeEventListener(
                "mousemove",
                handleMove
            );
    }, []);

    return (
        <div
            className="pointer-events-none fixed inset-0 z-[1]"
            style={{
                background: `
          radial-gradient(
            400px circle at ${position.x}px ${position.y}px,
            rgba(88,80,255,.18),
            transparent 40%
          )
        `,
            }}
        />
    );
}