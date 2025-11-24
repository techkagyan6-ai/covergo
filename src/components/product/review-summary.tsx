"use client";

import { useState } from "react";
import type { Review } from "@/lib/types";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Sparkles, Loader2, AlertTriangle } from "lucide-react";
import { generateReviewSummary as generateSummaryAction } from "@/actions/ai-actions";

interface ReviewSummaryProps {
  reviews: Review[];
}

export default function ReviewSummary({ reviews }: ReviewSummaryProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setError(null);
    setSummary(null);

    const reviewsText = reviews.map(r => `${r.title}: ${r.text}`).join('\n');
    
    try {
      const result = await generateSummaryAction({ reviews: reviewsText });
      setSummary(result.summary);
    } catch (e) {
      setError("Failed to generate summary. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-muted/40">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Powered Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        {summary && <p className="text-sm text-muted-foreground">{summary}</p>}
        
        {isLoading && (
          <div className="flex items-center justify-center text-sm text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating summary...
          </div>
        )}

        {error && (
            <div className="flex items-center text-sm text-destructive">
                <AlertTriangle className="mr-2 h-4 w-4" />
                {error}
            </div>
        )}

        {!summary && !isLoading && (
          <div className="flex flex-col items-center justify-center text-center gap-4">
            <p className="text-sm text-muted-foreground">Get a quick overview of what customers are saying.</p>
            <Button onClick={handleGenerateSummary} disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Generate with AI
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
