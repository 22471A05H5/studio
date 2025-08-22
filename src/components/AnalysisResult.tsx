"use client";

import type { AnalyzeResumeOutput } from '@/ai/flows/analyze-resume';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Tags, LayoutTemplate } from 'lucide-react';

interface AnalysisResultProps {
  result: AnalyzeResumeOutput;
}

export function AnalysisResult({ result }: AnalysisResultProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-center font-headline">Your Resume Analysis</h2>
      
      <Card className="shadow-md bg-card">
        <CardHeader className="flex flex-row items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <Lightbulb className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-headline">General Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90 whitespace-pre-wrap leading-relaxed">{result.feedback}</p>
        </CardContent>
      </Card>
      
      <Card className="shadow-md bg-card">
        <CardHeader className="flex flex-row items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <Tags className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-headline">Missing Keywords</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {result.missingKeywords.length > 0 ? (
              result.missingKeywords.map((keyword, index) => (
                <Badge key={index} variant="secondary" className="text-base px-4 py-2 font-medium">{keyword}</Badge>
              ))
            ) : (
              <p className="text-muted-foreground">No specific missing keywords were identified. Great job!</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-md bg-card">
        <CardHeader className="flex flex-row items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <LayoutTemplate className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-headline">Formatting Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90 whitespace-pre-wrap leading-relaxed">{result.formattingSuggestions}</p>
        </CardContent>
      </Card>
    </div>
  );
}
