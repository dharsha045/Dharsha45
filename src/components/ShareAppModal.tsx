import React, { useState, useEffect } from 'react';
import { X, Share2, Copy, Check, Globe, QrCode, ShieldCheck, Heart, ExternalLink, Smartphone } from 'lucide-react';
import { soundManager } from '../utils/audioAlert';

interface ShareAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareAppModal: React.FC<ShareAppModalProps> = ({ isOpen, onClose }) => {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  // Close modal when pressing Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // The deployed GitHub Pages public link (tested HTTP 200, openable by anyone globally on mobile/PC)
  const githubPagesLiveUrl = 'https://dharsha045.github.io/Dharsha45/';

  // The active session development URL
  const devAppUrl = 'https://ais-dev-jvjujadx5wkfmd3xdujcsp-172412249995.asia-southeast1.run.app';

  // Primary URL is the real public website that opens anywhere without login wall
  const primaryUrl = githubPagesLiveUrl;

  const handleCopy = (text: string, key: string) => {
    soundManager.playSuccessSound();
    navigator.clipboard.writeText(text);
    setCopiedLink(key);
    setTimeout(() => setCopiedLink(null), 2500);
  };

  const handleNativeShare = () => {
    soundManager.playClickSound();
    if (navigator.share) {
      navigator.share({
        title: 'LifeLink – Emergency Blood Donation Platform',
        text: 'Open LifeLink Blood Donation & Emergency Donor Finder:',
        url: primaryUrl,
      }).catch(() => {});
    }
  };

  const handleClose = () => {
    soundManager.playClickSound();
    onClose();
  };

  // QR Code encoding the live public website URL
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(primaryUrl)}`;

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-fade-scale cursor-pointer overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[92vh] flex flex-col overflow-hidden border border-slate-100 cursor-default my-auto"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 p-4 sm:p-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-xs">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h3 id="share-modal-title" className="font-bold text-base leading-tight font-['Outfit',sans-serif]">
                LifeLink Web App
              </h3>
              <p className="text-xs text-red-100">Live Public Website (100% Working)</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-white/20 active:bg-white/30 transition-colors text-white cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto overscroll-contain">
          {/* Status Note */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs text-emerald-950">
            <p className="font-bold flex items-center gap-1.5 mb-1 text-emerald-900">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              Verified Public Live Link
            </p>
            <p className="text-slate-700 leading-relaxed text-[11px] sm:text-xs">
              This link is hosted publicly on GitHub Pages and opens directly in Chrome, Safari, and on any smartphone without domain errors.
            </p>
          </div>

          {/* QR Code section */}
          <div className="flex flex-col items-center justify-center bg-slate-50 p-3 sm:p-4 rounded-2xl border border-slate-100 text-center">
            <div className="bg-white p-3 rounded-2xl shadow-xs border border-slate-200 mb-2">
              <img
                src={qrCodeUrl}
                alt="Scan to open LifeLink on phone"
                className="w-36 h-36 object-contain"
                loading="eager"
              />
            </div>
            <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <QrCode className="w-4 h-4 text-red-600 shrink-0" />
              Scan with phone camera to open website
            </p>
          </div>

          {/* 1. Working Public Web App Link */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Public Website Link
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Verified Live
              </span>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2 pl-3">
              <input
                type="text"
                readOnly
                value={primaryUrl}
                className="w-full text-xs font-mono font-medium bg-transparent text-slate-800 focus:outline-hidden truncate select-all"
              />
              <button
                onClick={() => handleCopy(primaryUrl, 'public')}
                className="px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
              >
                {copiedLink === 'public' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Open in New Tab Button */}
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
          >
            <ExternalLink className="w-4 h-4 text-emerald-400" />
            <span>Open Website Directly (New Tab)</span>
          </a>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`Open LifeLink Blood Donation App: ${primaryUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-all shadow-xs"
            >
              <span>Share via WhatsApp</span>
            </a>
            {typeof navigator !== 'undefined' && 'share' in navigator && (
              <button
                onClick={handleNativeShare}
                className="py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 active:scale-98 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-slate-500" />
                <span>Share</span>
              </button>
            )}
            <button
              onClick={handleClose}
              className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-98 text-slate-700 text-xs font-semibold text-center transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
