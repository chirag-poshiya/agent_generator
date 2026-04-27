"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";

interface VideoProgressProps {
  progress: number;
}

export const VideoProgress = ({ progress }: VideoProgressProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card title="Generating Video">
        <div className="space-y-4">
          <div className="flex justify-between text-sm text-neutral-600 mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-neutral-200 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 to-red-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
          <p className="text-sm text-neutral-500 text-center">
            This may take a few minutes...
          </p>
        </div>
      </Card>
    </motion.div>
  );
};

