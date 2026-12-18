import { ArrowUpRight, Check, Copy } from 'lucide-react';
import IconResolver from './IconResolver';

export default function LinkCard({
  link,
  theme,
  isCopied,
  onCopy,
  onLinkClick,
  clicks = 0,
  showClicks = false,
}) {
  const handleCopyClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onCopy(link);
  };

  return (
    <a
      href={link.url}
      target={link.url.startsWith('mailto:') ? '_self' : '_blank'}
      rel="noopener noreferrer"
      onClick={() => onLinkClick(link.id)}
      className={`link-card ${link.featured ? 'featured' : ''}`}
      style={{
        background: theme.surface,
        border: `1px solid ${link.featured ? theme.borderHover : theme.border}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = theme.surfaceHover;
        e.currentTarget.style.borderColor = theme.borderHover;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = theme.surface;
        e.currentTarget.style.borderColor = link.featured
          ? theme.borderHover
          : theme.border;
      }}
    >
      <div
        className="link-icon-box"
        style={{
          background: theme.accentSoft,
          color: theme.accent,
        }}
      >
        <IconResolver name={link.icon} size={20} />
      </div>

      <div className="link-content">
        <div className="link-title-row">
          <span className="link-title">{link.title}</span>
          {link.badge ? (
            <span
              className="link-badge"
              style={{
                background: theme.accentSoft,
                color: theme.accent,
              }}
            >
              {link.badge}
            </span>
          ) : null}
          {showClicks && clicks > 0 ? (
            <span
              className="link-badge"
              style={{
                background: 'rgba(148, 163, 184, 0.14)',
                color: theme.textMuted,
              }}
            >
              {clicks} {clicks === 1 ? 'click' : 'clicks'}
            </span>
          ) : null}
        </div>
        {link.subtitle ? (
          <p className="link-subtitle" style={{ color: theme.textMuted }}>
            {link.subtitle}
          </p>
        ) : null}
      </div>

      <div className="link-actions">
        <button
          type="button"
          className="copy-mini-btn"
          title="Copy link URL"
          aria-label={`Copy ${link.title} URL`}
          onClick={handleCopyClick}
          style={{ color: isCopied ? theme.accent : theme.textMuted }}
        >
          {isCopied ? <Check size={16} /> : <Copy size={16} />}
        </button>
        <ArrowUpRight size={18} style={{ color: theme.textMuted }} />
      </div>
    </a>
  );
}
