'use server';

/**
 * @fileOverview Summarizes customer reviews to extract key positive and negative points.
 *
 * - generateReviewSummary - A function that generates a summary of customer reviews.
 * - ReviewSummaryInput - The input type for the generateReviewSummary function.
 * - ReviewSummaryOutput - The return type for the generateReviewSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReviewSummaryInputSchema = z.object({
  reviews: z
    .string()
    .describe('A list of customer reviews for a product, separated by newlines.'),
});

export type ReviewSummaryInput = z.infer<typeof ReviewSummaryInputSchema>;

const ReviewSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the customer reviews, highlighting key positive and negative points.'
    ),
});

export type ReviewSummaryOutput = z.infer<typeof ReviewSummaryOutputSchema>;

export async function generateReviewSummary(
  input: ReviewSummaryInput
): Promise<ReviewSummaryOutput> {
  return reviewSummaryFlow(input);
}

const reviewSummaryPrompt = ai.definePrompt({
  name: 'reviewSummaryPrompt',
  input: {schema: ReviewSummaryInputSchema},
  output: {schema: ReviewSummaryOutputSchema},
  prompt: `You are a helpful AI assistant that summarizes customer reviews for a product.

  Analyze the following reviews and provide a concise summary, highlighting the most common positive and negative points. Keep it short and sweet.

  Reviews:
  {{reviews}}`,
});

const reviewSummaryFlow = ai.defineFlow(
  {
    name: 'reviewSummaryFlow',
    inputSchema: ReviewSummaryInputSchema,
    outputSchema: ReviewSummaryOutputSchema,
  },
  async input => {
    const {output} = await reviewSummaryPrompt(input);
    return output!;
  }
);
