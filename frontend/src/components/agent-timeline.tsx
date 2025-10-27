"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, CheckCircle, AlertCircle, Clock } from "lucide-react";

interface AgentMessage {
  id: string;
  agent_name: string;
  agent_icon: string;
  agent_color: string;
  message_type: "thinking" | "action" | "complete" | "error";
  content: string;
  timestamp: string;
  metadata?: any;
}

interface AgentTimelineProps {
  runId?: string;
}

export function AgentTimeline({ runId }: AgentTimelineProps) {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [progress, setProgress] = useState(0);
  const [currentAgent, setCurrentAgent] = useState<string>("");
  const [isRunning, setIsRunning] = useState(false);
  const [finalOutput, setFinalOutput] = useState<string>("");
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (runId) {
      connectWebSocket(runId);
    }
    
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [runId]);

  const connectWebSocket = (runId: string) => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000";
    const ws = new WebSocket(`${wsUrl}/ws/${runId}`);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket connected");
      setIsRunning(true);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      switch (data.type) {
        case "agent_message":
          setMessages(prev => [...prev, data]);
          break;
        case "progress_update":
          setProgress(data.progress);
          setCurrentAgent(data.current_agent);
          break;
        case "completion":
          setFinalOutput(data.final_output);
          setIsRunning(false);
          break;
        case "error":
          console.error("Error:", data.error_message);
          setIsRunning(false);
          break;
      }
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
      setIsRunning(false);
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      setIsRunning(false);
    };
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getAgentColor = (color: string) => {
    const colors = {
      purple: "bg-purple-500",
      blue: "bg-blue-500",
      green: "bg-green-500",
      orange: "bg-orange-500",
    };
    return colors[color as keyof typeof colors] || "bg-gray-500";
  };

  const getMessageTypeIcon = (type: string) => {
    switch (type) {
      case "thinking":
        return <Clock className="w-4 h-4 animate-spin" />;
      case "action":
        return <Bot className="w-4 h-4" />;
      case "complete":
        return <CheckCircle className="w-4 h-4" />;
      case "error":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center justify-between">
          <span>AI Agent Timeline</span>
          {isRunning && (
            <Badge variant="secondary" className="bg-green-500/20 text-green-300">
              Running
            </Badge>
          )}
        </CardTitle>
        {isRunning && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-300">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
            {currentAgent && (
              <p className="text-sm text-gray-400">
                Current: {currentAgent}
              </p>
            )}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          <AnimatePresence>
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-400 py-8"
              >
                <Bot className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No project running</p>
                <p className="text-sm">Describe what you want to build and start the AI team!</p>
              </motion.div>
            ) : (
              messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`p-4 rounded-lg border backdrop-blur-sm ${
                    message.message_type === "thinking"
                      ? "bg-blue-500/20 border-blue-400/30"
                      : message.message_type === "complete"
                      ? "bg-green-500/20 border-green-400/30"
                      : message.message_type === "error"
                      ? "bg-red-500/20 border-red-400/30"
                      : "bg-white/10 border-white/20"
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-full ${getAgentColor(message.agent_color)} flex items-center justify-center text-white text-sm font-bold`}>
                      {message.agent_icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-white">
                            {message.agent_name}
                          </span>
                          {getMessageTypeIcon(message.message_type)}
                        </div>
                        <span className="text-xs text-gray-400">
                          {new Date(message.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      
                      <p className="text-white text-sm leading-relaxed whitespace-pre-wrap">
                        {message.content}
                      </p>
                      
                      {message.message_type === "thinking" && (
                        <div className="flex items-center mt-2 space-x-1">
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                          <span className="text-xs text-blue-300 ml-2">Thinking...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
          
          {finalOutput && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-lg bg-green-500/20 border-green-400/30 backdrop-blur-sm"
            >
              <h3 className="font-semibold text-white mb-2 flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Final Output
              </h3>
              <div className="text-white text-sm leading-relaxed whitespace-pre-wrap">
                {finalOutput}
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </CardContent>
    </Card>
  );
}
