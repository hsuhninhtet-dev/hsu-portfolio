/** NxStart — faithful mockup of the real login screen (dark navy + teal gradient panel). */
export default function StartVisual() {
  return (
    <svg viewBox="0 0 440 270" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nxstart-grad" x1="0" y1="0" x2="0.55" y2="1">
          <stop offset="0" stopColor="#2dd4bf" />
          <stop offset="0.55" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
        <clipPath id="nxstart-panel">
          <path d="M88 30 H182 A18 18 0 0 1 200 48 V132 A58 58 0 0 1 142 190 H88 A24 24 0 0 1 64 166 V54 A24 24 0 0 1 88 30 Z" />
        </clipPath>
      </defs>
      <rect width="440" height="270" fill="#0a1526" />

      {/* logo */}
      <text x="26" y="34" fill="#4a8fd4" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" letterSpacing="1">N</text>
      <line x1="35" y1="22" x2="41" y2="34" stroke="#dbe6f5" strokeWidth="1.6" />
      <text x="43" y="34" fill="#4a8fd4" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" letterSpacing="1">START</text>

      {/* gradient welcome panel */}
      <g clipPath="url(#nxstart-panel)">
        <rect x="64" y="30" width="136" height="160" fill="url(#nxstart-grad)" />
      </g>
      <text x="132" y="112" textAnchor="middle" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700">Hello,</text>
      <text x="132" y="128" textAnchor="middle" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700">Welcome!</text>
      <text x="132" y="146" textAnchor="middle" fill="#eafff8" fontFamily="Arial, sans-serif" fontSize="6">Thank you for joining our journey!</text>
      <text x="132" y="155" textAnchor="middle" fill="#eafff8" fontFamily="Arial, sans-serif" fontSize="6">Together, we can create a better future.</text>
      <text x="132" y="164" textAnchor="middle" fill="#eafff8" fontFamily="Arial, sans-serif" fontSize="6">Explore, engage, and be a part of</text>
      <text x="132" y="173" textAnchor="middle" fill="#eafff8" fontFamily="Arial, sans-serif" fontSize="6">something meaningful.</text>

      {/* login column */}
      <text x="337" y="78" textAnchor="middle" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="700">Login</text>
      <rect x="288" y="92" width="98" height="16" rx="8" fill="#0f1d33" stroke="#27435f" />
      <text x="296" y="103" fill="#5a6f8f" fontFamily="Arial, sans-serif" fontSize="7">Username or Email</text>
      <circle cx="371" cy="98" r="3" fill="none" stroke="#5a6f8f" strokeWidth="1" />
      <path d="M368 104 a4 4 0 0 1 6 0" fill="none" stroke="#5a6f8f" strokeWidth="1" />
      <rect x="288" y="116" width="98" height="16" rx="8" fill="#0f1d33" stroke="#27435f" />
      <text x="296" y="127" fill="#5a6f8f" fontFamily="Arial, sans-serif" fontSize="7">Password</text>
      <circle cx="369" cy="123" r="3" fill="none" stroke="#5a6f8f" strokeWidth="1" />
      <circle cx="369" cy="123" r="1" fill="#5a6f8f" />
      <text x="386" y="146" textAnchor="end" fill="#2dd4bf" fontFamily="Arial, sans-serif" fontSize="7">Forgot Password</text>
      <rect x="288" y="154" width="98" height="16" rx="8" fill="none" stroke="#2dd4bf" strokeWidth="1.2" />
      <text x="337" y="165" textAnchor="middle" fill="#2dd4bf" fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="600">Login</text>
      <rect x="288" y="180" width="98" height="16" rx="8" fill="#0f1d33" stroke="#27435f" />
      <text x="337" y="191" textAnchor="middle" fill="#dbe6f5" fontFamily="Arial, sans-serif" fontSize="7">Sign in with a passkey</text>
    </svg>
  );
}
