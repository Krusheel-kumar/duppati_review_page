import { Eye, EyeOff, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { useState } from 'react';

const CATEGORIES = ['Featured', 'Socials', 'Projects', 'Community', 'Contact'];

export default function LinkManagerModal({
  isOpen,
  onClose,
  links,
  onAddLink,
  onToggleLink,
  onDeleteLink,
  onResetDefaults,
  theme,
}) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('Featured');
  const [badge, setBadge] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    const normalizedUrl =
      url.startsWith('http://') ||
      url.startsWith('https://') ||
      url.startsWith('mailto:')
        ? url.trim()
        : `https://${url.trim()}`;

    onAddLink({
      id: `custom-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim(),
      url: normalizedUrl,
      category,
      badge: badge.trim().toUpperCase(),
      icon: 'link',
      featured: category === 'Featured',
      enabled: true,
    });

    setTitle('');
    setSubtitle('');
    setUrl('');
    setBadge('');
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
          <h2 className="modal-title">Manage Links</h2>
          <button
            type="button"
            className="copy-mini-btn"
            onClick={onClose}
            aria-label="Close link manager"
            style={{ color: theme.textMuted }}
          >
            <X size={18} />
          </button>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <input
            type="text"
            className="field-input"
            placeholder="Link title (e.g., My Portfolio)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{
              background: theme.surface,
              border: `1px solid ${theme.border}`,
              color: theme.text,
            }}
          />
          <input
            type="text"
            className="field-input"
            placeholder="Short description (optional)"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            style={{
              background: theme.surface,
              border: `1px solid ${theme.border}`,
              color: theme.text,
            }}
          />
          <input
            type="text"
            className="field-input"
            placeholder="URL (e.g., https://example.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            style={{
              background: theme.surface,
              border: `1px solid ${theme.border}`,
              color: theme.text,
            }}
          />
          <div className="form-row">
            <select
              className="field-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                color: theme.text,
              }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              className="field-input"
              placeholder="Badge (e.g., NEW)"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              maxLength={12}
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                color: theme.text,
              }}
            />
          </div>
          <button
            type="submit"
            className="primary-btn"
            style={{ background: theme.accent, color: theme.accentText }}
          >
            <Plus size={16} />
            Add Link
          </button>
        </form>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 600, color: theme.textMuted }}>
            Existing Links ({links.length})
          </span>
          <button
            type="button"
            onClick={onResetDefaults}
            style={{
              border: 'none',
              background: 'transparent',
              color: theme.accent,
              fontSize: 12.5,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <RotateCcw size={13} />
            Reset Defaults
          </button>
        </div>

        <div className="manage-list">
          {links.map((item) => (
            <div
              key={item.id}
              className="manage-item"
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                opacity: item.enabled ? 1 : 0.55,
              }}
            >
              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    fontSize: 13.5,
                    fontWeight: 600,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 11.5,
                    color: theme.textMuted,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.category} • {item.url}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={() => onToggleLink(item.id)}
                  title={item.enabled ? 'Hide link' : 'Show link'}
                  style={{ color: theme.textMuted }}
                >
                  {item.enabled ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={() => onDeleteLink(item.id)}
                  title="Delete link"
                  style={{ color: '#f87171' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
