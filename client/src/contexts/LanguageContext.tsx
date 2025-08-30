import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'id' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translations
const translations = {
  id: {
    // Header
    'app.title': 'PlantID',
    'nav.howItWorks': 'Cara Kerja',
    'nav.about': 'Tentang',
    'nav.contact': 'Kontak',
    
    // Hero Section
    'hero.title': 'Identifikasi Tanaman Apa Saja',
    'hero.titleHighlight': 'Secara Instan',
    'hero.subtitle': 'Upload foto tanaman dan dapatkan informasi detail dengan teknologi AI canggih',
    
    // Upload Section
    'upload.title': 'Letakkan gambar tanaman Anda di sini',
    'upload.browse': 'atau klik untuk pilih file',
    'upload.formats': 'Mendukung: JPG, PNG, WebP (maksimal 10MB)',
    'upload.chooseFile': 'Pilih File',
    'upload.takePhoto': 'Ambil Foto',
    
    // Preview Section
    'preview.title': 'Pratinjau Gambar',
    'preview.ready': 'Siap Diidentifikasi',
    'preview.description': 'Klik tombol di bawah untuk memulai identifikasi tanaman',
    'preview.removeImage': 'Hapus Gambar',
    'preview.identify': 'Identifikasi Tanaman',
    'preview.identifying': 'Mengidentifikasi...',
    
    // Loading Section
    'loading.title': 'Menganalisis tanaman Anda...',
    'loading.description': 'AI kami sedang memeriksa gambar dan mengidentifikasi spesiesnya',
    
    // Results Section
    'results.title': 'Hasil Identifikasi',
    'results.newSearch': 'Pencarian Baru',
    'results.confidence': 'Skor Kepercayaan',
    'results.watering': 'Penyiraman',
    'results.light': 'Cahaya',
    'results.temperature': 'Suhu',
    'results.habitat': 'Habitat Asli',
    'results.description': 'Deskripsi Tanaman',
    'results.careTips': 'Tips Perawatan',
    
    // Error Section
    'error.title': 'Identifikasi Gagal',
    'error.tryAgain': 'Coba Lagi',
    
    // Features Section
    'features.title': 'Mengapa Pilih PlantID?',
    'features.subtitle': 'Teknologi AI canggih dikombinasikan dengan database tanaman komprehensif untuk identifikasi yang akurat',
    'features.instant.title': 'Hasil Instan',
    'features.instant.description': 'Dapatkan hasil identifikasi tanaman dalam hitungan detik menggunakan teknologi AI canggih',
    'features.database.title': 'Database Komprehensif',
    'features.database.description': 'Akses informasi tentang ribuan spesies tanaman di seluruh dunia',
    'features.care.title': 'Panduan Perawatan',
    'features.care.description': 'Dapatkan instruksi perawatan detail untuk menjaga tanaman Anda tetap sehat',
    
    // Footer
    'footer.description': 'Temukan dan pelajari tentang tanaman dengan kekuatan kecerdasan buatan. Sempurna untuk tukang kebun, ahli botani, dan pecinta tanaman.',
    'footer.product': 'Produk',
    'footer.features': 'Fitur',
    'footer.api': 'API',
    'footer.pricing': 'Harga',
    'footer.mobile': 'Aplikasi Mobile',
    'footer.support': 'Dukungan',
    'footer.help': 'Pusat Bantuan',
    'footer.contact': 'Hubungi Kami',
    'footer.privacy': 'Kebijakan Privasi',
    'footer.terms': 'Syarat Layanan',
    'footer.copyright': '© 2024 PlantID. Semua hak dilindungi. Didukung oleh Groq Cloud AI.',
    
    // Language
    'language.switch': 'English',
  },
  en: {
    // Header
    'app.title': 'PlantID',
    'nav.howItWorks': 'How it works',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Identify Any Plant',
    'hero.titleHighlight': 'Instantly',
    'hero.subtitle': 'Upload a photo of any plant and get detailed information powered by advanced AI technology',
    
    // Upload Section
    'upload.title': 'Drop your plant image here',
    'upload.browse': 'or click to browse your files',
    'upload.formats': 'Supports: JPG, PNG, WebP (max 10MB)',
    'upload.chooseFile': 'Choose File',
    'upload.takePhoto': 'Take Photo',
    
    // Preview Section
    'preview.title': 'Image Preview',
    'preview.ready': 'Ready to Identify',
    'preview.description': 'Click the button below to start plant identification',
    'preview.removeImage': 'Remove Image',
    'preview.identify': 'Identify Plant',
    'preview.identifying': 'Identifying...',
    
    // Loading Section
    'loading.title': 'Analyzing your plant...',
    'loading.description': 'Our AI is examining the image and identifying the species',
    
    // Results Section
    'results.title': 'Identification Results',
    'results.newSearch': 'New Search',
    'results.confidence': 'Confidence Score',
    'results.watering': 'Watering',
    'results.light': 'Light',
    'results.temperature': 'Temperature',
    'results.habitat': 'Native Habitat',
    'results.description': 'Plant Description',
    'results.careTips': 'Care Tips',
    
    // Error Section
    'error.title': 'Identification Failed',
    'error.tryAgain': 'Try Again',
    
    // Features Section
    'features.title': 'Why Choose PlantID?',
    'features.subtitle': 'Advanced AI technology combined with comprehensive plant database for accurate identification',
    'features.instant.title': 'Instant Results',
    'features.instant.description': 'Get plant identification results in seconds using advanced AI technology',
    'features.database.title': 'Comprehensive Database',
    'features.database.description': 'Access information on thousands of plant species worldwide',
    'features.care.title': 'Care Guidance',
    'features.care.description': 'Receive detailed care instructions to keep your plants healthy',
    
    // Footer
    'footer.description': 'Discover and learn about plants with the power of artificial intelligence. Perfect for gardeners, botanists, and plant enthusiasts.',
    'footer.product': 'Product',
    'footer.features': 'Features',
    'footer.api': 'API',
    'footer.pricing': 'Pricing',
    'footer.mobile': 'Mobile App',
    'footer.support': 'Support',
    'footer.help': 'Help Center',
    'footer.contact': 'Contact Us',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.copyright': '© 2024 PlantID. All rights reserved. Powered by Groq Cloud AI.',
    
    // Language
    'language.switch': 'Bahasa Indonesia',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('id');

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'id' || savedLanguage === 'en')) {
      setLanguageState(savedLanguage);
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}