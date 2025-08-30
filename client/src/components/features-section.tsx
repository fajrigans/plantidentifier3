import { Zap, Database, Leaf } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function FeaturesSection() {
  const { t } = useLanguage();
  return (
    <section className="mb-12">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-foreground mb-4">{t('features.title')}</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {t('features.subtitle')}
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl shadow-md border border-border p-6 text-center hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Zap className="text-primary text-xl" />
          </div>
          <h4 className="font-semibold text-foreground mb-2">{t('features.instant.title')}</h4>
          <p className="text-sm text-muted-foreground">
            {t('features.instant.description')}
          </p>
        </div>
        
        <div className="bg-card rounded-xl shadow-md border border-border p-6 text-center hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Database className="text-primary text-xl" />
          </div>
          <h4 className="font-semibold text-foreground mb-2">{t('features.database.title')}</h4>
          <p className="text-sm text-muted-foreground">
            {t('features.database.description')}
          </p>
        </div>
        
        <div className="bg-card rounded-xl shadow-md border border-border p-6 text-center hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Leaf className="text-primary text-xl" />
          </div>
          <h4 className="font-semibold text-foreground mb-2">{t('features.care.title')}</h4>
          <p className="text-sm text-muted-foreground">
            {t('features.care.description')}
          </p>
        </div>
      </div>
    </section>
  );
}
