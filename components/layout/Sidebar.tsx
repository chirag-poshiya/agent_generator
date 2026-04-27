"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MdDashboard } from "react-icons/md";
import { HiDocumentText } from "react-icons/hi2";
import { HiPhoto } from "react-icons/hi2";
import { HiVideoCamera } from "react-icons/hi2";
import { HiChevronLeft, HiChevronRight, HiXMark } from "react-icons/hi2";
import { ReactElement } from "react";

interface NavItem {
  href: string;
  label: string;
  icon: ReactElement;
}

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <MdDashboard /> },
  { href: "/content", label: "Content Generator", icon: <HiDocumentText /> },
  { href: "/image", label: "Image Generator", icon: <HiPhoto /> },
  { href: "/video", label: "Video Generator", icon: <HiVideoCamera /> },
];

interface SidebarProps {
  isDrawerOpen: boolean;
  onDrawerClose: () => void;
}

export const Sidebar = ({ isDrawerOpen, onDrawerClose }: SidebarProps) => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const savedState = localStorage.getItem("sidebarCollapsed");
    if (savedState !== null) {
      setIsCollapsed(savedState === "true");
    }

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isDrawerOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isDrawerOpen, isMobile]);

  const toggleSidebar = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    localStorage.setItem("sidebarCollapsed", String(newState));
  };

  const handleLinkClick = () => {
    if (isMobile) {
      onDrawerClose();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isMobile && isDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={onDrawerClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className="relative bg-white border-r border-neutral-200 flex flex-col h-full"
        initial={false}
        animate={{
          width: isMobile ? "256px" : isCollapsed ? "80px" : "256px",
          x: isMobile ? (isDrawerOpen ? 0 : -256) : 0,
        }}
        transition={{
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1],
        }}
        style={{
          position: isMobile ? "fixed" : "relative",
          zIndex: isMobile ? 50 : "auto",
          left: isMobile ? 0 : "auto",
          top: isMobile ? 0 : "auto",
        }}
      >
        <div className={`${isCollapsed && !isMobile ? 'px-5 py-[18px]' : 'p-5'} border-b border-neutral-200 flex ${isMobile ? 'justify-between' : 'justify-center'}  items-center`}>
          <AnimatePresence mode="wait">
            {isCollapsed && !isMobile ? (
              <motion.div
                key="avatar"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-pink-600 flex items-center justify-center text-white font-bold text-lg"
              >
                A
              </motion.div>
            ) : (
              <motion.h1
                key="title"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent whitespace-nowrap"
              >
                Agent Generator
              </motion.h1>
            )}
          </AnimatePresence>
          {isMobile && (
            <button
              onClick={onDrawerClose}
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
              aria-label="Close drawer"
            >
              <HiXMark className="w-6 h-6 stroke-[1]" />
            </button>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} onClick={handleLinkClick}>
                <motion.div
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                    ? "bg-gradient-to-r from-indigo-50 to-pink-50 text-indigo-700"
                    : "text-neutral-700 hover:bg-neutral-100"
                    } ${isCollapsed && !isMobile ? "justify-center" : ""}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  title={isCollapsed && !isMobile ? item.label : undefined}
                >
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-600 to-pink-600 rounded-r-full"
                      layoutId="activeIndicator"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="text-xl flex items-center flex-shrink-0">
                    {item.icon}
                  </span>
                  <AnimatePresence>
                    {(!isCollapsed || isMobile) && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className="font-medium whitespace-nowrap overflow-hidden"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        {!isMobile && (
          <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
            <motion.button
              onClick={toggleSidebar}
              className="w-8 h-8 bg-white border border-neutral-200 rounded-full shadow-md flex items-center justify-center text-neutral-600 hover:text-indigo-600 hover:border-indigo-600 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <motion.div
                animate={{ rotate: isCollapsed ? 180 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <HiChevronLeft className="w-5 h-5" />
              </motion.div>
            </motion.button>
          </div>
        )}
      </motion.aside>
    </>
  );
};

