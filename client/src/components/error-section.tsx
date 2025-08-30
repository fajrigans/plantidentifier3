import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface ErrorSectionProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorSection({ message, onRetry }: ErrorSectionProps) {
  const { t } = useLanguage();
  return (
    <section className="mb-12">
      <div className="max-w-2xl mx-auto">
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center">
              <AlertTriangle className="text-2xl text-destructive" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-destructive mb-2">
                {t('error.title')}
              </h3>
              <p className="text-muted-foreground mb-4" data-testid="text-error-message">
                {message}
              </p>
              <Button 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                onClick={onRetry}
                data-testid="button-retry"
              >
                {t('error.tryAgain')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
