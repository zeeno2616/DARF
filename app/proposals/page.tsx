"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ThumbsUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface Proposal {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
  minimum_votes_required: number;
  vote_count: number;
}

export default function ProposalsPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [votedProposals, setVotedProposals] = useState<Set<string>>(new Set());

  const fetchProposals = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("http://localhost:3001/api/proposals");
      if (!response.ok) {
        throw new Error("Failed to fetch proposals");
      }
      const data = await response.json();
      setProposals(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProposals();
  }, []);

  const handleVote = async (proposalId: string) => {
    const user_id = "123e4567-e89b-12d3-a456-426614174000";

    try {
      const response = await fetch(`http://localhost:3001/api/proposals/${proposalId}/vote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id,
          vote: true,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to cast vote");
      }

      setVotedProposals(new Set(votedProposals).add(proposalId));

      fetchProposals();

    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(`Error: ${err.message}`);
      } else {
        alert("An unknown error occurred");
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl text-white">
      <h1 className="text-4xl font-bold mb-2 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
        Active Research Proposals
      </h1>
      <p className="text-gray-300 text-center mb-8">
        Vote on proposals you believe should receive funding.
      </p>

      {isLoading && <p className="text-center">Loading proposals...</p>}
      {error && <p className="text-center text-red-500">Error: {error}</p>}

      {!isLoading && !error && (
        <div className="grid gap-6 md:grid-cols-2">
          {proposals.map((proposal) => (
            <Card key={proposal.id} className="bg-white/10 backdrop-blur-md border border-purple-400/20 shadow-lg text-white">
              <CardHeader>
                <CardTitle>{proposal.title}</CardTitle>
                <CardDescription className="text-gray-400">
                  Submitted on: {new Date(proposal.created_at).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-gray-300 mb-4">{proposal.description || "No description provided."}</p>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-purple-300">Votes</span>
                  <span className="text-sm text-gray-400">
                    {proposal.vote_count} / {proposal.minimum_votes_required}
                  </span>
                </div>
                <Progress value={(proposal.vote_count / proposal.minimum_votes_required) * 100} className="[&>div]:bg-purple-400" />
              </CardContent>
              <CardFooter>
                <Button
                  onClick={() => handleVote(proposal.id)}
                  disabled={votedProposals.has(proposal.id)}
                  className="w-full gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold transition-all duration-300 ease-in-out transform hover:scale-105"
                >
                  <ThumbsUp className="h-4 w-4" />
                  {votedProposals.has(proposal.id) ? "Voted" : "Vote for this proposal"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
