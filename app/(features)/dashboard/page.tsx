"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { HiDocumentText } from "react-icons/hi2";
import { HiPhoto } from "react-icons/hi2";
import { HiVideoCamera } from "react-icons/hi2";
import { ReactElement } from "react";

interface Feature {
  title: string;
  description: string;
  href: string;
  icon: ReactElement;
  gradient: string;
}

const features: Feature[] = [
  {
    title: "Content Generator",
    description: "Generate high-quality text content using Gemini 2.0 Pro/Flash",
    href: "/content",
    icon: <HiDocumentText />,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Image Generator",
    description: "Create stunning images with Imagen 3",
    href: "/image",
    icon: <HiPhoto />,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Video Generator",
    description: "Produce professional videos with Veo 3",
    href: "/video",
    icon: <HiVideoCamera />,
    gradient: "from-orange-500 to-red-500",
  },
];

const DashboardPage = () => {
  return (
    <div className="space-y-6">

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
        <p className="text-neutral-600 mt-2">
          Choose a generator to get started with AI-powered content creation
        </p>
      </motion.div>

      <div className="grid 2md:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={feature.href}>
              <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow duration-300">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-white text-3xl`}
                  >
                    {feature.icon}
                  </div>
                  <h2 className="text-xl font-semibold text-neutral-800">
                    {feature.title}
                  </h2>
                  <p className="text-sm text-neutral-600">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;

