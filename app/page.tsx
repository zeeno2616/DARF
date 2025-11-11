"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Zap, Vote, Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-transparent text-white">
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          Fund the Future of Research
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          DARF is a decentralized platform that empowers communities to fund and support innovative research projects.
        </p>
        <Button asChild size="lg" className="mt-8 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105">
          <Link href="/proposals">
            Explore Proposals <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
        </Button>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <FeatureCard
            icon={<Zap className="h-8 w-8 text-purple-400" />}
            title="Submit Proposals"
            description="Share your groundbreaking research ideas with a global community of innovators."
          />
          <FeatureCard
            icon={<Vote className="h-8 w-8 text-purple-40" />}
            title="Vote on Projects"
            description="Participate in a decentralized voting process to decide which projects get funded."
          />
          <FeatureCard
            icon={<Microscope className="h-8 w-8 text-purple-400" />}
            title="Track Progress"
            description="Monitor the funding and development of approved research projects in real-time."
          />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-purple-400/20 shadow-lg hover:border-purple-400/50 transition-all duration-300 transform hover:-translate-y-2">
      <div className="mb-4">{icon}</div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  );
}
