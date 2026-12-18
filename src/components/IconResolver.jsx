import { Globe, Link2 } from 'lucide-react';

function GoogleGIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function InstagramOfficialIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#igGrad)" />
      <rect
        x="5.6"
        y="5.6"
        width="12.8"
        height="12.8"
        rx="3.8"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
      />
      <circle
        cx="12"
        cy="12"
        r="3.1"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
      />
      <circle cx="16.1" cy="7.9" r="1" fill="#ffffff" />
    </svg>
  );
}

function GoogleMapsOfficialIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#1A73E8"
        d="M12 2C8.69 2 6 4.69 6 8c0 1.46.52 2.8 1.39 3.84L12 17.5l4.61-5.66C17.48 10.8 18 9.46 18 8c0-3.31-2.69-6-6-6z"
      />
      <path
        fill="#EA4335"
        d="M12 2C9.5 2 7.36 3.53 6.46 5.71l3.47 2.91L12 6.5V2z"
      />
      <path
        fill="#FBBC04"
        d="M6.46 5.71A5.97 5.97 0 0 0 6 8c0 1.46.52 2.8 1.39 3.84l2.54-3.22-3.47-2.91z"
      />
      <path
        fill="#34A853"
        d="M12 17.5l4.61-5.66c.59-.71 1.02-1.56 1.24-2.49L12 14.3V22l2.1-2.55L12 17.5z"
      />
      <path
        fill="#4285F4"
        d="M12 2v4.5l2.89 2.42 2.96.43A6.002 6.002 0 0 0 12 2z"
      />
      <circle cx="12" cy="8.2" r="2.2" fill="#ffffff" />
    </svg>
  );
}

export default function IconResolver({ name, size = 24 }) {
  if (name === 'star' || name === 'google-review') {
    return <GoogleGIcon size={size} />;
  }
  if (name === 'instagram') {
    return <InstagramOfficialIcon size={size} />;
  }
  if (name === 'map-pin' || name === 'google-maps') {
    return <GoogleMapsOfficialIcon size={size} />;
  }
  if (name === 'globe' || name === 'website') {
    return <Globe size={size - 1} strokeWidth={2} color="#b4690e" />;
  }
  return <Link2 size={size - 1} strokeWidth={2} color="#b4690e" />;
}
