import { PawPrint } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-primary p-2 rounded-xl text-white">
                <PawPrint size={24} />
              </div>
              <span className="text-3xl font-bold font-serif">Paws & Palms</span>
            </div>
            <p className="text-gray-400 text-lg max-w-md leading-relaxed">
              Redefining the pet care experience since 2020. We combine modern technology with old-fashioned love to provide the best for your companions.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Shop Products</Link></li>
              <li><Link to="/booking" className="hover:text-white transition-colors">Book Appointment</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-8">Contact Us</h4>
            <p className="text-gray-400 mb-4">123 Pet Avenue, Luxury Hills<br/>Beverly Hills, CA 90210</p>
            <p className="text-primary font-bold text-xl">+1 (555) PAWS-CARE</p>
          </div>
        </div>
        <div className="pt-12 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>© 2026 Paws & Palms Premium Pet Care. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
