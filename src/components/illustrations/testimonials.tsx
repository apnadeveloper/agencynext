export function TestimonialsIllustration(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 512 600" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <g clipPath="url(#clip0_103_2)">
            <rect width="512" height="600" rx="20" fill="url(#paint0_linear_103_2)"/>
            <g style={{mixBlendMode: 'overlay'}}>
            <rect x="256" y="-76" width="350" height="450" rx="175" transform="rotate(30 256 -76)" fill="url(#paint1_radial_103_2)"/>
            </g>
            <g style={{mixBlendMode: 'overlay'}}>
            <rect x="110" y="40" width="350" height="450" rx="175" transform="rotate(30 110 40)" fill="url(#paint2_radial_103_2)"/>
            </g>
            <g className="floating">
            <rect x="121" y="100" width="300" height="150" rx="20" fill="white" fillOpacity="0.6"/>
            <rect x="141" y="120" width="60" height="10" rx="5" fill="#E9F3FF"/>
            <rect x="141" y="140" width="250" height="8" rx="4" fill="#C7DFFF"/>
            <rect x="141" y="158" width="250" height="8" rx="4" fill="#C7DFFF"/>
            <rect x="141" y="176" width="180" height="8" rx="4" fill="#C7DFFF"/>
            </g>
            <g className="floating-light" style={{animationDelay: '-2s'}}>
            <rect x="96" y="280" width="250" height="120" rx="20" fill="white" fillOpacity="0.4"/>
            <rect x="116" y="300" width="50" height="8" rx="4" fill="#E9F3FF"/>
            <rect x="116" y="318" width="210" height="6" rx="3" fill="#C7DFFF"/>
            <rect x="116" y="334" width="210" height="6" rx="3" fill="#C7DFFF"/>
            <rect x="116" y="350" width="150" height="6" rx="3" fill="#C7DFFF"/>
            </g>
             <g className="floating-light" style={{animationDelay: '-4s'}}>
            <rect x="186" y="430" width="200" height="100" rx="20" fill="white" fillOpacity="0.3"/>
            <rect x="206" y="450" width="40" height="6" rx="3" fill="#E9F3FF"/>
            <rect x="206" y="466" width="160" height="5" rx="2.5" fill="#C7DFFF"/>
            <rect x="206" y="481" width="120" height="5" rx="2.5" fill="#C7DFFF"/>
            </g>
            </g>
            <defs>
            <linearGradient id="paint0_linear_103_2" x1="0" y1="0" x2="512" y2="600" gradientUnits="userSpaceOnUse">
            <stop stopColor="#942EB1"/>
            <stop offset="1" stopColor="#E741D9"/>
            </linearGradient>
            <radialGradient id="paint1_radial_103_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(431 149) rotate(90) scale(225 175)">
            <stop stopColor="white"/>
            <stop offset="1" stopColor="white" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="paint2_radial_103_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(285 265) rotate(90) scale(225 175)">
            <stop stopColor="white"/>
            <stop offset="1" stopColor="white" stopOpacity="0"/>
            </radialGradient>
            <clipPath id="clip0_103_2">
            <rect width="512" height="600" rx="20" fill="white"/>
            </clipPath>
        </defs>
    </svg>
    )
  }
  