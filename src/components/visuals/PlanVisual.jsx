/** NxPlan — faithful mockup of the real login screen (forest + green sign-in). */
export default function PlanVisual() {
  const features = [
    ['GHG Emission Activities', 'Track and manage GHG emissions.'],
    ['Hotspots', 'Identify major emission sources.'],
    ['Carbon Neutral Planning', 'Set strategies to reach net-zero.'],
    ['External Support', 'Access expert help for sustainability.'],
    ['Report Declaration', 'Submit and share your progress.'],
  ];

  return (
    <svg viewBox="0 0 440 270" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <rect width="440" height="270" fill="#101512" />

      {/* forest panel */}
      <rect x="0" y="0" width="225" height="270" fill="#22352a" />
      <rect x="0" y="0" width="225" height="150" fill="#3d5c49" opacity="0.5" />
      <rect x="0" y="120" width="225" height="150" fill="#1a2b20" opacity="0.6" />
      {[
        [14, 270, 30], [44, 270, 24], [70, 270, 34], [102, 270, 26],
        [132, 270, 36], [166, 270, 28], [196, 270, 32],
      ].map(([x, base, h], i) => (
        <path key={i} d={`M${x} ${base} l${h / 3} -${h} l${h / 3} ${h} z`} fill="#16261c" />
      ))}
      <rect x="0" y="238" width="225" height="32" fill="#121d16" opacity="0.8" />

      {/* logo */}
      <text x="18" y="34" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="700" letterSpacing="1">NXPLAN</text>
      <rect x="84" y="24" width="42" height="10" rx="1.5" fill="none" stroke="#ffffff" strokeWidth="0.8" />
      <text x="86" y="31.5" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="5.5" letterSpacing="0.5">NET-ZERO</text>

      {/* intro overlay */}
      <rect x="14" y="52" width="184" height="40" rx="4" fill="#0e1410" opacity="0.75" />
      <text x="20" y="64" fill="#e5ece6" fontFamily="Arial, sans-serif" fontSize="5.6">Your trusted guide for navigating every step of the journey</text>
      <text x="20" y="72" fill="#e5ece6" fontFamily="Arial, sans-serif" fontSize="5.6">toward achieving net-zero emissions — through clear</text>
      <text x="20" y="80" fill="#e5ece6" fontFamily="Arial, sans-serif" fontSize="5.6">planning, targeted reduction strategies, and transparent reporting.</text>

      {/* feature rows */}
      {features.map(([title, sub], i) => (
        <g key={title} transform={`translate(18 ${104 + i * 32})`}>
          <circle cx="9" cy="9" r="8" fill="none" stroke="#e5ece6" strokeWidth="1.2" />
          <circle cx="9" cy="9" r="3" fill="#e5ece6" />
          <text x="24" y="8" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="700">{title}</text>
          <text x="24" y="17" fill="#b8c4ba" fontFamily="Arial, sans-serif" fontSize="5.8">{sub}</text>
        </g>
      ))}

      {/* right dark login */}
      <rect x="225" y="0" width="215" height="270" fill="#12161a" />
      <text x="332" y="76" textAnchor="middle" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="700">Welcome Back</text>
      <text x="332" y="94" textAnchor="middle" fill="#9aa39b" fontFamily="Arial, sans-serif" fontSize="7">Sign in to continue your carbon neutral journey</text>
      <text x="258" y="124" fill="#c9d1c9" fontFamily="Arial, sans-serif" fontSize="7">Email</text>
      <rect x="258" y="130" width="148" height="15" rx="3" fill="#1a201d" stroke="#2c3530" />
      <circle cx="268" cy="137.5" r="2.5" fill="none" stroke="#6b746c" strokeWidth="0.8" />
      <text x="258" y="160" fill="#c9d1c9" fontFamily="Arial, sans-serif" fontSize="7">Password</text>
      <rect x="258" y="166" width="148" height="15" rx="3" fill="#1a201d" stroke="#2c3530" />
      <circle cx="396" cy="173.5" r="3" fill="none" stroke="#6b746c" strokeWidth="0.8" />
      <line x1="394" y1="175.5" x2="398" y2="171.5" stroke="#6b746c" strokeWidth="0.8" />
      <rect x="258" y="196" width="148" height="17" rx="3" fill="#16a34a" />
      <text x="332" y="207.5" textAnchor="middle" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="600">Sign In</text>

      {/* badges + footer */}
      <circle cx="266" cy="236" r="9" fill="#0f2c1c" stroke="#16a34a" strokeWidth="0.8" />
      <text x="266" y="238" textAnchor="middle" fill="#16a34a" fontFamily="Arial" fontSize="4.5" fontWeight="700">GHG</text>
      <rect x="282" y="228" width="30" height="16" rx="2" fill="#0f2c1c" stroke="#16a34a" strokeWidth="0.8" />
      <text x="297" y="234" textAnchor="middle" fill="#16a34a" fontFamily="Arial" fontSize="4.5" fontWeight="700">ISO</text>
      <text x="297" y="240" textAnchor="middle" fill="#16a34a" fontFamily="Arial" fontSize="3.4">14064</text>
      <text x="332" y="258" textAnchor="middle" fill="#6b746c" fontFamily="Arial, sans-serif" fontSize="6">Powered by Evercomm · v1.5.0</text>
    </svg>
  );
}
