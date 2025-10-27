"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";

interface TaskInputProps {
  onTaskStart?: (task: string) => void;
}

export function TaskInput({ onTaskStart }: TaskInputProps) {
  const [task, setTask] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!task.trim()) {
      toast.error("Please enter a task description");
      return;
    }

    setIsLoading(true);
    try {
      // Start the task run
      const response = await fetch("/api/runs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_input: task }),
      });

      if (!response.ok) {
        throw new Error("Failed to start task");
      }

      const result = await response.json();
      toast.success("Task started successfully!");
      
      if (onTaskStart) {
        onTaskStart(result.run_id);
      }
      
      setTask("");
    } catch (error) {
      toast.error("Failed to start task");
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          <Send className="w-5 h-5 mr-2" />
          Describe Your Project
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Describe what you want to build... (e.g., 'Create a web scraper for news articles with sentiment analysis')"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="min-h-[120px] bg-white/5 border-white/20 text-white placeholder:text-gray-400"
          disabled={isLoading}
        />
        
        <Button
          onClick={handleSubmit}
          disabled={isLoading || !task.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Starting AI Team...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Start AI Collaboration
            </>
          )}
        </Button>
        
        <div className="text-xs text-gray-400">
          <p>Our AI agents will:</p>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>Analyze your requirements</li>
            <li>Research best practices</li>
            <li>Generate clean code</li>
            <li>Review and optimize</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
