'use server';

import { analyzeResume, AnalyzeResumeOutput } from '@/ai/flows/analyze-resume';

export async function handleResumeAnalysis(
  resumeDataUri: string
): Promise<{ data: AnalyzeResumeOutput | null; error: string | null }> {
  if (!resumeDataUri) {
    return { data: null, error: 'Resume data is missing.' };
  }
  
  try {
    const result = await analyzeResume({ resumeDataUri });
    return { data: result, error: null };
  } catch (e) {
    console.error('Error during resume analysis:', e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred during analysis.';
    return { data: null, error: errorMessage };
  }
}
