"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
}

export const Card = ({
  children,
  className = "",
  title,
  description,
}: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl shadow-subtle p-6 ${className}`}
    >
      {title && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-neutral-800">{title}</h3>
          {description && (
            <p className="text-sm text-neutral-600 mt-1">{description}</p>
          )}
        </div>
      )}
      {children}
    </motion.div>
  );
};

