import { motion } from 'framer-motion'
import { ShoppingBag, Star, Filter } from 'lucide-react'

export const Products = () => {
  const products = [
    { name: "Organic Paw Balm", price: "$24.00", category: "Care", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400" },
    { name: "Velvet Sleep Nest", price: "$120.00", category: "Comfort", img: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&q=80&w=400" },
    { name: "Smart GPS Collar", price: "$89.00", category: "Tech", img: "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&q=80&w=400" },
    { name: "Gourmet Treat Box", price: "$35.00", category: "Food", img: "https://images.unsplash.com/photo-1582718949155-116ce4031cbe?auto=format&fit=crop&q=80&w=400" },
    { name: "Designer Leash Set", price: "$55.00", category: "Style", img: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&q=80&w=400" },
    { name: "Orthopedic Bed", price: "$150.00", category: "Comfort", img: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&q=80&w=400" },
  ]

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8 text-center md:text-left">
          <div>
            <h1 className="text-4xl md:text-7xl font-serif mb-6">Premium Shop</h1>
            <p className="text-lg md:text-xl text-gray-500">Curated essentials for the modern pet parent.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white rounded-2xl shadow-sm border border-gray-100 font-bold hover:shadow-md transition-all">
            <Filter size={20} />
            Filter Products
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {products.map((product, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }} 
              className="group"
            >
              <div className="aspect-square rounded-[2.5rem] overflow-hidden bg-gray-100 mb-6 relative">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                  {product.category}
                </div>
                <button className="absolute bottom-6 right-6 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  <ShoppingBag size={20} className="text-primary" />
                </button>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{product.name}</h3>
                  <div className="flex text-accent gap-0.5 mb-2">
                    {[1,2,3,4,5].map(star => <Star key={star} size={14} fill="currentColor" />)}
                  </div>
                </div>
                <p className="text-primary font-bold text-xl">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
