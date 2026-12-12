/** Blue Onion — the product logo on a clean page (collaboration-only project,
    no product screenshots available). */
export default function OnionVisual() {
  return (
    <svg viewBox="0 0 440 270" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <rect width="440" height="270" fill="#ffffff" />

      {/* logo lockup */}
      <g transform="translate(0,0)">
        {/* sail mark */}
        <path d="M128 66 C96 72, 74 98, 72 130 C72 134, 75 135, 78 132 C98 116, 116 96, 126 72 C128 68, 128 66, 128 66 Z" fill="#16336b" />
        <path d="M134 70 C114 80, 96 100, 92 124 C91 128, 94 129, 97 126 C114 112, 128 94, 134 76 C135 72, 134 70, 134 70 Z" fill="#3f6fd8" />
        <path d="M138 72 C126 86, 118 102, 116 120 C115 124, 118 124, 120 121 C128 107, 136 91, 139 77 C139 74, 138 72, 138 72 Z" fill="#8fb2ea" />
        <path d="M104 66 L120 62 L112 76 Z" fill="#0d2c5c" />

        {/* wordmark */}
        <text x="146" y="106" fill="#123a6b" fontFamily="'Segoe UI', Arial, sans-serif" fontSize="27" fontWeight="700">blueonion</text>
        <text x="292" y="88" fill="#123a6b" fontFamily="Arial, sans-serif" fontSize="8">®</text>
        <text x="148" y="122" fill="#5a6b7f" fontFamily="Arial, sans-serif" fontSize="10">Invest Responsibly</text>
      </g>

      {/* subtle page hints */}
      <line x1="0" y1="8" x2="440" y2="8" stroke="#eef1f5" strokeWidth="2" />
    </svg>
  );
}
