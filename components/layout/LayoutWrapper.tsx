"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export const LayoutWrapper = ({ children }: LayoutWrapperProps) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      <Sidebar isDrawerOpen={isDrawerOpen} onDrawerClose={closeDrawer} />
      <div className="flex flex-col flex-1 overflow-hidden transition-all duration-300 ease-in-out">
        <Header onMenuClick={toggleDrawer} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
};

