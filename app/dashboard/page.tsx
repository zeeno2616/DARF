"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";

// Mock data for funded projects
const fundedProjects = [
  {
    id: 1,
    title: "CRISPR Gene Therapy for Rare Diseases",
    description:
      "Developing targeted gene editing treatments for a range of rare genetic disorders using CRISPR-Cas9 technology.",
    fundingGoal: 250000,
    fundingReceived: 175000,
    status: "In Progress",
  },
  {
    id: 2,
    title: "Fusion Energy Breakthrough Initiative",
    description:
      "Creating a new approach to nuclear fusion that could deliver clean, abundant energy with minimal radioactive waste.",
    fundingGoal: 500000,
    fundingReceived: 450000,
    status: "Late Stage",
  },
  {
    id: 3,
    title: "Coral Reef Restoration Technology",
    description:
      "Engineering artificial coral structures with embedded probiotics to accelerate reef recovery in damaged marine ecosystems.",
    fundingGoal: 120000,
    fundingReceived: 120000,
    status: "Completed",
  },
  {
    id: 4,
    title: "Carbon Capture Nanotechnology",
    description:
      "Developing nanomaterials that can efficiently extract CO2 directly from the atmosphere at scale and low cost.",
    fundingGoal: 300000,
    fundingReceived: 90000,
    status: "Early Stage",
  },
];

export default function DashboardPage() {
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

      <div className="grid gap-6 md:grid-cols-2">
        {fundedProjects.map((project) => {
          const percentFunded = Math.round((project.fundingReceived / project.fundingGoal) * 100);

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
                <CardDescription className="text-gray-400">Project #{project.id}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-300">{project.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Funding Progress</span>
                    <span className="font-medium text-purple-300">{percentFunded}%</span>
                  </div>
                  <Progress value={percentFunded} className="h-2 [&>div]:bg-purple-400" />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>${project.fundingReceived.toLocaleString()}</span>
                    <span>${project.fundingGoal.toLocaleString()}</span>
                  </div>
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
    </div>
  );
}
