"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

interface ImageFormProps {
  setImageUrl: (url: string) => void;
  setLoading: (loading: boolean) => void;
  loading: boolean;
}

export const ImageForm = ({
  setImageUrl,
  setLoading,
  loading,
}: ImageFormProps) => {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    try {
      const response = await axios.post<{ imageUrl: string }>(
        "/api/agents/image",
        {
          prompt: prompt.trim(),
        }
      );
      setImageUrl(response.data.imageUrl);
      setPrompt("");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        alert(
          error.response?.data?.error ||
            "Failed to generate image. Please try again."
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
      <Card title="Generate Image" description="Describe the image you want to create">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A beautiful sunset over mountains with vibrant colors..."
            multiline
            rows={4}
            disabled={loading}
          />
          <Button type="submit" disabled={loading || !prompt.trim()}>
            {loading ? "Generating..." : "Generate Image"}
          </Button>
        </form>
      </Card>
    </motion.div>
  );
};

