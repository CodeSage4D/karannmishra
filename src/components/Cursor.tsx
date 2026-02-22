"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const cursorDotOutline = useRef<HTMLDivElement>(null);
  const cursorDot = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorDot.current && cursorDotOutline.current) {
        // Instant movement for small dot
        cursorDot.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;

        // Smooth follower for outline glow
        cursorDotOutline.current.animate(
          {
            transform: `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`,
          },
          { duration: 500, fill: "forwards" }
        );
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.closest("a") ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("button")
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const handleMouseDown = () => {
      setClicked(true);
    };

    const handleMouseUp = () => {
      setClicked(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <>
      <div ref={cursorDot} className="custom-cursor bg-white rounded-full mix-blend-difference pointer-events-none z-50 fixed top-0 left-0" style={{
          width: clicked ? "15px" : "20px",
          height: clicked ? "15px" : "20px",
      }} />
      <div 
        ref={cursorDotOutline} 
        className="custom-cursor-glow rounded-full pointer-events-none z-40 fixed top-0 left-0 border border-cyan-500/30"
        style={{
          width: hovered ? "80px" : "60px",
          height: hovered ? "80px" : "60px",
          backgroundColor: hovered ? "rgba(6, 182, 212, 0.5)" : "rgba(6, 182, 212, 0.3)",
          filter: hovered ? "blur(20px)" : "blur(15px)",
          marginLeft: hovered ? "-40px" : "-30px",
          marginTop: hovered ? "-40px" : "-30px",
        }}
      />
    </>
  );
}
