"use client";

import React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex flex-col items-center text-center space-y-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Decentralized Autonomous Research Funding (DARF)
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          A decentralized platform to fund and support innovative research projects.
        </p>
        <Button asChild size="lg" className="mt-6 gap-2">
          <Link href="/proposals">
            Explore Proposals <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-24 grid gap-8 md:grid-cols-3">
        <div className="flex flex-col items-center p-6 bg-card rounded-lg border shadow-sm">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-primary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
              />
            </svg>
          </div>
          <h3 className="text-xl font-medium mb-2">Submit Proposals</h3>
          <p className="text-center text-muted-foreground">Share your innovative research ideas with the community.</p>
        </div>

        <div className="flex flex-col items-center p-6 bg-card rounded-lg border shadow-sm">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-primary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-medium mb-2">Vote on Projects</h3>
          <p className="text-center text-muted-foreground">
            Participate in the decision-making process through decentralized voting.
          </p>
        </div>

        <div className="flex flex-col items-center p-6 bg-card rounded-lg border shadow-sm">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-primary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
              />
            </svg>
          </div>
          <h3 className="text-xl font-medium mb-2">Track Progress</h3>
          <p className="text-center text-muted-foreground">
            Monitor the funding and development of approved research projects.
          </p>
        </div>
      </div>
    </div>
  );
}
