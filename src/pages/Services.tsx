import { motion } from 'framer-motion'
import { Scissors, Home as HomeIcon, Stethoscope, ShoppingBag, ArrowRight } from 'lucide-react'

export const Services = () => {
  const services = [
    { 
      icon: <Scissors size={40} />, 
      title: "Pet Grooming", 
      desc: "Signature styling, aromatherapy baths, and paw-dicures.", 
      color: "bg-blue-50 text-blue-600",
      image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600"
    },
    { 
      icon: <HomeIcon size={40} />, 
      title: "Pet Boarding", 
      desc: "Climate-controlled suites with webcam access and daily play.", 
      color: "bg-purple-50 text-purple-600",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600"
    },
    { 
      icon: <Stethoscope size={40} />, 
      title: "Veterinary", 
      desc: "Advanced diagnostics, wellness exams, and dental care.", 
      color: "bg-red-50 text-red-600",
      image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=600"
    },
    { 
      icon: <ShoppingBag size={40} />, 
      title: "Pet Products", 
      desc: "Organic treats, designer collars, and orthopedic beds.", 
      color: "bg-amber-50 text-amber-600",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600"
    },
  ]

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif mb-6"
          >
            Our Premium Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto"
          >
            We've reimagined pet care with a focus on comfort, health, and style.
          </motion.p>
        </div>

        <div className="grid gap-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 bg-white p-6 md:p-8 rounded-[3rem] shadow-xl`}
            >
              <div className="w-full lg:flex-1 h-[300px] md:h-[400px] overflow-hidden rounded-[2.5rem]">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="flex-1 space-y-6 w-full">
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-[2rem] flex items-center justify-center ${service.color}`}>
                  {service.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">{service.title}</h2>
                <p className="text-lg md:text-xl text-gray-500 leading-relaxed">{service.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Certified Professionals', '24/7 Monitoring', 'Premium Products', 'Real-time Updates'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 font-medium text-gray-700">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full sm:w-auto btn-premium btn-primary px-8 py-4 flex items-center justify-center gap-2 group">
                  Learn More <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
