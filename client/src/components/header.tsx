import { Leaf, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Header() {
  const { t, language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };

  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Leaf className="text-primary-foreground text-lg" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">{t('app.title')}</h1>
          </div>
          <nav className="flex items-center space-x-6">
            <div className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.howItWorks')}</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.about')}</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.contact')}</a>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={toggleLanguage}
              className="flex items-center gap-2"
              data-testid="button-language-switch"
            >
              <Globe className="h-4 w-4" />
              {t('language.switch')}
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
