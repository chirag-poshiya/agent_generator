"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";
import { ImageForm } from "./components/ImageForm";
import { ImageOutput } from "./components/ImageOutput";

const ImagePage = () => {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          href="/dashboard"
          className="md:hidden inline-flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors mb-4"
        >
          <HiArrowLeft className="w-5 h-5 stroke-[1]" />
          <span className="font-medium">Back to Dashboard</span>
        </Link>
        <h1 className="text-3xl font-bold text-neutral-900">
          Image Generator
        </h1>
        <p className="text-neutral-600 mt-2">
          Create stunning images with Imagen 3
        </p>
      </motion.div>

      <ImageForm
        setImageUrl={setImageUrl}
        setLoading={setLoading}
        loading={loading}
      />

      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center py-12"
        >
          <div className="w-12 h-12 border-4 border-neutral-200 border-t-purple-600 rounded-full animate-spin" />
        </motion.div>
      )}

      {imageUrl && !loading && <ImageOutput imageUrl={imageUrl} />}
    </div>
  );
};

export default ImagePage;

