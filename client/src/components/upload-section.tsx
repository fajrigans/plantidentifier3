import { useRef, useState } from "react";
import { CloudUpload, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface UploadSectionProps {
  onFileSelect: (file: File) => void;
}

export default function UploadSection({ onFileSelect }: UploadSectionProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPG, PNG, WebP)');
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }

    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleCameraClick = () => {
    cameraInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  return (
    <section className="mb-12">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card rounded-xl shadow-lg border border-border p-8">
          <div 
            className={`upload-area border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer ${isDragOver ? 'dragover' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={handleClick}
            data-testid="upload-area"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
                <CloudUpload className="text-2xl text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {t('upload.title')}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {t('upload.browse')}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t('upload.formats')}
                </p>
              </div>
              <div className="flex gap-3">
                <Button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors" data-testid="button-choose-file">
                  {t('upload.chooseFile')}
                </Button>
                <Button 
                  variant="outline"
                  className="px-6 py-3 rounded-lg font-medium border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors" 
                  onClick={handleCameraClick}
                  data-testid="button-take-photo"
                >
                  <Camera className="mr-2 h-4 w-4" />
                  {t('upload.takePhoto')}
                </Button>
              </div>
            </div>
          </div>
          
          <input 
            type="file" 
            ref={fileInputRef}
            className="hidden" 
            accept="image/*"
            onChange={handleFileInputChange}
            data-testid="input-file"
          />
          <input 
            type="file" 
            ref={cameraInputRef}
            className="hidden" 
            accept="image/*"
            capture="environment"
            onChange={handleFileInputChange}
            data-testid="input-camera"
          />
        </div>
      </div>
    </section>
  );
}
