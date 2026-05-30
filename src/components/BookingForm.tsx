import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, User, MessageSquare, CheckCircle } from 'lucide-react'

export const BookingForm = () => {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const nextStep = () => setStep(s => s + 1)
  const prevStep = () => setStep(s => s - 1)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 2000)
  }

  return (
    <div className="max-w-xl mx-auto glass p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form 
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold">Book a Session</h3>
              <p className="text-gray-500 mt-2">Step {step} of 3</p>
            </div>

            {step === 1 && (
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Grooming', 'Boarding', 'Medical', 'Training'].map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={nextStep}
                      className="p-4 rounded-xl md:rounded-2xl border-2 border-gray-100 hover:border-primary hover:bg-primary/5 transition-all text-left group"
                    >
                      <span className="font-bold group-hover:text-primary">{service}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="space-y-4"
              >
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="date" 
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary outline-none"
                    required
                  />
                </div>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <select className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary outline-none appearance-none">
                    <option>09:00 AM</option>
                    <option>11:00 AM</option>
                    <option>02:00 PM</option>
                    <option>04:00 PM</option>
                  </select>
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={prevStep} className="flex-1 py-4 text-gray-500 font-bold">Back</button>
                  <button type="button" onClick={nextStep} className="flex-[2] btn-premium btn-primary">Continue</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="space-y-4"
              >
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary outline-none"
                    required
                  />
                </div>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 text-gray-400" size={20} />
                  <textarea 
                    placeholder="Any special notes?"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary outline-none h-32"
                  ></textarea>
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={prevStep} className="flex-1 py-4 text-gray-500 font-bold">Back</button>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="flex-[2] btn-premium btn-primary flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : 'Confirm Booking'}
                  </button>
                </div>
              </motion.div>
            )}
          </motion.form>
        ) : (
          <motion.div 
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-12"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 10 }}
              className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle size={48} />
            </motion.div>
            <h3 className="text-3xl font-bold">Booking Confirmed!</h3>
            <p className="text-gray-500 mt-4">We've sent the details to your email. See you soon!</p>
            <button 
              onClick={() => { setIsSuccess(false); setStep(1); }}
              className="mt-8 btn-premium btn-secondary"
            >
              Book Another Session
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
