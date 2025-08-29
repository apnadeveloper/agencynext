export function PortfolioIllustration1(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g className="floating">
        <rect x="40" y="20" width="120" height="120" rx="15" fill="url(#pi1-1)"/>
        <rect x="55" y="50" width="90" height="15" rx="7.5" fill="white" fillOpacity="0.8"/>
        <rect x="55" y="75" width="60" height="10" rx="5" fill="white" fillOpacity="0.6"/>
        <rect x="55" y="95" width="90" height="20" rx="10" fill="white" fillOpacity="0.8"/>
        </g>
        <defs>
        <linearGradient id="pi1-1" x1="40" y1="20" x2="160" y2="140" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F85353"/>
        <stop offset="1" stopColor="#B51F4B"/>
        </linearGradient>
        </defs>
      </svg>
    )
  }
  
  export function PortfolioIllustration2(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g className="floating" style={{animationDelay: '-2s'}}>
        <rect x="30" y="40" width="140" height="80" rx="10" fill="url(#pi2-1)"/>
        <rect x="45" y="60" width="50" height="10" rx="5" fill="white" fillOpacity="0.8"/>
        <rect x="45" y="80" width="110" height="5" rx="2.5" fill="white" fillOpacity="0.6"/>
        <rect x="45" y="95" width="80" height="5" rx="2.5" fill="white" fillOpacity="0.6"/>
        </g>
        <defs>
        <linearGradient id="pi2-1" x1="30" y1="40" x2="170" y2="120" gradientUnits="userSpaceOnUse">
        <stop stopColor="#942EB1"/>
        <stop offset="1" stopColor="#E741D9"/>
        </linearGradient>
        </defs>
      </svg>
    )
  }
  
  export function PortfolioIllustration3(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g className="floating" style={{animationDelay: '-4s'}}>
        <path d="M50 30L150 30L170 80L150 130L50 130L30 80L50 30Z" fill="url(#pi3-1)"/>
        <text x="100" y="88" textAnchor="middle" fontSize="12" fill="white" fillOpacity="0.8" fontFamily="sans-serif">CODE</text>
        </g>
        <defs>
        <linearGradient id="pi3-1" x1="30" y1="30" x2="170" y2="130" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F85353"/>
        <stop offset="1" stopColor="#E741D9"/>
        </linearGradient>
        </defs>
      </svg>
    )
  }
  