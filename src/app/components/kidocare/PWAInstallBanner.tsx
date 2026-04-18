import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Smartphone } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PWAInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed (running in standalone mode)
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setInstalled(true);
      return;
    }

    // Check if dismissed recently
    const dismissed = localStorage.getItem('pwa-banner-dismissed');
    if (dismissed) {
      const dismissedAt = new Date(dismissed);
      const daysSince = (Date.now() - dismissedAt.getTime()) / (1000 * 60 * 60 * 24);
      if (daysSince < 7) return; // Don't show again for 7 days
    }

    // Detect iOS (Safari doesn't support beforeinstallprompt)
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    if (isIOSDevice) {
      setIsIOS(true);
      setTimeout(() => setShowBanner(true), 3000);
      return;
    }

    // Android / Chrome — listen for install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setTimeout(() => setShowBanner(true), 3000);
    };

    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => {
      setShowBanner(false);
      setInstalled(true);
    });

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (isIOS) {
      setShowIOSGuide(true);
      return;
    }
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowBanner(false);
    localStorage.setItem('pwa-banner-dismissed', new Date().toISOString());
  };

  if (installed) return null;

  return (
    <>
      {/* Install Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[60] p-4 pb-safe"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl shadow-black/20 border border-border overflow-hidden">
              <div className="flex items-center gap-4 p-4">
                {/* App Icon */}
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30">
                  <svg className="w-8 h-8 text-white" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="13" r="7" fill="white"/>
                    <circle cx="13" cy="11" r="1.5" fill="#7C3AED"/>
                    <circle cx="19" cy="11" r="1.5" fill="#7C3AED"/>
                    <path d="M12 15.5 Q16 19 20 15.5" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                    <path d="M16 26 L12 22 Q9 19 12 17.5 Q14.5 16 16 18.5 Q17.5 16 20 17.5 Q23 19 20 22 Z" fill="#F59E0B"/>
                  </svg>
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-foreground text-sm">Install Kiddocare</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Add to home screen for quick access — works like an app!
                  </p>
                </div>

                {/* Close */}
                <button
                  onClick={handleDismiss}
                  className="w-7 h-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0 hover:bg-muted/80 transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>

              {/* Action bar */}
              <div className="flex gap-2 px-4 pb-4">
                <button
                  onClick={handleDismiss}
                  className="flex-1 py-2.5 rounded-xl border border-border text-sm text-muted-foreground hover:bg-muted/50 transition-colors"
                >
                  Not now
                </button>
                <button
                  onClick={handleInstall}
                  className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors active:scale-[0.98]"
                >
                  <Download className="w-4 h-4" />
                  Install Free
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* iOS Guide Modal */}
      <AnimatePresence>
        {showIOSGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/60 flex items-end sm:items-center justify-center p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-foreground">Install on iPhone</h3>
                <button onClick={() => setShowIOSGuide(false)} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4">
                {[
                  { step: '1', text: 'Tap the Share button at the bottom of Safari', icon: '📤' },
                  { step: '2', text: 'Scroll down and tap "Add to Home Screen"', icon: '➕' },
                  { step: '3', text: 'Tap "Add" in the top right corner', icon: '✅' },
                ].map(({ step, text, icon }) => (
                  <div key={step} className="flex items-center gap-4 p-3 bg-muted/40 rounded-xl">
                    <span className="text-2xl">{icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-primary uppercase tracking-wider">Step {step}</p>
                      <p className="text-sm text-foreground">{text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 p-3 bg-secondary rounded-xl">
                <p className="text-xs text-primary text-center">
                  Kiddocare will appear on your iPhone home screen like a real app 🎉
                </p>
              </div>

              <button
                onClick={() => setShowIOSGuide(false)}
                className="w-full mt-4 py-3 bg-primary text-white rounded-xl text-sm hover:bg-primary/90 transition-colors"
              >
                Got it!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
