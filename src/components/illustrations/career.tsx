export function CareerIllustration(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 512 384" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g clipPath="url(#clip0_101_2)">
        <rect width="512" height="384" rx="20" fill="url(#paint0_linear_101_2)"/>
        <g style={{mixBlendMode: 'overlay'}}>
        <rect x="256" y="-13" width="350" height="450" rx="175" transform="rotate(30 256 -13)" fill="url(#paint1_radial_101_2)"/>
        </g>
        <g style={{mixBlendMode: 'overlay'}}>
        <rect x="110" y="103" width="350" height="450" rx="175" transform="rotate(30 110 103)" fill="url(#paint2_radial_101_2)"/>
        </g>
        <g className="floating">
        <rect x="195" y="62" width="225" height="260" rx="20" fill="white" fillOpacity="0.6"/>
        <rect x="210" y="93" width="53" height="10" rx="5" fill="#C7DFFF"/>
        <rect x="274" y="93" width="81" height="10" rx="5" fill="#E9F3FF"/>
        <rect x="210" y="117" width="145" height="10" rx="5" fill="#E9F3FF"/>
        <rect x="210" y="141" width="145" height="88" rx="5" fill="#E9F3FF"/>
        <rect x="210" y="244" width="81" height="20" rx="10" fill="#E9F3FF"/>
        <rect x="302" y="244" width="53" height="20" rx="10" fill="#C7DFFF"/>
        </g>
        <g className="floating-light" style={{animationDelay: '-3s'}}>
        <rect x="100" y="111" width="170" height="195" rx="20" fill="white" fillOpacity="0.4"/>
        <rect x="119" y="137" width="40" height="8" rx="4" fill="#C7DFFF"/>
        <rect x="166" y="137" width="61" height="8" rx="4" fill="#E9F3FF"/>
        <rect x="119" y="155" width="109" height="8" rx="4" fill="#E9F3FF"/>
        <rect x="119" y="173" width="109" height="66" rx="4" fill="#E9F3FF"/>
        <rect x="119" y="250" width="61" height="15" rx="7.5" fill="#E9F3FF"/>
        <rect x="189" y="250" width="40" height="15" rx="7.5" fill="#C7DFFF"/>
        </g>
        </g>
        <defs>
        <linearGradient id="paint0_linear_101_2" x1="0" y1="0" x2="512" y2="384" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F85353"/>
        <stop offset="1" stopColor="#B51F4B"/>
        </linearGradient>
        <radialGradient id="paint1_radial_101_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(431 212) rotate(90) scale(225 175)">
        <stop stopColor="white"/>
        <stop offset="1" stopColor="white" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="paint2_radial_101_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(285 328) rotate(90) scale(225 175)">
        <stop stopColor="white"/>
        <stop offset="1" stopColor="white" stopOpacity="0"/>
        </radialGradient>
        <clipPath id="clip0_101_2">
        <rect width="512" height="384" rx="20" fill="white"/>
        </clipPath>
        </defs>
      </svg>
    )
  }
  