export type EditorialPlateId =
  | 'editorial:mindset'
  | 'editorial:clarity'
  | 'editorial:transitions'
  | 'editorial:rooted'
  | 'editorial:red-flags'
  | 'editorial:effort'
  | 'editorial:strong-ones'
  | 'editorial:book-session';

interface EditorialVisualPlateProps {
  id: string;
  alt: string;
  className?: string;
}

export function EditorialVisualPlate({
  id,
  alt,
  className = 'w-full h-full',
}: EditorialVisualPlateProps) {
  switch (id) {
    case 'editorial:mindset':
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-[#EDE6F0] flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#EDE6F0" />
            <circle cx="290" cy="70" r="95" fill="#F5F1E9" />
            <circle cx="200" cy="150" r="78" fill="none" stroke="#49365F" strokeWidth="1.2" opacity="0.4" />
            <circle cx="200" cy="150" r="48" fill="none" stroke="#718477" strokeWidth="1.2" opacity="0.65" />
            <path d="M120 240 C150 180, 210 140, 295 105" stroke="#49365F" strokeWidth="1.8" fill="none" />
            <path d="M175 186 C165 155, 195 135, 215 150 C205 170, 185 182, 175 186 Z" fill="#718477" opacity="0.85" />
            <path d="M215 150 C225 125, 255 115, 265 130 C250 148, 228 152, 215 150 Z" fill="#49365F" opacity="0.85" />
            <text x="32" y="48" fill="#49365F" fontSize="11" letterSpacing="3" fontFamily="Manrope, sans-serif">
              01 · MINDSET &amp; DIRECTION
            </text>
          </svg>
        </div>
      );

    case 'editorial:clarity':
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-[#342546] flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#342546" />
            <rect x="34" y="34" width="332" height="232" fill="none" stroke="#EDE6F0" strokeWidth="0.8" opacity="0.3" />
            <circle cx="200" cy="150" r="74" fill="#49365F" stroke="#EDE6F0" strokeWidth="1.2" opacity="0.9" />
            <line x1="200" y1="46" x2="200" y2="254" stroke="#EDE6F0" strokeWidth="0.9" opacity="0.45" />
            <line x1="96" y1="150" x2="304" y2="150" stroke="#EDE6F0" strokeWidth="0.9" opacity="0.45" />
            <polygon points="200,98 214,150 200,202 186,150" fill="#718477" />
            <circle cx="200" cy="150" r="7" fill="#F5F1E9" />
            <text x="48" y="60" fill="#EDE6F0" fontSize="11" letterSpacing="3" fontFamily="Manrope, sans-serif">
              02 · FOCUSED CLARITY
            </text>
          </svg>
        </div>
      );

    case 'editorial:transitions':
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-[#F5F1E9] flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 400 300" className={`w-full h-full`} preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#E8ECE7" />
            <path d="M0 220 Q120 170 200 205 T400 175 L400 300 L0 300 Z" fill="#718477" opacity="0.22" />
            <path d="M0 245 Q150 195 240 230 T400 210 L400 300 L0 300 Z" fill="#49365F" opacity="0.16" />
            <path d="M130 225 C155 155, 245 140, 295 85" stroke="#49365F" strokeWidth="1.8" fill="none" />
            <circle cx="295" cy="85" r="24" fill="#F5F1E9" stroke="#718477" strokeWidth="1.5" />
            <circle cx="295" cy="85" r="8" fill="#718477" />
            <text x="32" y="48" fill="#49365F" fontSize="11" letterSpacing="3" fontFamily="Manrope, sans-serif">
              05 · BOUNDARIES &amp; CHANGE
            </text>
          </svg>
        </div>
      );

    case 'editorial:rooted':
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-[#49365F] flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#49365F" />
            <circle cx="200" cy="145" r="90" fill="#342546" />
            <path d="M200 228 L200 78" stroke="#EDE6F0" strokeWidth="1.6" />
            <path d="M200 175 C165 162, 150 132, 165 112 C188 122, 198 148, 200 175 Z" fill="#718477" />
            <path d="M200 155 C235 142, 250 112, 235 92 C212 102, 202 128, 200 155 Z" fill="#EDE6F0" opacity="0.88" />
            <path d="M145 228 Q200 212 255 228" stroke="#EDE6F0" strokeWidth="1.2" fill="none" opacity="0.6" />
            <text x="32" y="48" fill="#EDE6F0" fontSize="11" letterSpacing="3" fontFamily="Manrope, sans-serif">
              06 · ROOTED IN REAL
            </text>
          </svg>
        </div>
      );

    case 'editorial:red-flags':
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-[#EDE6F0] flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#EDE6F0" />
            <rect x="65" y="48" width="270" height="204" fill="#F5F1E9" stroke="#49365F" strokeWidth="1" opacity="0.8" />
            <circle cx="200" cy="150" r="62" fill="none" stroke="#49365F" strokeWidth="1.4" />
            <circle cx="200" cy="150" r="42" fill="none" stroke="#718477" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="200" cy="150" r="18" fill="#49365F" opacity="0.85" />
            <text x="85" y="76" fill="#718477" fontSize="10" letterSpacing="2.5" fontFamily="Manrope, sans-serif">
              REFLECTION I
            </text>
          </svg>
        </div>
      );

    case 'editorial:effort':
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-[#E5EAE6] flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#E5EAE6" />
            <line x1="80" y1="210" x2="320" y2="210" stroke="#49365F" strokeWidth="1.2" opacity="0.4" />
            <rect x="108" y="155" width="38" height="55" fill="#718477" opacity="0.55" />
            <rect x="181" y="120" width="38" height="90" fill="#718477" opacity="0.8" />
            <rect x="254" y="85" width="38" height="125" fill="#49365F" opacity="0.9" />
            <text x="48" y="54" fill="#49365F" fontSize="10" letterSpacing="2.5" fontFamily="Manrope, sans-serif">
              REFLECTION II
            </text>
          </svg>
        </div>
      );

    case 'editorial:strong-ones':
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-[#F5F1E9] flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#F5F1E9" />
            <circle cx="170" cy="155" r="68" fill="#EDE6F0" />
            <circle cx="235" cy="145" r="68" fill="none" stroke="#718477" strokeWidth="1.5" />
            <path d="M160 155 Q202 105 245 155 Q202 205 160 155 Z" fill="#49365F" opacity="0.82" />
            <circle cx="202" cy="155" r="8" fill="#F5F1E9" />
            <text x="40" y="52" fill="#718477" fontSize="10" letterSpacing="2.5" fontFamily="Manrope, sans-serif">
              REFLECTION III
            </text>
          </svg>
        </div>
      );

    case 'editorial:book-session':
    default:
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-[#342546] ${className}`}
        >
          <svg viewBox="0 0 1200 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <rect width="1200" height="420" fill="#342546" />
            <circle cx="960" cy="210" r="240" fill="#49365F" opacity="0.7" />
            <circle cx="960" cy="210" r="160" fill="none" stroke="#EDE6F0" strokeWidth="1" opacity="0.25" />
            <circle cx="960" cy="210" r="95" fill="none" stroke="#718477" strokeWidth="1.5" opacity="0.55" />
            <path d="M780 340 C860 260, 960 220, 1080 120" stroke="#718477" strokeWidth="2" fill="none" opacity="0.7" />
          </svg>
        </div>
      );
  }
}
