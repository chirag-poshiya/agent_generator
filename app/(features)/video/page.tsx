"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";
import { VideoForm } from "./components/VideoForm";
import { VideoProgress } from "./components/VideoProgress";
import { VideoOutput } from "./components/VideoOutput";

const VideoPage = () => {
  const [videoUrl, setVideoUrl] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [operationName, setOperationName] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!operationName || loading) return;

    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch("/api/agents/video", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ operationName }),
        });

        const data = await response.json();

        if (data.error) {
          setError(data.error);
          setLoading(false);
          clearInterval(pollInterval);
          return;
        }

        if (data.done) {
          if (data.videoUrl) {
            setVideoUrl(data.videoUrl);
          } else if (data.videoBytes) {
            setVideoUrl(`data:video/mp4;base64,${data.videoBytes}`);
          }
          setProgress(100);
          setLoading(false);
          clearInterval(pollInterval);
        } else {
          setProgress((prev) => Math.min(prev + 10, 90));
        }
      } catch (err) {
        setError("Failed to check video status");
        setLoading(false);
        clearInterval(pollInterval);
      }
    }, 2000);

    return () => clearInterval(pollInterval);
  }, [operationName, loading]);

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
          Video Generator
        </h1>
        <p className="text-neutral-600 mt-2">
          Produce professional videos with Veo 3
        </p>
      </motion.div>

      <VideoForm
        setOperationName={setOperationName}
        setLoading={setLoading}
        setProgress={setProgress}
        setError={setError}
        loading={loading}
      />

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
        >
          {error}
        </motion.div>
      )}

      {loading && progress > 0 && progress < 100 && (
        <VideoProgress progress={progress} />
      )}

      {videoUrl && !loading && <VideoOutput videoUrl={videoUrl} />}
    </div>
  );
};

export default VideoPage;

