"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2 } from "lucide-react";

export default function SubmitProposalPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [minimumVotes, setMinimumVotes] = useState("10"); // Default to 10
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // This is our placeholder user ID.
    const creator_id = "123e4567-e89b-12d3-a456-426614174000";

    try {
      const response = await fetch("http://localhost:3001/api/proposals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
      description,
          minimum_votes_required: parseInt(minimumVotes, 10),
          creator_id,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Something went wrong");
      }

    setSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setTitle("");
        setDescription("");
        setMinimumVotes("10");
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      // Log the actual error to the browser console for debugging
      console.error("Fetch failed:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl text-white">
      <h1 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
        Submit a New Proposal
      </h1>

      {submitted ? (
        <Alert className="bg-green-900/50 border-green-400/50 text-green-300">
          <CheckCircle2 className="h-4 w-4 text-green-400" />
          <AlertTitle>Success!</AlertTitle>
          <AlertDescription>
            Your proposal has been submitted successfully.
          </AlertDescription>
        </Alert>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-purple-400/20 shadow-lg"
        >
          {error && (
            <Alert variant="destructive" className="bg-red-900/50 border-red-400/50 text-red-300">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
      )}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-gray-300">Proposal Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter the title of your proposal"
              required
              className="bg-white/5 border-purple-400/30 focus:border-purple-400 focus:ring-purple-400"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-gray-300">Proposal Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your proposal..."
              className="min-h-[120px] bg-white/5 border-purple-400/30 focus:border-purple-400 focus:ring-purple-400"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="minimum-votes" className="text-gray-300">Minimum Votes Required</Label>
            <Input
              id="minimum-votes"
              type="number"
              value={minimumVotes}
              onChange={(e) => setMinimumVotes(e.target.value)}
              placeholder="e.g., 50"
              required
              className="bg-white/5 border-purple-400/30 focus:border-purple-400 focus:ring-purple-400"
            />
          </div>

          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105">
            Submit Proposal
          </Button>
        </form>
      )}
    </div>
  );
}

