/** NxMap — faithful mockup of the real welcome + login screen (dark navy). */
export default function MapVisual() {
  return (
    <svg viewBox="0 0 440 270" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nxmap-btn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d6df5" />
          <stop offset="1" stopColor="#2f55cc" />
        </linearGradient>
      </defs>
      <rect width="440" height="270" fill="#0e1333" />

      {/* header — logo + alignment badges */}
      <text x="26" y="30" fill="#3d6df5" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="700" letterSpacing="1">NXMAP</text>
      <text x="90" y="27" fill="#8e9ac2" fontFamily="Arial, sans-serif" fontSize="6">in alignment with</text>
      <rect x="90" y="31" width="50" height="12" rx="6" fill="#1c2b5e" />
      <circle cx="98" cy="37" r="3.5" fill="#22c55e" />
      <text x="104" y="39.5" fill="#c7d2fe" fontFamily="Arial, sans-serif" fontSize="4.2">GREENHOUSE GAS PROTOCOL</text>
      <rect x="143" y="31" width="36" height="12" rx="6" fill="#1c2b5e" />
      <rect x="146" y="33.5" width="10" height="7" rx="1" fill="#2f6bff" />
      <text x="158" y="39.5" fill="#c7d2fe" fontFamily="Arial, sans-serif" fontSize="4.2">ISO 14064</text>

      {/* welcome heading */}
      <text x="66" y="68" fill="#eef2ff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="600">Welcome to NXMap® !</text>

      {/* intro paragraph */}
      <rect x="66" y="80" width="308" height="6" rx="3" fill="#2a3768" />
      <rect x="66" y="92" width="294" height="6" rx="3" fill="#2a3768" />
      <rect x="66" y="104" width="248" height="6" rx="3" fill="#2a3768" />

      {/* centered login card */}
      <rect x="150" y="122" width="140" height="122" rx="10" fill="#101a3e" stroke="#2e3f7a" />
      <rect x="186" y="132" width="68" height="18" rx="4" fill="#2f6bff" />
      <text x="220" y="144.5" textAnchor="middle" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" letterSpacing="0.5">NXMAP®</text>
      <text x="170" y="163" fill="#aebbdd" fontFamily="Arial, sans-serif" fontSize="6.5">Email</text>
      <rect x="170" y="167" width="100" height="13" rx="3" fill="#0b1129" stroke="#2e3f7a" />
      <text x="170" y="191" fill="#aebbdd" fontFamily="Arial, sans-serif" fontSize="6.5">Password</text>
      <rect x="170" y="195" width="100" height="13" rx="3" fill="#0b1129" stroke="#2e3f7a" />
      <circle cx="258" cy="201.5" r="3" fill="none" stroke="#5a6f8f" strokeWidth="0.8" />
      <circle cx="258" cy="201.5" r="1" fill="#5a6f8f" />
      <rect x="170" y="216" width="100" height="14" rx="3" fill="url(#nxmap-btn)" />
      <text x="220" y="225.5" textAnchor="middle" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="600">Login</text>
      <text x="220" y="239" textAnchor="middle" fill="#9db0e0" fontFamily="Arial, sans-serif" fontSize="6">Forgotten Password?</text>

      {/* demo + footer */}
      <text x="220" y="253" textAnchor="middle" fill="#9db0e0" fontFamily="Arial, sans-serif" fontSize="6">Don&apos;t have an account? <tspan fill="#6f8dff" textDecoration="underline">Request a demo</tspan></text>
      <text x="220" y="264" textAnchor="middle" fill="#5a6699" fontFamily="Arial, sans-serif" fontSize="6">Powered by EVERCOMM · Version 2.0</text>
    </svg>
  );
}
