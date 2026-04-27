"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

interface VideoFormProps {
  setOperationName: (name: string) => void;
  setLoading: (loading: boolean) => void;
  setProgress: (progress: number) => void;
  setError: (error: string) => void;
  loading: boolean;
}

export const VideoForm = ({
  setOperationName,
  setLoading,
  setProgress,
  setError,
  loading,
}: VideoFormProps) => {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setProgress(0);
    setError("");
    try {
      const response = await axios.post<{ operationName: string }>(
        "/api/agents/video",
        {
          prompt: prompt.trim(),
        }
      );
      setOperationName(response.data.operationName);
      setPrompt("");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.error ||
          "Failed to start video generation. Please try again.";
        setError(errorMessage);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card title="Generate Video" description="Describe the video you want to create">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A serene beach scene with waves gently crashing on the shore..."
            multiline
            rows={4}
            disabled={loading}
          />
          <Button type="submit" disabled={loading || !prompt.trim()}>
            {loading ? "Starting Generation..." : "Generate Video"}
          </Button>
        </form>
      </Card>
    </motion.div>
  );
};

