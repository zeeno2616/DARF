"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2, Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { createSupabaseClient } from "@/lib/supabase/client";

const steps = [
  { id: "01", name: "Details", fields: ["title", "description"] },
  { id: "02", name: "Milestones" },
  { id: "03", name: "Payouts" },
  { id: "04", name: "Launch" },
];

export default function SubmitProposalPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    milestones: [{ title: "", description: "", date: "" }],
    fundingGoal: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createSupabaseClient();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleMilestoneChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newMilestones = [...formData.milestones];
    newMilestones[index] = { ...newMilestones[index], [name]: value };
    setFormData((prev) => ({ ...prev, milestones: newMilestones }));
  };

  const addMilestone = () => {
    setFormData((prev) => ({
      ...prev,
      milestones: [...prev.milestones, { title: "", description: "", date: "" }],
    }));
  };

  const removeMilestone = (index: number) => {
    const newMilestones = formData.milestones.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, milestones: newMilestones }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const { data } = await supabase.auth.getSession();
    if (!data?.session) {
      setError("You must be logged in to create a project.");
      return;
    }
    const user = data.session.user;

    const creator_id = user.id;

    const payload = {
      ...formData,
      creator_id,
      fundingGoal: parseInt(formData.fundingGoal, 10),
    };

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || "An unknown error occurred");
      }

      setSubmitted(true);

      // Reset form after a few seconds
      setTimeout(() => {
        setSubmitted(false);
        setCurrentStep(0);
        setFormData({
          title: "",
          description: "",
          milestones: [{ title: "", description: "", date: "" }],
          fundingGoal: "",
        });
      }, 5000);

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl text-white">
      <h1 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
        Create a New Project
      </h1>

      {/* Stepper */}
      <div className="flex justify-between items-center mb-12">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold border-2",
                  index === currentStep ? "bg-purple-600 border-purple-400" :
                  index < currentStep ? "bg-green-600 border-green-400" : "bg-gray-700 border-gray-600"
                )}
              >
                {index < currentStep ? <Check className="w-6 h-6" /> : step.id}
              </div>
              <p className="mt-2 text-sm font-semibold">{step.name}</p>
            </div>
            {index < steps.length - 1 && <div className="flex-1 h-1 bg-gray-700 mx-4"></div>}
          </React.Fragment>
        ))}
      </div>

      {submitted ? (
        <Alert className="bg-green-900/50 border-green-400/50 text-green-300">
          <CheckCircle2 className="h-4 w-4 text-green-400" />
          <AlertTitle>Success!</AlertTitle>
          <AlertDescription>Your proposal has been submitted successfully.</AlertDescription>
        </Alert>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-purple-400/20 shadow-lg">
          {error && (
            <Alert variant="destructive" className="bg-red-900/50 border-red-400/50 text-red-300">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Step 1: Details */}
          {currentStep === 0 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="title" className="text-gray-300">Project Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter the title of your project"
                  required
                  className="bg-white/5 border-purple-400/30 focus:border-purple-400 focus:ring-purple-400"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-gray-300">Project Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your project..."
                  className="min-h-[120px] bg-white/5 border-purple-400/30 focus:border-purple-400 focus:ring-purple-400"
                />
              </div>
            </>
          )}

          {/* Step 2: Milestones */}
          {currentStep === 1 && (
            <div>
              <Label className="text-lg font-semibold text-gray-300">Project Milestones</Label>
              <p className="text-sm text-gray-400 mb-4">Define the key milestones for your project.</p>
              {formData.milestones.map((milestone, index) => (
                <div key={index} className="space-y-3 bg-white/5 p-4 rounded-lg mb-4 border border-purple-400/20 relative">
                   <Label htmlFor={`milestone-title-${index}`} className="text-sm font-medium text-gray-300">Milestone {index + 1}</Label>
                  <Input
                    id={`milestone-title-${index}`}
                    name="title"
                    value={milestone.title}
                    onChange={(e) => handleMilestoneChange(index, e)}
                    placeholder="Milestone Title"
                    required
                    className="bg-white/5 border-purple-400/30"
                  />
                  <Textarea
                    id={`milestone-description-${index}`}
                    name="description"
                    value={milestone.description}
                    onChange={(e) => handleMilestoneChange(index, e)}
                    placeholder="Description"
                    className="min-h-[80px] bg-white/5 border-purple-400/30"
                  />
                  <Input
                    id={`milestone-date-${index}`}
                    name="date"
                    type="date"
                    value={milestone.date}
                    onChange={(e) => handleMilestoneChange(index, e)}
                    className="bg-white/5 border-purple-400/30"
                  />
                  {formData.milestones.length > 1 && (
                    <Button type="button" size="icon" variant="destructive" onClick={() => removeMilestone(index)} className="absolute top-2 right-2 w-7 h-7 bg-red-800/80 hover:bg-red-700">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" onClick={addMilestone} variant="outline" className="w-full mt-4 border-purple-400/30 hover:bg-white/10">
                Add Milestone
              </Button>
            </div>
          )}

          {/* Step 3: Payouts */}
          {currentStep === 2 && (
            <div>
              <Label className="text-lg font-semibold text-gray-300">Funding & Payouts</Label>
              <p className="text-sm text-gray-400 mb-4">Specify the funding goal for your project.</p>
              <div className="space-y-2">
                <Label htmlFor="fundingGoal" className="text-gray-300">Funding Goal (in USD)</Label>
                <Input
                  id="fundingGoal"
                  type="number"
                  value={formData.fundingGoal}
                  onChange={handleChange}
                  placeholder="e.g., 50000"
                  required
                  className="bg-white/5 border-purple-400/30 focus:border-purple-400 focus:ring-purple-400"
                />
              </div>
            </div>
          )}

          {/* Step 4: Launch */}
          {currentStep === 3 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-300">Review & Launch</h3>
              <p className="text-sm text-gray-400 mb-6">Youre all set! Review your project details below before submitting.</p>
              
              <div className="space-y-4 bg-white/5 p-6 rounded-lg border border-purple-400/20">
                {/* Project Details Summary */}
                <div>
                  <h4 className="font-bold text-purple-300">Project Details</h4>
                  <p><span className="font-semibold">Title:</span> {formData.title}</p>
                  <p><span className="font-semibold">Description:</span> {formData.description}</p>
                </div>

                <hr className="border-purple-400/20" />

                {/* Payouts Summary */}
                <div>
                  <h4 className="font-bold text-purple-300">Funding</h4>
                  <p><span className="font-semibold">Goal:</span> ${parseInt(formData.fundingGoal || "0", 10).toLocaleString()}</p>
                </div>

                <hr className="border-purple-400/20" />

                {/* Milestones Summary */}
                <div>
                  <h4 className="font-bold text-purple-300">Milestones</h4>
                  <ul className="list-disc list-inside space-y-2">
                    {formData.milestones.map((milestone, index) => (
                      <li key={index}>
                        <span className="font-semibold">{milestone.title || `Milestone ${index + 1}`}</span>
                        {milestone.date && ` (Target: ${milestone.date})`}
                        <p className="pl-4 text-sm text-gray-400">{milestone.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {/* Navigation */}
          <div className="flex justify-between pt-6">
            <Button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="bg-gray-600 hover:bg-gray-700"
            >
              Back
            </Button>
            {currentStep < steps.length - 1 ? (
              <Button type="button" onClick={handleNext} className="bg-purple-600 hover:bg-purple-700">
                Next
              </Button>
            ) : (
              <Button type="submit" className="bg-green-600 hover:bg-green-700">
                Submit Project
              </Button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}


