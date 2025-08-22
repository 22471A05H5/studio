"use client";

import { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { handleResumeAnalysis } from '@/app/actions';
import type { AnalyzeResumeOutput } from '@/ai/flows/analyze-resume';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UploadCloud, Loader2, FileText } from 'lucide-react';
import { AnalysisResult } from './AnalysisResult';

export function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeResumeOutput | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleDrag = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);
  
  const handleAnalyze = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please upload your resume to begin analysis.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      const { data, error } = await handleResumeAnalysis(base64);

      if (error) {
        toast({
          title: "Analysis Failed",
          description: error,
          variant: "destructive",
        });
      } else if (data) {
        setAnalysisResult(data);
      }
      setIsLoading(false);
    };
    reader.onerror = () => {
        toast({
            title: "File Read Error",
            description: "Could not read the selected file.",
            variant: "destructive",
        });
        setIsLoading(false);
    };
  };

  const resetState = () => {
    setFile(null);
    setAnalysisResult(null);
  };
  
  if (analysisResult) {
    return (
      <div>
        <AnalysisResult result={analysisResult} />
        <div className="text-center mt-8">
            <Button onClick={resetState}>Analyze Another Resume</Button>
        </div>
      </div>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg border-2 border-primary/20">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Upload Your Resume</CardTitle>
        <CardDescription>Get AI-powered feedback to optimize it for ATS.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div 
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors duration-200 ${dragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}
        >
          <input
            type="file"
            id="resume-upload"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx"
            aria-label="Upload resume"
          />
           <div className="flex flex-col items-center justify-center pointer-events-none">
            <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">
              {dragActive ? 'Drop your resume here' : 'Drag & drop or click to upload'}
            </p>
            <p className="text-xs text-muted-foreground">PDF, DOC, DOCX up to 10MB</p>
          </div>
        </div>
        
        {file && (
            <div className="flex items-center justify-center text-sm text-foreground bg-secondary p-3 rounded-md">
                <FileText className="h-5 w-5 mr-3 text-primary"/>
                Selected file: <span className="font-semibold ml-1">{file.name}</span>
            </div>
        )}

        <Button 
          onClick={handleAnalyze} 
          disabled={isLoading || !file} 
          className="w-full" 
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Analyze Resume'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
