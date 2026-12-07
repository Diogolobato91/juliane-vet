import React from 'react';

export default function PetAnimation({ className = "w-full max-w-[340px]" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      
      {/* Background ambient circular glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-purple-200/40 via-brand-sage-200/40 to-brand-sand-100/40 blur-2xl -z-10" />

      <svg 
        viewBox="0 0 400 320" 
        className="w-full h-auto drop-shadow-lg select-none"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Ilustração animada de cão e gato em atendimento preventivo"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="podiumGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#faf9f6" />
            <stop offset="100%" stopColor="#edebe6" />
          </linearGradient>

          <linearGradient id="dogFur" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5efe6" />
            <stop offset="100%" stopColor="#e3d6c4" />
          </linearGradient>

          <linearGradient id="dogSpots" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a77a52" />
            <stop offset="100%" stopColor="#875836" />
          </linearGradient>

          <linearGradient id="catFur" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f0edf5" />
          </linearGradient>

          <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9d4edd" />
            <stop offset="100%" stopColor="#7b2cbf" />
          </linearGradient>

          <linearGradient id="sageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c5cab0" />
            <stop offset="100%" stopColor="#9ca274" />
          </linearGradient>
        </defs>

        {/* Soft Ground / Rug ellipse */}
        <ellipse cx="200" cy="270" rx="170" ry="35" fill="url(#podiumGrad)" stroke="#e3e0d8" strokeWidth="2" />
        <ellipse cx="200" cy="270" rx="140" ry="25" fill="#f4f2ec" opacity="0.6" />

        {/* ----------------- DOG ELEMENT (Left & Center) ----------------- */}
        <g id="dog" className="transition-transform duration-300 hover:scale-[1.02]">
          
          {/* Dog Tail (Animated wag) */}
          <g className="animate-tail-wag" style={{ transformOrigin: '80px 250px' }}>
            <path d="M75 250 C 40 240, 20 200, 45 185 C 50 180, 58 190, 50 210 C 60 220, 75 240, 80 250 Z" fill="url(#dogSpots)" />
          </g>

          {/* Dog Body */}
          <path d="M80 260 C 80 180, 140 170, 180 180 C 210 190, 220 240, 215 265 C 215 270, 75 270, 80 260 Z" fill="url(#dogFur)" stroke="#d4c6b2" strokeWidth="2" />
          {/* Dog patch on back */}
          <path d="M100 210 C 115 190, 150 195, 160 220 C 150 245, 110 240, 100 210 Z" fill="url(#dogSpots)" opacity="0.9" />

          {/* Dog Head */}
          <g className="animate-float-slow" style={{ animationDuration: '4.5s' }}>
            {/* Dog Left Ear (droopy friendly) */}
            <path d="M95 105 C 80 85, 60 95, 65 140 C 70 165, 85 160, 95 130 Z" fill="url(#dogSpots)" />
            {/* Dog Right Ear */}
            <path d="M190 105 C 205 85, 225 95, 220 140 C 215 165, 200 160, 190 130 Z" fill="url(#dogSpots)" />

            {/* Dog Head Base */}
            <ellipse cx="145" cy="120" rx="55" ry="48" fill="url(#dogFur)" stroke="#d4c6b2" strokeWidth="2" />
            
            {/* Dog Eye Patch (Right eye) */}
            <path d="M150 85 C 180 80, 195 110, 185 135 C 170 150, 145 140, 145 110 Z" fill="url(#dogSpots)" opacity="0.95" />

            {/* Dog Snout */}
            <ellipse cx="145" cy="140" rx="26" ry="20" fill="#ffffff" />
            {/* Dog Nose */}
            <path d="M137 130 C 141 126, 149 126, 153 130 C 156 134, 152 142, 145 144 C 138 142, 134 134, 137 130 Z" fill="#3c2f2f" />
            {/* Dog Mouth */}
            <path d="M145 144 L 145 150 M 138 150 Q 145 156 152 150" stroke="#3c2f2f" strokeWidth="2" strokeLinecap="round" />

            {/* Dog Eyes (Friendly sparkle) */}
            {/* Left Eye */}
            <circle cx="125" cy="115" r="6" fill="#2c221e" />
            <circle cx="123" cy="113" r="2" fill="#ffffff" />
            {/* Right Eye (Inside patch) */}
            <circle cx="165" cy="115" r="6" fill="#2c221e" />
            <circle cx="163" cy="113" r="2" fill="#ffffff" />

            {/* Dog Collar in Brand Violet with Gold Charm */}
            <path d="M110 162 Q 145 174 180 162" stroke="#7b2cbf" strokeWidth="6" strokeLinecap="round" />
            <circle cx="145" cy="172" r="5" fill="#b5b995" stroke="#7b2cbf" strokeWidth="1.5" />
          </g>

        </g>

        {/* ----------------- CAT ELEMENT (Right) ----------------- */}
        <g id="cat" className="transition-transform duration-300 hover:scale-[1.02]">
          
          {/* Cat Tail (Gentle curl) */}
          <path d="M330 260 C 365 250, 375 200, 350 180 C 342 175, 335 185, 345 195 C 360 210, 350 245, 325 255 Z" fill="url(#catFur)" stroke="#d8d3e0" strokeWidth="1.5" />

          {/* Cat Body */}
          <path d="M225 265 C 230 200, 275 190, 310 200 C 335 210, 340 245, 335 265 Z" fill="url(#catFur)" stroke="#d8d3e0" strokeWidth="2" />

          {/* Cat Head */}
          <g className="animate-float-slow" style={{ animationDuration: '3.8s', animationDelay: '0.6s' }}>
            {/* Cat Ears (Pointed) */}
            {/* Left Ear */}
            <path d="M242 120 L 235 75 L 268 95 Z" fill="url(#catFur)" stroke="#d8d3e0" strokeWidth="1.5" />
            <path d="M244 112 L 240 85 L 262 98 Z" fill="#f8c8d8" opacity="0.7" />

            {/* Right Ear */}
            <path d="M305 95 L 338 75 L 331 120 Z" fill="url(#catFur)" stroke="#d8d3e0" strokeWidth="1.5" />
            <path d="M311 98 L 333 85 L 329 112 Z" fill="#f8c8d8" opacity="0.7" />

            {/* Cat Head Circle */}
            <ellipse cx="286" cy="130" rx="46" ry="40" fill="url(#catFur)" stroke="#d8d3e0" strokeWidth="2" />

            {/* Cat Eyes (Cyan / Teal Bright Eyes like logo) */}
            <ellipse cx="268" cy="126" rx="7" ry="9" fill="#17b890" />
            <ellipse cx="268" cy="126" rx="3.5" ry="8" fill="#11322b" />
            <circle cx="266" cy="122" r="2.5" fill="#ffffff" />

            <ellipse cx="304" cy="126" rx="7" ry="9" fill="#17b890" />
            <ellipse cx="304" cy="126" rx="3.5" ry="8" fill="#11322b" />
            <circle cx="302" cy="122" r="2.5" fill="#ffffff" />

            {/* Cat Nose & Whiskers */}
            <polygon points="286,137 282,133 290,133" fill="#f8a5c2" />
            <path d="M286 137 L 286 142 M 282 142 Q 286 146 290 142" stroke="#685b5b" strokeWidth="1.5" strokeLinecap="round" />
            {/* Whiskers */}
            <path d="M255 137 L 232 134 M 255 142 L 230 145 M 317 137 L 340 134 M 317 142 L 342 145" stroke="#b0a8ba" strokeWidth="1.2" strokeLinecap="round" />

            {/* Cat Sage Green Collar */}
            <path d="M258 163 Q 286 172 314 163" stroke="#b5b995" strokeWidth="5" strokeLinecap="round" />
            <circle cx="286" cy="170" r="4" fill="#7b2cbf" />
          </g>

        </g>

        {/* ----------------- FLOATING MEDICAL SYRINGE & SHIELD ----------------- */}
        <g id="medical-care" className="animate-float-slow" style={{ animationDuration: '3.2s', animationDelay: '1s' }}>
          
          {/* Shield Badge of Preventive Care */}
          <g transform="translate(165, 20) scale(0.9)">
            <path d="M40 0 C 70 0, 80 15, 80 40 C 80 65, 50 85, 40 92 C 30 85, 0 65, 0 40 C 0 15, 10 0, 40 0 Z" fill="url(#purpleGrad)" filter="drop-shadow(0 4px 10px rgba(123,44,191,0.3))" />
            
            {/* White Cross on Shield */}
            <path d="M40 22 L 40 62 M 20 42 L 60 42" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
            
            {/* Little Sparkles */}
            <circle cx="78" cy="10" r="3" fill="#b5b995" className="animate-ping" style={{ animationDuration: '3s' }} />
          </g>

          {/* Gentle Syringe Element (Stylized, friendly & soft, matching reference PDF) */}
          <g transform="translate(195, 85) rotate(-35) scale(0.8)">
            {/* Syringe body */}
            <rect x="0" y="0" width="16" height="50" rx="3" fill="#ffffff" stroke="#7e8a8c" strokeWidth="2" />
            {/* Liquid inside (Sage Green) */}
            <rect x="2" y="16" width="12" height="30" rx="1" fill="#b5b995" opacity="0.85" />
            {/* Measurement lines */}
            <line x1="4" y1="22" x2="10" y2="22" stroke="#7e8a8c" strokeWidth="1" />
            <line x1="4" y1="30" x2="10" y2="30" stroke="#7e8a8c" strokeWidth="1" />
            <line x1="4" y1="38" x2="10" y2="38" stroke="#7e8a8c" strokeWidth="1" />
            {/* Plunger */}
            <rect x="5" y="-12" width="6" height="14" fill="#a79680" stroke="#7e8a8c" strokeWidth="1" />
            <line x1="1" y1="-12" x2="15" y2="-12" stroke="#7e8a8c" strokeWidth="2" strokeLinecap="round" />
            {/* Needle base and tip */}
            <polygon points="5,50 11,50 8,56" fill="#7b2cbf" />
            <line x1="8" y1="56" x2="8" y2="72" stroke="#7e8a8c" strokeWidth="1.5" strokeLinecap="round" />
          </g>

        </g>

      </svg>
    </div>
  );
}

