"use client";

import React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp } from "lucide-react";

// Mock data for proposals
const initialProposals = [
  {
    id: 1,
    title: "Quantum Computing for Drug Discovery",
    description:
      "Using quantum algorithms to accelerate the discovery of new pharmaceutical compounds by simulating molecular interactions at unprecedented scales.",
    votes: 24,
    hasVoted: false,
  },
  {
    id: 2,
    title: "Sustainable Bioplastics from Algae",
    description:
      "Developing a new generation of biodegradable plastics derived from algae biomass that can replace petroleum-based plastics in consumer products.",
    votes: 18,
    hasVoted: false,
  },
  {
    id: 3,
    title: "Neural Interfaces for Paralysis Treatment",
    description:
      "Creating non-invasive brain-computer interfaces that can restore mobility to patients with paralysis through direct neural control of assistive devices.",
    votes: 32,
    hasVoted: false,
  },
  {
    id: 4,
    title: "Atmospheric Water Harvesting in Arid Regions",
    description:
      "Engineering low-cost, solar-powered devices that can extract water from air in desert environments to address water scarcity in developing regions.",
    votes: 15,
    hasVoted: false,
  },
];

export default function ProposalsPage() {
  const [proposals, setProposals] = useState(initialProposals);
  const [votedMessage, setVotedMessage] = useState<string | null>(null);

  const handleVote = (id: number) => {
    setProposals(
      proposals.map((proposal) =>
        proposal.id === id ? { ...proposal, votes: proposal.votes + 1, hasVoted: true } : proposal
      )
    );

    const votedProposal = proposals.find((p) => p.id === id);
    if (votedProposal) {
      setVotedMessage(`You voted for "${votedProposal.title}"`);

      // Clear message after 3 seconds
      setTimeout(() => {
        setVotedMessage(null);
      }, 3000);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2 text-center">Active Research Proposals</h1>
      <p className="text-muted-foreground text-center mb-8">Vote on proposals you believe should receive funding</p>

      {votedMessage && <div className="bg-green-50 text-green-700 p-4 rounded-md mb-6 text-center">{votedMessage}</div>}

      <div className="grid gap-6 md:grid-cols-2">
        {proposals.map((proposal) => (
          <Card key={proposal.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>{proposal.title}</CardTitle>
                <Badge variant="outline" className="ml-2">
                  {proposal.votes} votes
                </Badge>
              </div>
              <CardDescription>Proposal #{proposal.id}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>{proposal.description}</p>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => handleVote(proposal.id)}
                disabled={proposal.hasVoted}
                variant={proposal.hasVoted ? "outline" : "default"}
                className="w-full gap-2"
              >
                <ThumbsUp className="h-4 w-4" />
                {proposal.hasVoted ? "Voted" : "Vote for this proposal"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
