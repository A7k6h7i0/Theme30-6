import { motion } from 'framer-motion'

export const PetIllustration = ({ type = 'dog' }: { type?: 'dog' | 'cat' }) => {
  return (
    <motion.div 
      className="relative w-48 h-48 md:w-64 md:h-64"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Simple SVG Dog/Cat Illustration with animations */}
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {type === 'dog' ? (
          <g>
            {/* Body */}
            <motion.circle 
              cx="100" cy="120" r="50" fill="#E5E7EB" 
              animate={{ scaleY: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {/* Head */}
            <motion.circle 
              cx="100" cy="70" r="40" fill="#F3F4F6" 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {/* Ears */}
            <motion.path 
              d="M70 40 Q60 10 40 40" stroke="#E5E7EB" strokeWidth="15" fill="none" strokeLinecap="round" 
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.path 
              d="M130 40 Q140 10 160 40" stroke="#E5E7EB" strokeWidth="15" fill="none" strokeLinecap="round" 
              animate={{ rotate: [5, -5, 5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            {/* Eyes */}
            <circle cx="85" cy="65" r="4" fill="#1F2937" />
            <circle cx="115" cy="65" r="4" fill="#1F2937" />
            {/* Nose */}
            <circle cx="100" cy="80" r="6" fill="#1F2937" />
            {/* Tongue */}
            <motion.path 
              d="M95 95 Q100 110 105 95" fill="#F87171" 
              animate={{ scaleY: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            />
          </g>
        ) : (
          <g>
            {/* Cat Body */}
            <motion.circle 
              cx="100" cy="120" r="45" fill="#FEE2E2" 
              animate={{ scaleX: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            {/* Cat Head */}
            <motion.circle 
              cx="100" cy="75" r="35" fill="#FFF1F2" 
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            {/* Ears */}
            <path d="M75 50 L65 20 L90 45" fill="#FEE2E2" />
            <path d="M125 50 L135 20 L110 45" fill="#FEE2E2" />
            {/* Eyes */}
            <motion.circle 
              cx="88" cy="75" r="3" fill="#1F2937" 
              animate={{ scaleY: [1, 0.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
            />
            <motion.circle 
              cx="112" cy="75" r="3" fill="#1F2937" 
              animate={{ scaleY: [1, 0.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
            />
            {/* Whiskers */}
            <line x1="60" y1="85" x2="80" y2="85" stroke="#FDA4AF" strokeWidth="2" />
            <line x1="60" y1="92" x2="80" y2="90" stroke="#FDA4AF" strokeWidth="2" />
            <line x1="140" y1="85" x2="120" y2="85" stroke="#FDA4AF" strokeWidth="2" />
            <line x1="140" y1="92" x2="120" y2="90" stroke="#FDA4AF" strokeWidth="2" />
          </g>
        )}
      </svg>
    </motion.div>
  )
}
