import { motion } from 'framer-motion'
import { ArrowRight, Star, Shield, Heart } from 'lucide-react'
import { PetIllustration } from '../components/PetIllustration'
import { Link } from 'react-router-dom'

export const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 px-6 overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-secondary text-primary px-5 py-2 rounded-full text-sm font-bold tracking-wide uppercase mb-6"
            >
              ✨ The Gold Standard in Pet Care
            </motion.span>
            <h1 className="text-4xl sm:text-5xl md:text-8xl leading-[1.1] font-serif">
              Love, Care & <span className="text-primary italic relative">
                Luxury.
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-accent/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0, 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 mt-8 max-w-lg leading-relaxed">
              Experience a new era of pet wellness. From bespoke grooming to 5-star boarding, we treat your companions like the family they are.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 mt-12">
              <Link to="/services" className="btn-premium btn-primary px-10 py-5 text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group">
                Start Journey <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="btn-premium btn-secondary px-10 py-5 text-lg text-center">Our Story</Link>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-12 h-12 rounded-full border-4 border-white" alt="User" />
                ))}
              </div>
              <div>
                <div className="flex text-accent">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm font-bold text-gray-500">Loved by 2,000+ Pet Parents</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800" 
                alt="Happy Dog" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            <div className="absolute -right-12 -bottom-12 z-20 hidden lg:block">
              <PetIllustration type="dog" />
            </div>

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -left-8 glass p-6 rounded-[2rem] shadow-2xl z-20"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                  <Shield size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold">100%</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Safety Record</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <img 
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800" 
              alt="Pets playing" 
              className="rounded-[3rem] shadow-2xl"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-5xl font-serif mb-6">A Second Home for Your Furry Friends</h2>
            <p className="text-xl text-gray-500 mb-8 leading-relaxed">
              We provide a safe, fun, and loving environment for your pets. Whether they're here for a quick groom or a long stay, they'll feel right at home.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <Heart size={20} fill="currentColor" />
                </div>
                <span className="font-bold">Loved by Pets</span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 text-accent rounded-full flex items-center justify-center">
                  <Shield size={20} fill="currentColor" />
                </div>
                <span className="font-bold">Safe Environment</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="py-24 bg-white px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif">Captured Moments</h2>
            <p className="text-xl text-gray-500 mt-4">Happy pets, happy lives.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=400",
            ].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                className="aspect-square rounded-3xl overflow-hidden shadow-lg"
              >
                <img src={img} alt="Pet" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-secondary/10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif mb-4">What Pet Parents Say</h2>
            <div className="flex justify-center text-accent gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={24} fill="currentColor" />)}
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", pet: "Bella (Golden Retriever)", text: "The grooming service here is exceptional. Bella always comes back looking like a queen and smelling amazing!" },
              { name: "Michael Chen", pet: "Luna (Maine Coon)", text: "I was nervous about boarding Luna, but the webcam access and daily updates made me feel so much better. Highly recommend!" },
              { name: "Emily Davis", pet: "Charlie (Beagle)", text: "The veterinary team is so knowledgeable and compassionate. They took great care of Charlie during his checkup." },
            ].map((review, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl relative"
              >
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-serif text-2xl">
                  "
                </div>
                <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                <div>
                  <p className="font-bold text-lg">{review.name}</p>
                  <p className="text-primary text-sm font-medium">{review.pet}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
