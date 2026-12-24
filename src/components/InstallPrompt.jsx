import React, { useEffect, useRef, useState } from "react";
import "../styles/install.css";

const DISMISS_KEY = "wg-install-dismissed-at";
const WEEK = 7 * 24 * 60 * 60 * 1000;
const SHOW_AFTER_MS = 20000;      // not on arrival: after the visitor has browsed for a while
const SHOW_AFTER_SCROLL = 300;    // ...and has scrolled down the page

const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
const isAndroid = () => /android/i.test(navigator.userAgent);

export default function InstallPrompt() {
  const deferred = useRef(null);
  const [visible, setVisible] = useState(false);     // the banner
  const [native, setNative] = useState(false);       // browser can install directly
  const [guide, setGuide] = useState(false);         // manual instructions
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (isStandalone()) { setInstalled(true); return; }
    const last = Number(localStorage.getItem(DISMISS_KEY) || 0);
    const dismissed = last && Date.now() - last < WEEK;

    const onPrompt = (e) => {
      e.preventDefault();          // keep the event, the Install App button triggers it
      deferred.current = e;
      setNative(true);
    };
    const onInstalled = () => { deferred.current = null; setInstalled(true); setVisible(false); };
    const onOpen = () => { setGuide(false); if (deferred.current) install(); else setGuide(true); };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener("wg-install-open", onOpen);

    // appear after the visitor has been browsing for a while and scrolled down
    let timer = null;
    const ready = () => { if (!dismissed && !isStandalone()) setVisible(true); };
    const onScroll = () => { if (window.scrollY > SHOW_AFTER_SCROLL && timer) return; };
    if (!dismissed) {
      timer = setTimeout(() => {
        if (window.scrollY > SHOW_AFTER_SCROLL) ready();
        else {
          const check = () => { if (window.scrollY > SHOW_AFTER_SCROLL) { window.removeEventListener("scroll", check); ready(); } };
          window.addEventListener("scroll", check, { passive: true });
        }
      }, SHOW_AFTER_MS);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener("wg-install-open", onOpen);
      if (timer) clearTimeout(timer);
      void onScroll;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function install() {
    const ev = deferred.current;
    if (!ev) { setGuide(true); return; }
    ev.prompt();                                   // the browser's own install dialog
    const choice = await ev.userChoice;
    deferred.current = null;
    if (choice.outcome === "accepted") { setInstalled(true); setVisible(false); }
  }

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
    setGuide(false);
  }

  if (installed) return null;

  return (
    <>
      {visible && (
        <div className="wg-app" role="dialog" aria-label="Install the White Girraffe App">
          <div className="wg-app-mark" aria-hidden="true">
            <img src="/icons/icon-192.png" alt="" width="44" height="44" />
          </div>
          <div className="wg-app-text">
            <strong>White Girraffe App</strong>
            <span>Your African adventure, one tap away.</span>
          </div>
          <button type="button" className="wg-app-btn" onClick={install}>
            {native ? "Install App" : "How to install"}
          </button>
          <button type="button" className="wg-app-close" aria-label="Close" onClick={dismiss}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      )}

      {guide && (
        <div className="wg-app-backdrop" onClick={() => setGuide(false)}>
          <div className="wg-app-guide" role="dialog" aria-modal="true" aria-label="How to install the White Girraffe App" onClick={(e) => e.stopPropagation()}>
            <h3>Install the White Girraffe App</h3>
            {isIOS() ? (
              <ol>
                <li>Tap the <b>Share</b> button at the bottom of Safari.</li>
                <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
                <li>Tap <b>Add</b>. The app icon appears on your home screen.</li>
              </ol>
            ) : isAndroid() ? (
              <ol>
                <li>Tap the <b>three dots</b> menu at the top right of Chrome.</li>
                <li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li>
                <li>Tap <b>Install</b>. The app opens without the browser bar.</li>
              </ol>
            ) : (
              <ol>
                <li>Click the <b>install</b> icon at the right end of the address bar, or open the browser menu.</li>
                <li>Choose <b>Install White Girraffe</b>.</li>
                <li>The app opens in its own window.</li>
              </ol>
            )}
            <div className="wg-app-actions">
              <button type="button" className="wg-app-btn" onClick={() => setGuide(false)}>Got it</button>
              <button type="button" className="wg-app-btn ghost" onClick={dismiss}>Not now</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
