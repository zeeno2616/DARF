"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ThumbsUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

// Define a type for our proposal data from the API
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
    // This is our placeholder user ID for voting.
    const user_id = "123e4567-e89b-12d3-a456-426614174000";

    try {
      const response = await fetch(`http://localhost:3001/api/proposals/${proposalId}/vote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id,
          vote: true, // Always voting 'yes' in this UI
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to cast vote");
      }

      // Add the proposal to the set of voted proposals to disable the button
      setVotedProposals(new Set(votedProposals).add(proposalId));

      // Refresh the proposals to show updated vote counts and remove the approved proposal
      fetchProposals();

    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(`Error: ${err.message}`); // Simple alert for error feedback
      } else {
        alert("An unknown error occurred");
      }
    }
  };


  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2 text-center">Active Research Proposals</h1>
      <p className="text-muted-foreground text-center mb-8">
        Vote on proposals you believe should receive funding.
      </p>

      {isLoading && <p className="text-center">Loading proposals...</p>}
      {error && <p className="text-center text-red-500">Error: {error}</p>}

      {!isLoading && !error && (
        <div className="grid gap-6 md:grid-cols-2">
          {proposals.map((proposal) => (
            <Card key={proposal.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{proposal.title}</CardTitle>
                <CardDescription>
                  Submitted on: {new Date(proposal.created_at).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">{proposal.description || "No description provided."}</p>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-primary">Votes</span>
                  <span className="text-sm text-muted-foreground">
                    {proposal.vote_count} / {proposal.minimum_votes_required}
                  </span>
                </div>
                <Progress value={(proposal.vote_count / proposal.minimum_votes_required) * 100} />
              </CardContent>
              <CardFooter>
                <Button
                  onClick={() => handleVote(proposal.id)}
                  disabled={votedProposals.has(proposal.id)}
                  className="w-full gap-2"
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
