import { Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface PreviewSectionProps {
  imageUrl: string;
  onRemove: () => void;
  onIdentify: () => void;
  isIdentifying: boolean;
}

export default function PreviewSection({ imageUrl, onRemove, onIdentify, isIdentifying }: PreviewSectionProps) {
  const { t } = useLanguage();
  return (
    <section className="mb-12">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card rounded-xl shadow-lg border border-border p-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">{t('preview.title')}</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <img 
                src={imageUrl}
                alt="Plant preview" 
                className="w-full h-64 object-cover rounded-lg shadow-md"
                data-testid="img-preview"
              />
              <Button 
                variant="destructive"
                className="w-full"
                onClick={onRemove}
                disabled={isIdentifying}
                data-testid="button-remove-image"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                {t('preview.removeImage')}
              </Button>
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="text-center">
                <h4 className="text-lg font-medium text-foreground mb-2">{t('preview.ready')}</h4>
                <p className="text-muted-foreground mb-4">{t('preview.description')}</p>
                <Button 
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors inline-flex items-center"
                  onClick={onIdentify}
                  disabled={isIdentifying}
                  data-testid="button-identify-plant"
                >
                  <Search className="mr-2 h-4 w-4" />
                  {isIdentifying ? t('preview.identifying') : t('preview.identify')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
