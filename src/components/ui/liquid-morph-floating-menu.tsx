"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export interface MenuItem {
  label: string;
  onClick?: () => void;
}

interface FloatingMenuProps {
  items?: MenuItem[];
  accentColor?: string;
  accentBorderColor?: string;
  surfaceColor?: string;
  menuLabel?: string;
}

function MenuButton({
  label,
  onClick,
  isOpen,
  index,
}: {
  label: string;
  onClick?: () => void;
  isOpen: boolean;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const animatingRef = useRef(false);
  const pendingLeaveRef = useRef(false);
  const chars = label.split("");
  const lockDuration = 30 * chars.length + 300;

  const handleEnter = useCallback(() => {
    pendingLeaveRef.current = false;
    if (hovered) return;
    setHovered(true);
    animatingRef.current = true;
    setTimeout(() => {
      animatingRef.current = false;
      if (pendingLeaveRef.current) {
        pendingLeaveRef.current = false;
        setHovered(false);
      }
    }, lockDuration);
  }, [hovered, lockDuration]);

  const handleLeave = useCallback(() => {
    if (animatingRef.current) {
      pendingLeaveRef.current = true;
    } else {
      setHovered(false);
    }
  }, []);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="text-[#F6EFE6] text-[24px] uppercase leading-none overflow-hidden py-0.5"
      style={{
        fontFamily: "'Bebas Neue', sans-serif",
        letterSpacing: "0.06em",
        height: "1.1em",
      }}
      animate={{ opacity: isOpen ? 1 : 0 }}
      transition={{
        duration: 0.35,
        delay: isOpen ? 0.25 + 0.06 * index : 0,
        ease,
      }}
    >
      <div className="flex justify-center">
        {chars.map((char, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden"
            style={{ height: "1em" }}
          >
            <span
              className="flex flex-col"
              style={{
                transitionProperty: "transform",
                transitionDuration: hovered ? "800ms" : "0ms",
                transitionDelay: hovered ? `${30 * i}ms` : "0ms",
                transform: hovered ? "translateY(-50%)" : "translateY(0%)",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <span className="block" style={{ height: "1em", lineHeight: "1em" }}>
                {char === " " ? "\u00A0" : char}
              </span>
              <span
                className="block text-[#F08C4B]"
                style={{ height: "1em", lineHeight: "1em" }}
                aria-hidden
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          </span>
        ))}
      </div>
    </motion.button>
  );
}

export default function FloatingMenu({
  items,
  accentColor = "#E06A2B",
  accentBorderColor = "#F08C4B",
  surfaceColor = "#181310",
  menuLabel = "Menu",
}: FloatingMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const menuItems: MenuItem[] = items ?? [
    { label: "Início" },
    { label: "Cardápio" },
    { label: "A Brasa" },
    { label: "Reserva" },
  ];

  const openHeight = Math.max(240, menuItems.length * 46 + 88);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  return (
    <motion.div
      ref={containerRef}
      className="fixed bottom-5 sm:bottom-7 left-1/2 z-[80]"
      style={{ x: "-50%", pointerEvents: "auto" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
    >
      <motion.div
        className="relative overflow-hidden flex flex-col justify-end shadow-[0_16px_42px_rgba(0,0,0,0.65)]"
        onClick={() => {
          if (!isOpen) setIsOpen(true);
        }}
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          cursor: isOpen ? "default" : "pointer",
        }}
        animate={{
          width: isOpen ? 268 : 148,
          height: isOpen ? openHeight : 46,
          borderRadius: isOpen ? 28 : 99,
          scale: 1,
        }}
        whileHover={isOpen ? undefined : { scale: 1.04 }}
        transition={{
          duration: 0.65,
          ease,
          height: { duration: isOpen ? 0.65 : 0.22 },
          scale: { duration: 0.25, ease },
        }}
      >
        {/* Ember background layer */}
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundColor: accentColor,
            borderColor: accentBorderColor,
          }}
          transition={{ duration: 0.25, ease }}
          style={{
            borderWidth: 1,
            borderStyle: "solid",
            borderRadius: "inherit",
          }}
        />

        {/* Charcoal circle expanding from bottom */}
        <motion.div
          className="absolute left-1/2"
          style={{
            width: "220%",
            height: "220%",
            borderRadius: "50%",
            x: "-50%",
            backgroundColor: surfaceColor,
          }}
          animate={{ bottom: isOpen ? "-26%" : "-230%" }}
          transition={{
            duration: 0.7,
            ease,
            delay: isOpen ? 0.06 : 0,
          }}
        />

        {/* Menu items — zero height/padding when closed so bottom bar stays perfectly centered */}
        <motion.div
          className="relative z-10 flex flex-col gap-4 items-center justify-center overflow-hidden"
          animate={{
            height: isOpen ? openHeight - 52 : 0,
            opacity: isOpen ? 1 : 0,
            paddingTop: isOpen ? 14 : 0,
          }}
          transition={{ duration: isOpen ? 0.55 : 0.18, ease }}
          style={{
            pointerEvents: isOpen ? "auto" : "none",
          }}
        >
          {menuItems.map((item, idx) => (
            <MenuButton
              key={item.label}
              label={item.label}
              onClick={() => {
                setIsOpen(false);
                item.onClick?.();
              }}
              isOpen={isOpen}
              index={idx}
            />
          ))}
        </motion.div>

        {/* Bottom bar: Menu + hamburger — strictly centered at 46px */}
        <motion.div
          className="relative z-10 flex items-center justify-between w-full shrink-0 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          animate={{
            paddingLeft: isOpen ? 24 : 20,
            paddingRight: isOpen ? 24 : 20,
            height: isOpen ? 52 : 46,
          }}
          transition={{ duration: 0.55, ease }}
        >
          <motion.span
            className="text-[13px] font-bold uppercase tracking-[0.16em] leading-none"
            animate={{ color: isOpen ? "#F6EFE6" : "#140D09" }}
            transition={{ duration: 0.25, ease }}
          >
            {isOpen ? "Fechar" : menuLabel}
          </motion.span>

          <div className="relative w-[20px] h-[20px] flex items-center justify-center">
            <motion.span
              className="absolute block w-[16px] h-[2px] rounded-full"
              animate={{
                rotate: isOpen ? 45 : 0,
                y: isOpen ? 0 : -3,
                backgroundColor: isOpen ? "#F6EFE6" : "#140D09",
              }}
              transition={{ duration: 0.35, ease }}
            />
            <motion.span
              className="absolute block w-[16px] h-[2px] rounded-full"
              animate={{
                rotate: isOpen ? -45 : 0,
                y: isOpen ? 0 : 3,
                backgroundColor: isOpen ? "#F6EFE6" : "#140D09",
              }}
              transition={{ duration: 0.35, ease }}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
