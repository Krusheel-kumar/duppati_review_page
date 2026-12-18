import { Check, Copy, Share2, X } from 'lucide-react';
import { useState } from 'react';

export default function ShareModal({ isOpen, onClose, theme, profile }) {
  const [copiedPage, setCopiedPage] = useState(false);

  if (!isOpen) return null;

  const pageUrl = window.location.href;

  const copyPageUrl = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopiedPage(true);
      setTimeout(() => setCopiedPage(false), 1800);
    } catch {
      // Clipboard fallback ignored when permission denied
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.name} (${profile.handle})`,
          text: profile.tagline,
          url: pageUrl,
        });
      } catch {
        // User cancelled share
      }
    } else {
      copyPageUrl();
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: theme.surfaceHover,
          border: `1px solid ${theme.border}`,
          color: theme.text,
        }}
      >
        <div className="modal-header">
          <h2 className="modal-title">Share {profile.name}</h2>
          <button
            type="button"
            className="copy-mini-btn"
            onClick={onClose}
            aria-label="Close share dialog"
            style={{ color: theme.textMuted }}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: 13.5, color: theme.textMuted, marginBottom: 14 }}>
          Share this link hub across your bio, video descriptions, or messages.
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 12px',
            borderRadius: 12,
            border: `1px solid ${theme.border}`,
            background: theme.surface,
            marginBottom: 14,
          }}
        >
          <span
            style={{
              flex: 1,
              fontSize: 13,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              color: theme.textMuted,
            }}
          >
            {pageUrl}
          </span>
          <button
            type="button"
            className="primary-btn"
            onClick={copyPageUrl}
            style={{
              background: theme.accent,
              color: theme.accentText,
              padding: '7px 12px',
            }}
          >
            {copiedPage ? <Check size={15} /> : <Copy size={15} />}
            {copiedPage ? 'Copied' : 'Copy'}
          </button>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={nativeShare}
          style={{
            width: '100%',
            background: theme.accentSoft,
            color: theme.accent,
          }}
        >
          <Share2 size={16} />
          Share via Device
        </button>
      </div>
    </div>
  );
}
