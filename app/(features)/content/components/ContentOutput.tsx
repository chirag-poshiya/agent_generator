"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { ContentResult } from "@/lib/agent-sdk/content-agent";

interface ContentOutputProps {
  output: ContentResult;
}

export const ContentOutput = ({ output }: ContentOutputProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card title="Generated Content">
        <div className="space-y-6">
          {output.title && (
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                Title
              </h3>
              <p className="text-neutral-700">{output.title}</p>
            </div>
          )}

          {output.description && (
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                Description
              </h3>
              <p className="text-neutral-700">{output.description}</p>
            </div>
          )}

          {output.script && (
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                Content
              </h3>
              <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                <p className="text-neutral-700 whitespace-pre-wrap">
                  {output.script}
                </p>
              </div>
            </div>
          )}

          {output.tags && output.tags.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {output.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-pink-100 text-indigo-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

