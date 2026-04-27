"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";

interface ImageOutputProps {
  imageUrl: string;
}

export const ImageOutput = ({ imageUrl }: ImageOutputProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card title="Generated Image">
        <div className="flex justify-center">
          <img
            src={imageUrl}
            alt="Generated"
            className="max-w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </Card>
    </motion.div>
  );
};

