import { Header } from '@/components/Header';
import { ResumeAnalyzer } from '@/components/ResumeAnalyzer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 font-headline text-primary">
            Optimize Your Resume for ATS
          </h1>
          <p className="text-lg md:text-xl text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Upload your resume and get instant AI-powered feedback to beat the bots and land more interviews.
          </p>
          <ResumeAnalyzer />
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>Powered by Firebase and Genkit AI</p>
      </footer>
    </div>
  );
}
