// app/project/[id]/page.tsx
import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import FundingDetails from './FundingDetails'; // Import the new client component
import MilestoneTimeline from './MilestoneTimeline'; // Import the timeline

// Define a type for a single milestone
type Milestone = {
  id: string;
  title: string;
  description: string;
  date: string;
};

// Define a type for our project data for better type safety
type Project = {
  id: string;
  title: string;
  description: string;
  funding_goal: number;
  funding_received: number;
  wallet_address: `0x${string}`;
  users: {
    username: string;
  } | null; // User can be null
  milestones: Milestone[]; // Add milestones array
};

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>;
};

// This page is now an async Server Component
export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const supabase = createClient();
  const { id } = await params;

  const { data: project, error } = await supabase
    .from('projects')
    .select('*, users(username), milestones(*)') // Fetch milestones here
    .eq('id', id)
    .single();

  // If the project is not found, show a 404 page
  if (error || !project) {
    notFound();
  }
  
  // --- TEMPORARY DEBUGGING ---
  console.log('Project data from Supabase:', JSON.stringify(project, null, 2));
  // -------------------------

  // The type from Supabase might be broader, so we cast it here after checking for existence
  const typedProject: Project = project as Project;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl text-white">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-linear-to-r from-purple-400 to-pink-600">
          {typedProject.title}
        </h1>
        <Button asChild variant="outline" size="sm" className="gap-2 bg-white/10 border-purple-400/30 hover:bg-white/20">
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Project Details (Server-Rendered) */}
        <div className="md:col-span-2">
          <Card className="bg-white/10 backdrop-blur-md border border-purple-400/20 shadow-lg text-white h-full">
            <CardHeader>
              <CardTitle>Project Details</CardTitle>
              <CardDescription className="text-gray-400">Created by {typedProject.users?.username || 'Unknown'}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">{typedProject.description}</p>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Funding Details (Client-Side Component) */}
        <div className="md:col-span-1">
          <FundingDetails project={typedProject} />
        </div>
      </div>

      {/* Milestone Timeline Section */}
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-center mb-4">Project Roadmap</h2>
        <MilestoneTimeline milestones={typedProject.milestones} />
      </div>
    </div>
  );
}
