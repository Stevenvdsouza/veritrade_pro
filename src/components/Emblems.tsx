import React from 'react';

export const IndiaEmblem: React.FC<{ className?: string }> = ({ className = 'w-16 h-16 text-[#00475e]' }) => {
  return (
    <svg viewBox="0 0 100 120" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Ashoka Lion Capital Representation */}
      <g stroke="currentColor" strokeWidth="1.5" fill="none">
        {/* Crown/Upper Lions profile */}
        <path d="M 50 15 C 45 10, 30 14, 28 28 C 26 40, 35 48, 50 50 C 65 48, 74 40, 72 28 C 70 14, 55 10, 50 15 Z" fill="currentColor" fillOpacity="0.85" />
        <circle cx="38" cy="24" r="2.5" fill="#ffffff" />
        <circle cx="62" cy="24" r="2.5" fill="#ffffff" />
        <circle cx="50" cy="22" r="2" fill="#ffffff" />
        <path d="M 42 32 Q 50 38 58 32" stroke="#ffffff" strokeWidth="1.5" fill="none" />
        {/* Manes and side lions */}
        <path d="M 28 28 C 20 30, 16 42, 22 55 C 26 62, 38 65, 45 66 L 55 66 C 62 65, 74 62, 78 55 C 84 42, 80 30, 72 28" fill="currentColor" fillOpacity="0.75" />
        
        {/* Abacus platform */}
        <rect x="20" y="66" width="60" height="12" rx="2" fill="currentColor" />
        {/* Center Ashoka Chakra on Abacus */}
        <circle cx="50" cy="72" r="5" fill="#ffffff" stroke="currentColor" strokeWidth="1" />
        <circle cx="50" cy="72" r="1.5" fill="currentColor" />
        {/* Bull and Horse accents on platform */}
        <ellipse cx="32" cy="72" rx="3.5" ry="2" fill="#ffffff" />
        <ellipse cx="68" cy="72" rx="3.5" ry="2" fill="#ffffff" />

        {/* Bell-shaped inverted Lotus base */}
        <path d="M 26 78 C 30 92, 40 96, 50 96 C 60 96, 70 92, 74 78 Z" fill="currentColor" fillOpacity="0.9" />
        <path d="M 36 78 Q 50 90 64 78" stroke="#ffffff" strokeWidth="1" />
        
        {/* Satyameva Jayate Devnagari base plate */}
        <rect x="18" y="98" width="64" height="8" rx="1.5" fill="currentColor" />
        <text x="50" y="104" textAnchor="middle" fill="#ffffff" fontSize="5" fontWeight="bold" fontFamily="sans-serif">
          सत्यमेव जयते
        </text>
      </g>
    </svg>
  );
};

export const AshokaChakraWatermark: React.FC<{ className?: string }> = ({ className = 'w-96 h-96 opacity-5' }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="90" strokeWidth="3" />
      <circle cx="100" cy="100" r="82" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="100" cy="100" r="22" strokeWidth="3" />
      <circle cx="100" cy="100" r="8" fill="currentColor" />
      {/* 24 Spokes */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        return (
          <line
            key={i}
            x1="100"
            y1="100"
            x2={100 + 82 * Math.cos((angle * Math.PI) / 180)}
            y2={100 + 82 * Math.sin((angle * Math.PI) / 180)}
            strokeWidth="1.75"
          />
        );
      })}
    </svg>
  );
};

export const DigitalSignatureScript: React.FC<{ name: string; designation: string }> = ({ name, designation }) => {
  return (
    <div className="flex flex-col items-end">
      <svg width="180" height="48" viewBox="0 0 180 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#00475e] opacity-85">
        <path
          d="M 12 36 Q 30 8, 48 30 T 78 22 Q 95 10, 110 32 T 145 18 Q 160 38, 172 20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 35 34 L 155 36"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 2"
          fill="none"
        />
        <path
          d="M 60 28 Q 75 42, 95 24"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
      <p className="font-semibold text-sm text-[#121c28] mt-1">{name}</p>
      <p className="text-xs text-[#40484d]">{designation}</p>
    </div>
  );
};

export const QRCodeSVG: React.FC<{ code: string; size?: number }> = ({ code, size = 110 }) => {
  return (
    <div className="bg-white p-2 border-2 border-[#c0c8cd] rounded shadow-xs inline-block">
      <svg width={size} height={size} viewBox="0 0 100 100" fill="#121c28" xmlns="http://www.w3.org/2000/svg">
        {/* QR Corner Finders */}
        <rect x="5" y="5" width="28" height="28" fill="#121c28" rx="2" />
        <rect x="9" y="9" width="20" height="20" fill="#ffffff" rx="1" />
        <rect x="13" y="13" width="12" height="12" fill="#00475e" />

        <rect x="67" y="5" width="28" height="28" fill="#121c28" rx="2" />
        <rect x="71" y="9" width="20" height="20" fill="#ffffff" rx="1" />
        <rect x="75" y="13" width="12" height="12" fill="#00475e" />

        <rect x="5" y="67" width="28" height="28" fill="#121c28" rx="2" />
        <rect x="9" y="71" width="20" height="20" fill="#ffffff" rx="1" />
        <rect x="13" y="75" width="12" height="12" fill="#00475e" />

        {/* QR Pattern Data simulation */}
        <rect x="38" y="8" width="6" height="6" />
        <rect x="48" y="8" width="6" height="6" />
        <rect x="42" y="18" width="8" height="6" />
        <rect x="54" y="16" width="6" height="8" />

        <rect x="8" y="38" width="8" height="6" />
        <rect x="20" y="42" width="6" height="6" />
        <rect x="12" y="52" width="6" height="8" />

        <rect x="38" y="38" width="24" height="24" fill="#1a5f7a" rx="2" />
        <circle cx="50" cy="50" r="6" fill="#ffffff" />

        <rect x="68" y="38" width="8" height="8" />
        <rect x="80" y="42" width="12" height="6" />
        <rect x="72" y="52" width="8" height="6" />
        <rect x="84" y="54" width="8" height="8" />

        <rect x="38" y="68" width="8" height="8" />
        <rect x="50" y="72" width="8" height="6" />
        <rect x="42" y="82" width="12" height="6" />

        <rect x="68" y="68" width="8" height="8" />
        <rect x="80" y="70" width="12" height="6" />
        <rect x="70" y="82" width="10" height="10" />
        <rect x="84" y="84" width="8" height="8" />
      </svg>
      <div className="text-[9px] text-center font-mono text-[#70787d] mt-1 font-semibold">
        {code}
      </div>
    </div>
  );
};
