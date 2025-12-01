import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/server'; // Switched to server client

// Re-enable caching
export const revalidate = 60; // Re-fetch data every 60 seconds

// Define a type for the project data
type Project = {
  id: string;
  title: string;
  description: string;
  funding_goal: number;
  funding_received: number;
  status: string;
  users: {
    username: string;
  } | null;
};

// The page is now an async Server Component
export default async function DashboardPage() {
  const supabase = createClient();

  const { data: projects, error } = await supabase
    .from('projects')
    .select('*, users(username)');

  if (error) {
    // A simple error display for server components
    return <div className="container mx-auto px-4 py-12 text-center text-red-400">Error: {error.message}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl text-white">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-linear-to-r from-purple-400 to-pink-600">
          Projects Dashboard
        </h1>
        <Button asChild variant="outline" size="sm" className="gap-2 bg-white/10 border-purple-400/30 hover:bg-white/20">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {(projects as Project[])?.map((project) => {
          const percentFunded = project.funding_goal > 0 ? Math.round((project.funding_received / project.funding_goal) * 100) : 0;

          let statusColor = "bg-blue-900/50 text-blue-300 border-blue-400/50";
          if (project.status === "Completed") {
            statusColor = "bg-green-900/50 text-green-300 border-green-400/50";
          } else if (project.status === "Late Stage") {
            statusColor = "bg-purple-900/50 text-purple-300 border-purple-400/50";
          } else if (project.status === "Early Stage") {
            statusColor = "bg-amber-900/50 text-amber-300 border-amber-400/50";
          }

          return (
            <Link href={`/project/${project.id}`} key={project.id} className="block hover:scale-105 transition-transform duration-200">
              <Card className="bg-white/10 backdrop-blur-md border border-purple-400/20 shadow-lg text-white h-full flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                    <Badge className={`ml-2 shrink-0 ${statusColor}`} variant="outline">
                      {project.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-400">
                    Created by {project.users?.username || 'Unknown'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 grow">
                  <p className="text-sm text-gray-300 line-clamp-2">{project.description}</p>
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
                  <div className="w-full bg-white/10 border border-purple-400/30 text-center py-2 rounded-md hover:bg-white/20 text-sm font-semibold">
                    View Details
                  </div>
                </CardFooter>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

