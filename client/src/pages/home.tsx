import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { type PlantIdentification } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";

import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import UploadSection from "@/components/upload-section";
import PreviewSection from "@/components/preview-section";
import LoadingSection from "@/components/loading-section";
import ResultsSection from "@/components/results-section";
import ErrorSection from "@/components/error-section";
import FeaturesSection from "@/components/features-section";
import Footer from "@/components/footer";

type ViewState = 'upload' | 'preview' | 'loading' | 'results' | 'error';

export default function Home() {
  const { language } = useLanguage();
  const [currentView, setCurrentView] = useState<ViewState>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [identificationResult, setIdentificationResult] = useState<PlantIdentification | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  
  const { toast } = useToast();

  const identifyMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      
      // Pass language preference in header
      const headers: Record<string, string> = {};
      if (language === 'en') {
        headers['Accept-Language'] = 'en';
      } else {
        headers['Accept-Language'] = 'id';
      }
      
      const response = await fetch('/api/identify', {
        method: 'POST',
        headers,
        body: formData,
        credentials: 'include',
      });
      
      if (!response.ok) {
        const text = (await response.text()) || response.statusText;
        throw new Error(`${response.status}: ${text}`);
      }
      
      return response.json();
    },
    onSuccess: (data: PlantIdentification) => {
      setIdentificationResult(data);
      setCurrentView('results');
      toast({
        title: "Plant Identified!",
        description: `Successfully identified: ${data.plantName}`,
      });
    },
    onError: (error: Error) => {
      let errorMessage = 'Failed to identify plant. Please try again.';
      let toastTitle = "Identification Failed";
      
      // Handle specific error types
      if (error.message.includes('quota') || error.message.includes('limit') || error.message.includes('exceeded')) {
        errorMessage = 'API usage limit reached. Please wait a few minutes and try again, or check your Gemini API quota.';
        toastTitle = "Rate Limit Exceeded";
      } else if (error.message.includes('API key') || error.message.includes('Invalid')) {
        errorMessage = 'API configuration error. Please check your Gemini API key settings.';
        toastTitle = "API Key Error";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setErrorMessage(errorMessage);
      setCurrentView('error');
      toast({
        title: toastTitle,
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setCurrentView('preview');
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl('');
    }
    setCurrentView('upload');
  };

  const handleIdentifyPlant = () => {
    if (!selectedFile) return;
    
    setCurrentView('loading');
    identifyMutation.mutate(selectedFile);
  };

  const handleNewSearch = () => {
    handleRemoveImage();
    setIdentificationResult(null);
    setErrorMessage('');
  };

  const handleRetry = () => {
    setCurrentView('upload');
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentView === 'upload' && <HeroSection />}
        
        {currentView === 'upload' && (
          <UploadSection onFileSelect={handleFileSelect} />
        )}
        
        {currentView === 'preview' && previewUrl && (
          <PreviewSection 
            imageUrl={previewUrl}
            onRemove={handleRemoveImage}
            onIdentify={handleIdentifyPlant}
            isIdentifying={identifyMutation.isPending}
          />
        )}
        
        {currentView === 'loading' && <LoadingSection />}
        
        {currentView === 'results' && identificationResult && (
          <ResultsSection 
            result={identificationResult}
            onNewSearch={handleNewSearch}
          />
        )}
        
        {currentView === 'error' && (
          <ErrorSection 
            message={errorMessage}
            onRetry={handleRetry}
          />
        )}
        
        <FeaturesSection />
      </main>
      
      <Footer />
    </div>
  );
}
