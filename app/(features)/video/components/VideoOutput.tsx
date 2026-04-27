"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";

interface VideoOutputProps {
  videoUrl: string;
}

export const VideoOutput = ({ videoUrl }: VideoOutputProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card title="Generated Video">
        <div className="flex justify-center">
          <video
            src={videoUrl}
            controls
            className="max-w-full h-auto rounded-lg shadow-lg"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </Card>
    </motion.div>
  );
};

