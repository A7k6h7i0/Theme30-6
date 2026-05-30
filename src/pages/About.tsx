import { motion } from 'framer-motion'
import { Heart, Star, Shield, Users } from 'lucide-react'
import { PetIllustration } from '../components/PetIllustration'

export const About = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Story</span>
            <h1 className="text-4xl md:text-7xl font-serif mt-6 mb-8">Built on Love and Passion</h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
              Paws & Palms was founded in 2020 with a simple mission: to provide pets with the same level of luxury and care that their owners enjoy. 
            </p>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              What started as a small boutique grooming salon has grown into a full-service premium pet care destination, serving thousands of happy pets and their parents across the country.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=800" 
              alt="Team with pets" 
              className="rounded-[3rem] md:rounded-[4rem] shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl flex items-center gap-4">
              <div className="text-3xl md:text-4xl font-bold text-primary">6+</div>
              <div className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider">Years of<br/>Excellence</div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {[
            { icon: <Heart fill="currentColor" />, title: "Passion", desc: "We treat every pet like our own family." },
            { icon: <Star fill="currentColor" />, title: "Quality", desc: "Only the finest products and services." },
            { icon: <Shield fill="currentColor" />, title: "Safety", desc: "Your pet's safety is our top priority." },
            { icon: <Users fill="currentColor" />, title: "Community", desc: "Building a community of pet lovers." },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-xl text-center"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-secondary/30 rounded-[3rem] md:rounded-[4rem] p-8 md:p-24 flex flex-col lg:flex-row items-center gap-12 md:gap-16 mb-32">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-serif mb-8">Meet Our Furry Ambassadors</h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Our team isn't just humans! Meet the pets that inspired Paws & Palms and continue to test every product and service we offer.
            </p>
            <button className="btn-premium btn-primary px-10 py-5">Meet the Team</button>
          </div>
          <div className="flex-1 flex justify-center gap-4 md:gap-8 scale-75 md:scale-100">
            <PetIllustration type="dog" />
            <PetIllustration type="cat" />
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="py-24">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif">Why Paws & Palms?</h2>
            <p className="text-xl text-gray-500 mt-4">The difference is in the details.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Expert Care', desc: 'Our team consists of certified professionals with years of experience.' },
              { title: 'Premium Products', desc: 'We only use organic, eco-friendly, and pet-safe products.' },
              { title: '24/7 Monitoring', desc: 'Your pet is never alone with our round-the-clock supervision.' },
              { title: 'Personalized Attention', desc: 'Every pet gets a tailored care plan based on their needs.' },
              { title: 'Modern Facilities', desc: 'Climate-controlled, clean, and stress-free environments.' },
              { title: 'Real-time Updates', desc: 'Stay connected with your pet through our photo and video updates.' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <h3 className="text-xl font-bold mb-3 text-primary">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
