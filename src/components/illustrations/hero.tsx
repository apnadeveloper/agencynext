export function HeroIllustration(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <g clipPath="url(#clip0_hero_illustration)">
            <rect width="600" height="500" rx="20" fill="url(#paint0_linear_hero)"/>
            <g filter="url(#filter0_f_hero)">
            <circle cx="300" cy="250" r="150" fill="url(#paint1_radial_hero)"/>
            </g>
            <g className="floating">
            <path d="M239.994 362.253C223.51 364.482 225.213 342.343 234.333 334.619C243.453 326.895 259.907 319.9 292.102 319.9H379.34L393.5 299.5L383.334 269.91L342.164 256.02L320.655 240.648L292.102 201.78L262.345 175.5L227.167 159.9L208.5 137.5L231.667 116.3L268.506 108.648L307.994 137.5L342.164 153.333L360.833 175.5L372.333 228.5L342.164 256.02L320.655 273.333L292.102 319.9L271.655 351.02C264.494 362.253 256.478 360.024 239.994 362.253Z" fill="white" fillOpacity="0.8"/>
            </g>
            <g className="floating-light" style={{animationDelay: '-2s'}}>
            <circle cx="150" cy="150" r="10" fill="white" fillOpacity="0.5"/>
            </g>
            <g className="floating-light" style={{animationDelay: '-4s'}}>
            <circle cx="450" cy="350" r="15" fill="white" fillOpacity="0.5"/>
            </g>
            <g className="floating-light" style={{animationDelay: '-6s'}}>
            <circle cx="500" cy="100" r="8" fill="white" fillOpacity="0.5"/>
            </g>
            </g>
            <defs>
            <filter id="filter0_f_hero" x="50" y="0" width="500" height="500" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur_4_2"/>
            </filter>
            <linearGradient id="paint0_linear_hero" x1="0" y1="0" x2="600" y2="500" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1A1A52"/>
            <stop offset="1" stopColor="#4F1B94"/>
            </linearGradient>
            <radialGradient id="paint1_radial_hero" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(300 250) rotate(90) scale(150)">
            <stop stopColor="#F85353"/>
            <stop offset="1" stopColor="#B51F4B" stopOpacity="0.5"/>
            </radialGradient>
            <clipPath id="clip0_hero_illustration">
            <rect width="600" height="500" rx="20" fill="white"/>
            </clipPath>
            </defs>
        </svg>
    )
  }
  