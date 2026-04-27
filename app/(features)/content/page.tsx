"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";
import { ContentForm } from "./components/ContentForm";
import { ContentOutput } from "./components/ContentOutput";
import { ContentResult } from "@/lib/agent-sdk/content-agent";

const ContentPage = () => {
  const [output, setOutput] = useState<ContentResult | null>(null);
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
          Content Generator
        </h1>
        <p className="text-neutral-600 mt-2">
          Generate high-quality text content using Gemini 2.0 Pro/Flash
        </p>
      </motion.div>

      <ContentForm
        setOutput={setOutput}
        setLoading={setLoading}
        loading={loading}
      />

      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center py-12"
        >
          <div className="w-12 h-12 border-4 border-neutral-200 border-t-indigo-600 rounded-full animate-spin" />
        </motion.div>
      )}

      {output && !loading && <ContentOutput output={output} />}
    </div>
  );
};

export default ContentPage;

