"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2 } from "lucide-react";

export default function SubmitProposalPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [fundingRequired, setFundingRequired] = useState("");
  const [timeline, setTimeline] = useState("");
  const [teamMembers, setTeamMembers] = useState("");
  const [institution, setInstitution] = useState("");
  const [previousWork, setPreviousWork] = useState("");
  const [expectedOutcomes, setExpectedOutcomes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend
    console.log({
      title,
      description,
      status,
      fundingRequired,
      timeline,
      teamMembers,
      institution,
      previousWork,
      expectedOutcomes,
    });
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setTitle("");
      setDescription("");
      setStatus("");
      setFundingRequired("");
      setTimeline("");
      setTeamMembers("");
      setInstitution("");
      setPreviousWork("");
      setExpectedOutcomes("");
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Submit a Research Proposal</h1>

      {submitted ? (
        <Alert className="bg-green-50 border-green-200">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">Success!</AlertTitle>
          <AlertDescription className="text-green-700">
            Your proposal has been submitted successfully. It will be reviewed by the community.
          </AlertDescription>
        </Alert>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 bg-card p-6 rounded-lg border shadow-sm">
          <div className="space-y-2">
            <Label htmlFor="title">Project Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter the title of your research project"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Project Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your research project, its goals, methodology, and expected outcomes..."
              className="min-h-[120px]"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="status">Current Status</Label>
              <Select value={status} onValueChange={setStatus} required>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select current stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="concept">Concept/Idea Stage</SelectItem>
                  <SelectItem value="early">Early Research</SelectItem>
                  <SelectItem value="prototype">Prototype/Proof of Concept</SelectItem>
                  <SelectItem value="development">In Development</SelectItem>
                  <SelectItem value="testing">Testing Phase</SelectItem>
                  <SelectItem value="scaling">Ready for Scaling</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="funding">Funding Required (USD)</Label>
              <Input
                id="funding"
                type="number"
                value={fundingRequired}
                onChange={(e) => setFundingRequired(e.target.value)}
                placeholder="e.g., 50000"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeline">Project Timeline</Label>
            <Select value={timeline} onValueChange={setTimeline} required>
              <SelectTrigger id="timeline">
                <SelectValue placeholder="Select estimated duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3months">Less than 3 months</SelectItem>
                <SelectItem value="6months">3-6 months</SelectItem>
                <SelectItem value="1year">6-12 months</SelectItem>
                <SelectItem value="2years">1-2 years</SelectItem>
                <SelectItem value="3years">2-3 years</SelectItem>
                <SelectItem value="5years">3-5 years</SelectItem>
                <SelectItem value="longterm">5+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="team">Research Team</Label>
            <Textarea
              id="team"
              value={teamMembers}
              onChange={(e) => setTeamMembers(e.target.value)}
              placeholder="List team members, their roles, and relevant expertise/qualifications..."
              className="min-h-[100px]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="institution">Institution/Organization</Label>
            <Input
              id="institution"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="University, research lab, or organization name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="previous">Previous Work & Achievements</Label>
            <Textarea
              id="previous"
              value={previousWork}
              onChange={(e) => setPreviousWork(e.target.value)}
              placeholder="Describe relevant previous work, publications, or achievements by the team..."
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="outcomes">Expected Outcomes & Impact</Label>
            <Textarea
              id="outcomes"
              value={expectedOutcomes}
              onChange={(e) => setExpectedOutcomes(e.target.value)}
              placeholder="Describe the expected outcomes and potential impact of this research..."
              className="min-h-[100px]"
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
