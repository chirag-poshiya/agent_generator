"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { ContentResult } from "@/lib/agent-sdk/content-agent";

interface ContentFormProps {
  setOutput: (output: ContentResult) => void;
  setLoading: (loading: boolean) => void;
  loading: boolean;
}

export const ContentForm = ({
  setOutput,
  setLoading,
  loading,
}: ContentFormProps) => {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    try {
      const response = await axios.post<ContentResult>("/api/agents/content", {
        prompt: prompt.trim(),
      });
      setOutput(response.data);
      setPrompt("");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        alert(
          error.response?.data?.error ||
            "Failed to generate content. Please try again."
        );
      } else {
        alert("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card title="Generate Content" description="Enter your prompt below">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the content you want to generate..."
            multiline
            rows={6}
            disabled={loading}
          />
          <Button type="submit" disabled={loading || !prompt.trim()}>
            {loading ? "Generating..." : "Generate Content"}
          </Button>
        </form>
      </Card>
    </motion.div>
  );
};

