import { Sprout } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LoadingSection() {
  const { t } = useLanguage();
  return (
    <section className="mb-12">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card rounded-xl shadow-lg border border-border p-8 text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center pulse-ring">
                <Sprout className="text-2xl text-primary-foreground" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {t('loading.title')}
              </h3>
              <p className="text-muted-foreground">
                {t('loading.description')}
              </p>
            </div>
            <div className="w-full max-w-xs bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full animate-pulse w-3/5"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
