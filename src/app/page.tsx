'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { HeroSection } from '@/components/hero-section';
import { UploadCard } from '@/components/upload-card';
import { EditorPanel, EditorSettings } from '@/components/editor-panel';
import { PreviewPanel } from '@/components/preview-panel';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { toJpeg } from 'html-to-image';
import { TextStyle } from '@/components/text-controls';
import { COLORS } from '@/components/color-picker';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [settings, setSettings] = useState<EditorSettings>({
    intensity: 50,
    grain: 20,
    vignette: 30,
    tone: 'warm',
  });

  // Card State
  const [cardTitle, setCardTitle] = useState('');
  const [cardDate, setCardDate] = useState('');
  const [cardBackground, setCardBackground] = useState(COLORS[1].value); // Default Sky Blue
  const [textStyle, setTextStyle] = useState<TextStyle>({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
  });

  const previewRef = useRef<HTMLDivElement>(null);

  // Cleanup URLs on unmount or change
  useEffect(() => {
    return () => {
      if (originalUrl) URL.revokeObjectURL(originalUrl);
      if (processedUrl) URL.revokeObjectURL(processedUrl);
    };
  }, [originalUrl, processedUrl]);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    const url = URL.createObjectURL(selectedFile);
    setOriginalUrl(url);
    setProcessedUrl(null); // Reset processed image

    // Trigger initial processing
    processImage(selectedFile, settings);
  };

  const processImage = useCallback(async (currentFile: File, currentSettings: EditorSettings) => {
    if (!currentFile) return;

    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append('file', currentFile);
      formData.append('settings', JSON.stringify(currentSettings));

      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Processing failed');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      // Revoke old processed URL to avoid memory leaks
      setProcessedUrl(prev => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });

    } catch (error) {
      console.error(error);
      toast.error('Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleSettingsChange = useCallback((newSettings: EditorSettings) => {
    setSettings(newSettings);
    if (file) {
      processImage(file, newSettings);
    }
  }, [file, processImage]);

  const handleDownload = async () => {
    if (!processedUrl) {
      toast.error('Please wait for the image to finish processing.');
      return;
    }

    if (previewRef.current) {
      try {
        toast.info('Generating your card...');

        // Small delay to ensure DOM is fully rendered
        await new Promise(resolve => setTimeout(resolve, 100));

        const dataUrl = await toJpeg(previewRef.current, {
          quality: 0.95,
          pixelRatio: 2,
          cacheBust: true,
          backgroundColor: '#ffffff'
        });

        // Convert data URL to blob for proper download
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `retro-card-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Clean up
        URL.revokeObjectURL(url);

        toast.success('Card downloaded successfully!');
      } catch (err) {
        console.error('Download failed:', err);
        toast.error('Failed to generate card. Downloading image only...');

        // Fallback: download just the processed image
        await downloadBlob(processedUrl, `retro-edit-${Date.now()}.jpg`);
        toast.success('Image downloaded!');
      }
    } else {
      // No card ref, just download the image
      await downloadBlob(processedUrl, `retro-edit-${Date.now()}.jpg`);
      toast.success('Image downloaded!');
    }
  };

  // Helper function to download blob URLs with proper filenames
  const downloadBlob = async (blobUrl: string, filename: string) => {
    try {
      const response = await fetch(blobUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up
      setTimeout(() => URL.revokeObjectURL(url), 100);
    } catch (error) {
      console.error('Download error:', error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <HeroSection />

      <div id="editor" className="container mx-auto px-4 py-12 scroll-mt-24">

        {!file ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <UploadCard onFileSelect={handleFileSelect} />
          </motion.div>
        ) : (
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Editor Controls - Left Side (or Top on mobile) */}
            <div className="lg:col-span-4 order-2 lg:order-1 h-fit sticky top-24">
              <EditorPanel
                onSettingsChange={handleSettingsChange}
                isProcessing={isProcessing}
                onDownload={handleDownload}
                canDownload={!!processedUrl}

                // Card Props
                cardTitle={cardTitle}
                onCardTitleChange={setCardTitle}
                cardDate={cardDate}
                onCardDateChange={setCardDate}
                cardBackground={cardBackground}
                onCardBackgroundChange={setCardBackground}
                textStyle={textStyle}
                onTextStyleChange={setTextStyle}
              />
              <div className="mt-4 text-center">
                <button
                  onClick={() => {
                    setFile(null);
                    setOriginalUrl(null);
                    setProcessedUrl(null);
                    setCardTitle('');
                    setCardDate('');
                  }}
                  className="text-sm text-muted-foreground hover:text-destructive transition-colors underline decoration-dotted"
                >
                  Upload a different photo
                </button>
              </div>
            </div>

            {/* Preview - Right Side (or Bottom on mobile) */}
            <div className="lg:col-span-8 order-1 lg:order-2 min-h-[500px]">
              <PreviewPanel
                originalUrl={originalUrl}
                processedUrl={processedUrl}
                isProcessing={isProcessing}

                // Card Props
                cardTitle={cardTitle}
                cardDate={cardDate}
                cardBackground={cardBackground}
                textStyle={textStyle}
                previewRef={previewRef}
              />
            </div>
          </motion.div>
        )}

      </div>

      {/* How it works section */}
      <section id="how-it-works" className="py-20 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif mb-12">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6 bg-card rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="font-semibold mb-2">Upload</h3>
              <p className="text-muted-foreground text-sm">Select any photo from your device. We support high-quality uploads.</p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="font-semibold mb-2">Edit & Design</h3>
              <p className="text-muted-foreground text-sm">Apply retro filters and design a beautiful card with custom text and colors.</p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="font-semibold mb-2">Download</h3>
              <p className="text-muted-foreground text-sm">Get your transformed vintage card instantly, ready for social media.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
