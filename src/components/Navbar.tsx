import { motion, AnimatePresence } from 'framer-motion'
import { PawPrint, Calendar, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 glass px-6 md:px-12 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2">
        <motion.div
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="bg-primary p-2 rounded-xl text-white shadow-lg shadow-primary/20"
        >
          <PawPrint size={24} />
        </motion.div>
        <span className="text-2xl font-bold font-serif tracking-tight">Paws & Palms</span>
      </Link>

      <div className="hidden md:flex items-center gap-10 font-medium">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            to={link.path} 
            className={`relative group ${location.pathname === link.path ? 'text-primary' : ''}`}
          >
            {link.name}
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
          </Link>
        ))}
        <Link to="/booking" className="btn-premium btn-primary flex items-center gap-2">
          <Calendar size={18} />
          Book Now
        </Link>
      </div>

      <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <X /> : <Menu />}
      </button>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-bold font-serif">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </Link>
              ))}
              <Link to="/booking" onClick={() => setIsMenuOpen(false)} className="btn-premium btn-primary w-full py-5 mt-4 text-center">
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
