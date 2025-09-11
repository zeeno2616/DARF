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
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Submit a New Proposal
      </h1>

      {submitted ? (
        <Alert className="bg-green-50 border-green-200">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">Success!</AlertTitle>
          <AlertDescription className="text-green-700">
            Your proposal has been submitted successfully.
          </AlertDescription>
        </Alert>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-card p-6 rounded-lg border shadow-sm"
        >
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
      )}
          <div className="space-y-2">
            <Label htmlFor="title">Proposal Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter the title of your proposal"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Proposal Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your proposal..."
              className="min-h-[120px"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="minimum-votes">Minimum Votes Required</Label>
            <Input
              id="minimum-votes"
              type="number"
              value={minimumVotes}
              onChange={(e) => setMinimumVotes(e.target.value)}
              placeholder="e.g., 50"
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Submit Proposal
          </Button>
        </form>
      )}
    </div>
  );
}

