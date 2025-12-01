"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { createSupabaseClient } from "@/lib/supabase/client";

export default function DashboardPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [supabase] = useState(() => createSupabaseClient());

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('projects')
          .select('*, users(username)'); // Fetching projects and usernames

        if (error) {
          throw new Error('Failed to fetch projects');
        }

        if (data) {
          setProjects(data);
        }
      } catch (error: any) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [supabase]);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl text-white">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          Funded Projects Dashboard
        </h1>
        <Button asChild variant="outline" size="sm" className="gap-2 bg-white/10 border-purple-400/30 hover:bg-white/20">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </Button>
      </div>

      {isLoading && <p>Loading projects...</p>}
      {error && <p>Error: {error}</p>}

      {!isLoading && !error && (
      <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const percentFunded = Math.round((project.funding_received / project.funding_goal) * 100);

          let statusColor = "bg-blue-900/50 text-blue-300 border-blue-400/50";
          if (project.status === "Completed") {
            statusColor = "bg-green-900/50 text-green-300 border-green-400/50";
          } else if (project.status === "Late Stage") {
            statusColor = "bg-purple-900/50 text-purple-300 border-purple-400/50";
          } else if (project.status === "Early Stage") {
            statusColor = "bg-amber-900/50 text-amber-300 border-amber-400/50";
          }

          return (
            <Card key={project.id} className="bg-white/10 backdrop-blur-md border border-purple-400/20 shadow-lg text-white">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle>{project.title}</CardTitle>
                  <Badge className={`ml-2 ${statusColor}`} variant="outline">
                    {project.status}
                  </Badge>
                </div>
                  <CardDescription className="text-gray-400">Project #{project.id} by {project.users?.username || 'Unknown'}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-300">{project.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-300">Funding Progress</span>
                    <span className="font-medium text-purple-300">{percentFunded}%</span>
                  </div>
                  <Progress value={percentFunded} className="h-2 [&>div]:bg-purple-400" />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>${project.funding_received?.toLocaleString()}</span>
                    <span>${project.funding_goal?.toLocaleString()}</span>
                  </div>
                </CardContent>
                <CardFooter>
                <Button variant="outline" size="sm" className="w-full bg-white/10 border-purple-400/30 hover:bg-white/20">
                  View Project Details
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
      )}
    </div>
  );
}

