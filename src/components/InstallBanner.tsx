import { useState, useEffect } from "react";
import { Download, X, Smartphone, Share } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function getPlatform() {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent;
  const isIOS =
    /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIOS) return "ios";
  if (/android/i.test(ua)) return "android";
  if (/windows/i.test(ua)) return "windows";
  if (/macintosh/i.test(ua)) return "mac";
  return "other";
}

const IOS_STEPS = [
  { icon: <Share className="h-4 w-4" />, text: 'Tap the Share button (□↑) at the bottom of Safari' },
  { text: 'Scroll and tap "Add to Home Screen"' },
  { text: 'Tap "Add" — the app icon appears on your home screen' },
];

const GENERIC_STEPS = [
  { text: 'Open this page in Chrome or Edge' },
  { text: 'Click the install icon (⊕) in the address bar — or tap the 3-dot menu → "Install app"' },
  { text: 'Tap "Install" to confirm' },
];

export function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [installing, setInstalling] = useState(false);
  const platform = getPlatform();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(display-mode: standalone)").matches) {
      setIsInstalled(true);
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const installedHandler = () => setIsInstalled(true);

    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", installedHandler);
    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      window.removeEventListener("appinstalled", installedHandler);
    };
  }, []);

  const handleInstall = async () => {
    if (platform === "ios") {
      setShowGuide(true);
      return;
    }
    if (deferredPrompt) {
      setInstalling(true);
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
          setDeferredPrompt(null);
          setIsInstalled(true);
        }
      } finally {
        setInstalling(false);
      }
    } else {
      setShowGuide(true);
    }
  };

  if (isInstalled || dismissed) return null;

  const steps = platform === "ios" ? IOS_STEPS : GENERIC_STEPS;

  return (
    <>
      {/* Banner */}
      <div
        className="relative flex items-center gap-3 px-4 py-3.5 rounded-2xl border border-[var(--gold)]/25 overflow-hidden"
        style={{ background: "linear-gradient(135deg, oklch(0.13_0.025_52) 0%, oklch(0.17_0.035_48) 100%)" }}
      >
        {/* Subtle gold shimmer */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ background: "var(--gradient-gold)" }}
        />

        {/* Icon */}
        <div
          className="shrink-0 h-12 w-12 rounded-xl grid place-items-center shadow-[var(--shadow-gold)]"
          style={{ background: "var(--gradient-gold)" }}
        >
          <Smartphone className="h-6 w-6 text-[oklch(0.14_0.012_60)]" />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-white leading-snug">Install the app — free &amp; instant</p>
          <p className="text-[11px] text-white/55 mt-0.5 leading-snug">
            Android · iPhone · iPad · Windows · Mac
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={handleInstall}
          disabled={installing}
          className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[oklch(0.14_0.012_60)] text-sm font-bold shadow-[var(--shadow-gold)] hover:brightness-110 active:scale-95 transition-all disabled:opacity-70"
          style={{ background: "var(--gradient-gold)" }}
        >
          <Download className="h-3.5 w-3.5" />
          {installing ? "Installing…" : "Install"}
        </button>

        {/* Dismiss */}
        <button
          onClick={() => setDismissed(true)}
          className="shrink-0 h-7 w-7 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Dismiss"
        >
          <X className="h-3.5 w-3.5 text-white/50" />
        </button>
      </div>

      {/* Instructions modal */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl p-6 border border-[var(--gold)]/20 shadow-2xl"
            style={{ background: "oklch(0.11_0.02_50)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div
                  className="h-10 w-10 rounded-xl grid place-items-center shadow-[var(--shadow-gold)]"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  <Smartphone className="h-5 w-5 text-[oklch(0.14_0.012_60)]" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-base leading-tight">Install the App</h2>
                  <p className="text-white/50 text-xs">Classic Restaurant · FoodChainn</p>
                </div>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className="h-8 w-8 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Close"
              >
                <X className="h-4 w-4 text-white/60" />
              </button>
            </div>

            {/* Platform note */}
            <p className="text-white/55 text-xs mb-4 leading-relaxed">
              {platform === "ios"
                ? "Follow these steps in Safari on your iPhone or iPad:"
                : platform === "android"
                ? "Follow these steps in Chrome on your Android device:"
                : "Follow these steps to install on your computer:"}
            </p>

            {/* Steps */}
            <div className="space-y-3.5">
              {steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span
                    className="shrink-0 h-6 w-6 rounded-full grid place-items-center text-[oklch(0.14_0.012_60)] text-xs font-bold shadow-[var(--shadow-gold)]"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-white/80 text-sm leading-snug pt-0.5">{step.text}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full py-3 rounded-full text-[oklch(0.14_0.012_60)] font-bold text-sm shadow-[var(--shadow-gold)] hover:brightness-110 active:scale-95 transition-all"
              style={{ background: "var(--gradient-gold)" }}
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
