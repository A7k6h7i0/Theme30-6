import { motion } from 'framer-motion'
import { BookingForm } from '../components/BookingForm'

export const Booking = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif mb-6"
          >
            Book Your Session
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto"
          >
            Ready for a spa day? Book your appointment in less than 2 minutes. Your pet will thank you later.
          </motion.p>
        </div>
        
        <div className="relative">
          {/* Decorative elements */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"></div>
          
          <BookingForm />
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-8 text-center">
          {[
            { title: "Select Service", desc: "Choose from our range of premium pet care options." },
            { title: "Pick a Date", desc: "Find a time that works best for you and your pet." },
            { title: "Confirm", desc: "Get instant confirmation and a reminder for your visit." },
          ].map((step, i) => (
            <div key={i} className="space-y-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-md font-bold text-primary">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
