import { useState, useEffect } from "react";
import { Download, X, Share, PlusSquare, Monitor, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const InstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);

  useEffect(() => {
    // Detect environment
    const ua = navigator.userAgent;
    const isIOSDevice = /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
    const isAndroidDevice = /Android/.test(ua);
    setIsIOS(isIOSDevice);
    setIsAndroid(isAndroidDevice);
    setIsInIframe(window.self !== window.top);

    const checkStatus = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone;
      setIsInstalled(!!isStandalone);
    };

    checkStatus();

    const handler = (e: any) => {
      console.log('beforeinstallprompt event fired');
      e.preventDefault();
      setDeferredPrompt(e);
      // Auto-show modal
      setTimeout(() => setShowModal(true), 1500);
    };

    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowModal(false);
    });

    (window as any).dispatchInstallPrompt = () => setShowModal(true);

    // If no event fires after 5 seconds and not installed, show modal anyway for visibility
    const timeout = setTimeout(() => {
      if (!isInstalled) setShowModal(true);
    }, 5000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      clearTimeout(timeout);
    };
  }, [isInstalled]);

  const handleInstallNow = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setDeferredPrompt(null);
          setShowModal(false);
        }
      } catch (err) {
        console.error('Installation failed', err);
      }
    } else if (isInIframe) {
      // Direct user to open in new tab if in iframe
      alert("Installation is blocked inside the preview frame. Please open the application in a new tab first.");
    }
  };

  if (isInstalled) return null;

  return (
    <>
      {/* Permanent Small Floating Button (Always Visible) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-6 right-6 z-[90]"
      >
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-3 bg-capri-blue text-black font-black px-6 py-4 rounded-full shadow-[0_0_30px_rgba(0,191,255,0.5)] hover:scale-105 active:scale-95 transition-all group pointer-events-auto"
        >
          <Download className="w-5 h-5" />
          <span className="hidden sm:inline tracking-tighter">INSTALL APP</span>
        </button>
      </motion.div>

      {/* Main Installation Overlay */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="ms-glass w-full max-w-2xl p-8 rounded-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-capri-blue" />
              
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col md:flex-row items-center gap-8 pt-4">
                <div className="bg-capri-blue w-24 h-24 shrink-0 rounded-2xl flex items-center justify-center font-black text-black text-4xl shadow-2xl">
                  J3R
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-bold text-white mb-2">Install J3R Systems</h2>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Elevate your workflow with our integrated AI ecosystem. Install for offline access and native performance.
                  </p>

                  <div className="space-y-4">
                    {isInIframe ? (
                      <div className="bg-red-500/20 border border-red-500/50 p-4 rounded-xl text-left">
                        <p className="text-sm text-red-200">
                          <span className="font-bold">Notice:</span> You are currently in a preview frame. Please open the app in a <span className="font-bold">New Tab</span> using the button in the top right to enable installation.
                        </p>
                      </div>
                    ) : (
                      <>
                        {isIOS ? (
                          <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-left">
                            <p className="text-sm text-gray-300">
                              1. Tap the <span className="text-white font-bold inline-flex items-center gap-1"><Share className="w-4 h-4 text-capri-blue" /> Share</span> icon.
                            </p>
                            <p className="text-sm text-gray-300">
                              2. Select <span className="text-white font-bold inline-flex items-center gap-1"><PlusSquare className="w-4 h-4 text-capri-blue" /> "Add to Home Screen"</span>.
                            </p>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-4">
                            <button
                              onClick={handleInstallNow}
                              className="w-full md:w-auto bg-capri-blue text-black font-black px-8 py-4 rounded-lg flex items-center justify-center gap-3 hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transition-all active:scale-95"
                            >
                              <Download className="w-5 h-5" />
                              INSTALL NOW
                            </button>
                            
                            {!deferredPrompt && (
                              <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-left">
                                <p className="text-xs text-gray-400 mb-2 font-bold uppercase tracking-widest">Manual Installation Fallback</p>
                                <p className="text-sm text-gray-300">
                                  If the button above does not trigger, please:
                                </p>
                                <ul className="text-sm text-gray-400 list-disc ml-5 mt-2 space-y-1">
                                  <li>Open your browser menu (<span className="text-white">⋮</span> or <span className="text-white">⋯</span>)</li>
                                  <li>Click <span className="text-white font-bold">"Install app"</span> or <span className="text-white font-bold">"Add to Home screen"</span></li>
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  <div className="w-full mt-8 flex items-center gap-6 text-[10px] text-gray-500 uppercase tracking-widest justify-center md:justify-start">
                    <div className="flex items-center gap-1"><Monitor className="w-3 h-3" /> desktop optimization</div>
                    <div className="flex items-center gap-1"><Smartphone className="w-3 h-3" /> mobile native</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>

  );
};

