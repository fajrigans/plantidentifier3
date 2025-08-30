import { useLanguage } from "@/contexts/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="text-center mb-12">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          {t('hero.title')} <span className="text-primary">{t('hero.titleHighlight')}</span>
        </h2>
        <p className="text-xl text-muted-foreground mb-8">
          {t('hero.subtitle')}
        </p>
      </div>
    </section>
  );
}
