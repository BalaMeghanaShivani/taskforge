"use client";

import { useState } from "react";
import { AgentTimeline } from "@/components/agent-timeline";
import { TaskInput } from "@/components/task-input";
import { Header } from "@/components/header";

export default function HomePage() {
  const [currentRunId, setCurrentRunId] = useState<string | undefined>();

  const handleTaskStart = (runId: string) => {
    setCurrentRunId(runId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-purple-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              TaskForge AI Platform
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Multi-agent AI collaboration for modern development
            </p>
            <div className="flex justify-center space-x-4 text-sm text-gray-400">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                Project Manager
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                Researcher
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                Coder
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
                Reviewer
              </span>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Task Input */}
            <div className="lg:col-span-1">
              <TaskInput onTaskStart={handleTaskStart} />
            </div>

            {/* Agent Timeline */}
            <div className="lg:col-span-2">
              <AgentTimeline runId={currentRunId} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}