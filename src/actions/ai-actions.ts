"use server";

import { generateReviewSummary as generateSummary, type ReviewSummaryInput, type ReviewSummaryOutput } from "@/ai/flows/customer-review-summary-generation";

export async function generateReviewSummary(input: ReviewSummaryInput): Promise<ReviewSummaryOutput> {
  // Here you could add authentication or validation logic
  // to ensure only authorized users can trigger the AI flow.
  
  const output = await generateSummary(input);
  return output;
}
