"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Clock, CheckCircle, XCircle, Eye } from "lucide-react";

interface TaskRun {
  id: string;
  user_input: string;
  status: string;
  created_at: string;
  completed_at?: string;
  final_output?: string;
  analytics?: {
    total_messages: number;
    execution_time: number;
    code_quality_score: number;
    deployment_readiness: number;
    technologies_used: string[];
  };
}

export function TaskHistory() {
  const [runs, setRuns] = useState<TaskRun[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRuns();
  }, []);

  const fetchRuns = async () => {
    try {
      const response = await fetch("/api/runs");
      if (response.ok) {
        const data = await response.json();
        setRuns(data);
      }
    } catch (error) {
      console.error("Error fetching runs:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case "failed":
        return <XCircle className="w-4 h-4 text-red-400" />;
      case "running":
        return <Clock className="w-4 h-4 text-blue-400 animate-spin" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/20 text-green-300";
      case "failed":
        return "bg-red-500/20 text-red-300";
      case "running":
        return "bg-blue-500/20 text-blue-300";
      default:
        return "bg-gray-500/20 text-gray-300";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {runs.length === 0 ? (
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="text-center py-12">
            <Clock className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold text-white mb-2">No tasks yet</h3>
            <p className="text-gray-400">Start your first AI collaboration to see it here!</p>
          </CardContent>
        </Card>
      ) : (
        runs.map((run) => (
          <motion.div
            key={run.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-white text-lg mb-2">
                      {run.user_input}
                    </CardTitle>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {formatDate(run.created_at)}
                      </span>
                      {run.completed_at && (
                        <span className="flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Completed: {formatDate(run.completed_at)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(run.status)}>
                      {getStatusIcon(run.status)}
                      <span className="ml-1 capitalize">{run.status}</span>
                    </Badge>
                    <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              {run.analytics && (
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">
                        {run.analytics.total_messages}
                      </div>
                      <div className="text-gray-400">Messages</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">
                        {run.analytics.code_quality_score}/10
                      </div>
                      <div className="text-gray-400">Quality Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">
                        {run.analytics.deployment_readiness}/10
                      </div>
                      <div className="text-gray-400">Deployment Ready</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">
                        {run.analytics.technologies_used.length}
                      </div>
                      <div className="text-gray-400">Technologies</div>
                    </div>
                  </div>
                  
                  {run.analytics.technologies_used.length > 0 && (
                    <div className="mt-4">
                      <div className="text-sm text-gray-400 mb-2">Technologies Used:</div>
                      <div className="flex flex-wrap gap-2">
                        {run.analytics.technologies_used.map((tech, index) => (
                          <Badge key={index} variant="secondary" className="bg-purple-500/20 text-purple-300">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              )}
            </Card>
          </motion.div>
        ))
      )}
    </div>
  );
}
