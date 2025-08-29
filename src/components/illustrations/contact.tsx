export function ContactIllustration(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 512 442" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <g clipPath="url(#clip0_102_2)">
            <rect width="512" height="442" rx="20" fill="url(#paint0_linear_102_2)"/>
            <g style={{mixBlendMode: 'overlay'}}>
            <rect x="256" y="-50" width="350" height="450" rx="175" transform="rotate(30 256 -50)" fill="url(#paint1_radial_102_2)"/>
            </g>
            <g style={{mixBlendMode: 'overlay'}}>
            <rect x="110" y="66" width="350" height="450" rx="175" transform="rotate(30 110 66)" fill="url(#paint2_radial_102_2)"/>
            </g>
            <g className="floating">
            <rect x="159" y="112" width="232" height="218" rx="20" fill="white" fillOpacity="0.6"/>
            <circle cx="275" cy="190" r="40" fill="#E9F3FF"/>
            <path d="M275 240C242.163 240 215 267.163 215 300V310H335V300C335 267.163 307.837 240 275 240Z" fill="#E9F3FF"/>
            </g>
            <g className="floating-light" style={{animationDelay: '-2s'}}>
            <circle cx="125" cy="180" r="15" fill="white" fillOpacity="0.4"/>
            </g>
            <g className="floating-light" style={{animationDelay: '-4s'}}>
            <circle cx="415" cy="270" r="10" fill="white" fillOpacity="0.4"/>
            </g>
            </g>
            <defs>
            <linearGradient id="paint0_linear_102_2" x1="0" y1="0" x2="512" y2="442" gradientUnits="userSpaceOnUse">
            <stop stopColor="#942EB1"/>
            <stop offset="1" stopColor="#E741D9"/>
            </linearGradient>
            <radialGradient id="paint1_radial_102_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(431 175) rotate(90) scale(225 175)">
            <stop stopColor="white"/>
            <stop offset="1" stopColor="white" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="paint2_radial_102_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(285 291) rotate(90) scale(225 175)">
            <stop stopColor="white"/>
            <stop offset="1" stopColor="white" stopOpacity="0"/>
            </radialGradient>
            <clipPath id="clip0_102_2">
            <rect width="512" height="442" rx="20" fill="white"/>
            </clipPath>
            </defs>
        </svg>
    )
  }
  