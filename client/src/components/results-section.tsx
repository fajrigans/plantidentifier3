import { Plus, Droplets, Sun, Thermometer, Home, Info, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type PlantIdentification } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";

interface ResultsSectionProps {
  result: PlantIdentification;
  onNewSearch: () => void;
}

export default function ResultsSection({ result, onNewSearch }: ResultsSectionProps) {
  const { t } = useLanguage();
  return (
    <section className="mb-12 fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="bg-card rounded-xl shadow-lg border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-foreground">{t('results.title')}</h3>
            <Button 
              variant="secondary"
              onClick={onNewSearch}
              data-testid="button-new-search"
            >
              <Plus className="mr-2 h-4 w-4" />
              {t('results.newSearch')}
            </Button>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Image Column */}
            <div className="space-y-4">
              <img 
                src={result.imageUrl} 
                alt="Identified plant" 
                className="w-full h-80 object-cover rounded-lg shadow-md"
                data-testid="img-identified-plant"
              />
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">{t('results.confidence')}</span>
                  <span className="text-sm font-bold text-primary" data-testid="text-confidence">
                    {result.confidence}
                  </span>
                </div>
                <div className="w-full bg-border rounded-full h-2 mt-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: result.confidence || '0%' }}
                  ></div>
                </div>
              </div>
            </div>
            
            {/* Information Column */}
            <div className="space-y-6">
              {/* Plant Name */}
              <div className="bg-muted rounded-lg p-6">
                <h4 className="text-2xl font-bold text-foreground mb-2" data-testid="text-plant-name">
                  {result.plantName}
                </h4>
                <p className="text-lg text-muted-foreground italic mb-3" data-testid="text-scientific-name">
                  {result.scientificName}
                </p>
                {result.commonNames && result.commonNames.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {result.commonNames.map((name, index) => (
                      <span 
                        key={index}
                        className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                        data-testid={`text-common-name-${index}`}
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Plant Information Grid */}
              <div className="plant-info-grid">
                {result.careInstructions?.watering && (
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <Droplets className="text-primary mr-2 h-5 w-5" />
                      <h5 className="font-semibold text-foreground">{t('results.watering')}</h5>
                    </div>
                    <p className="text-sm text-muted-foreground" data-testid="text-watering">
                      {result.careInstructions.watering}
                    </p>
                  </div>
                )}
                
                {result.careInstructions?.light && (
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <Sun className="text-primary mr-2 h-5 w-5" />
                      <h5 className="font-semibold text-foreground">{t('results.light')}</h5>
                    </div>
                    <p className="text-sm text-muted-foreground" data-testid="text-light">
                      {result.careInstructions.light}
                    </p>
                  </div>
                )}
                
                {result.careInstructions?.temperature && (
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <Thermometer className="text-primary mr-2 h-5 w-5" />
                      <h5 className="font-semibold text-foreground">{t('results.temperature')}</h5>
                    </div>
                    <p className="text-sm text-muted-foreground" data-testid="text-temperature">
                      {result.careInstructions.temperature}
                    </p>
                  </div>
                )}
                
                {result.habitat && (
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <Home className="text-primary mr-2 h-5 w-5" />
                      <h5 className="font-semibold text-foreground">{t('results.habitat')}</h5>
                    </div>
                    <p className="text-sm text-muted-foreground" data-testid="text-habitat">
                      {result.habitat}
                    </p>
                  </div>
                )}
              </div>
              
              {/* Detailed Description */}
              {result.description && (
                <div className="bg-muted rounded-lg p-6">
                  <h5 className="font-semibold text-foreground mb-3 flex items-center">
                    <Info className="text-primary mr-2 h-5 w-5" />
                    {t('results.description')}
                  </h5>
                  <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-description">
                    {result.description}
                  </p>
                </div>
              )}
              
              {/* Care Tips */}
              {result.careInstructions?.tips && result.careInstructions.tips.length > 0 && (
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                  <h5 className="font-semibold text-foreground mb-2 flex items-center">
                    <Lightbulb className="text-accent mr-2 h-5 w-5" />
                    {t('results.careTips')}
                  </h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {result.careInstructions.tips.map((tip, index) => (
                      <li key={index} data-testid={`text-tip-${index}`}>
                        • {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
