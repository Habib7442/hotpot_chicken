/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Calendar, 
  ArrowRight, 
  Star, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter, 
  MessageCircle, 
  ChevronRight, 
  ChevronLeft,
  X,
  Menu
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  description: string;
}

// --- Mock Data ---
const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Chicken Mandi",
    price: "₹450",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop",
    category: "Mandi",
    description: "Authentic Arabian rice with slow-cooked tender chicken."
  },
  {
    id: 2,
    name: "Peri Peri Chicken",
    price: "₹380",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=800&auto=format&fit=crop",
    category: "Grilled",
    description: "Spicy, flame-grilled chicken with our signature peri peri sauce."
  },
  {
    id: 3,
    name: "Shawarma Wrap",
    price: "₹180",
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=800&auto=format&fit=crop",
    category: "Shawarma",
    description: "Thinly sliced chicken with garlic mayo and pickles."
  },
  {
    id: 4,
    name: "Seekh Kebab",
    price: "₹320",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop",
    category: "Kebabs",
    description: "Minced chicken with spices, grilled on skewers."
  }
];

const REVIEWS = [
  {
    id: 1,
    name: "Ankit Sharma",
    rating: 5,
    text: "The Mandi here is absolutely divine. Best in Silchar!",
    date: "2 days ago"
  },
  {
    id: 2,
    name: "Priya Das",
    rating: 5,
    text: "Love the vibe and the Peri Peri chicken is to die for. Highly recommended!",
    date: "1 week ago"
  },
  {
    id: 3,
    name: "Rahul Borah",
    rating: 4,
    text: "Great food, great service. The shawarma is very authentic.",
    date: "3 days ago"
  }
];

// --- Components ---

const BrutalButton = ({ children, className = "", onClick, variant = "primary" }: { children: React.ReactNode, className?: string, onClick?: () => void, variant?: "primary" | "secondary" | "accent" }) => {
  const variants = {
    primary: "bg-[#FFC857] text-black",
    secondary: "bg-[#7A1E1E] text-white",
    accent: "bg-[#1F3D2B] text-white"
  };

  return (
    <button 
      onClick={onClick}
      className={`brutal-button ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12">
    {subtitle && <p className="font-serif italic text-lg text-[#7A1E1E] mb-2">{subtitle}</p>}
    <h2 className="text-5xl md:text-7xl leading-none">{title}</h2>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuScrollRef = React.useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen relative selection:bg-[#FFC857] selection:text-[#7A1E1E]">
      <div className="grain-overlay" />
      
      {/* --- Sticky CTA --- */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-[#25D366] brutal-border brutal-shadow flex items-center justify-center text-white"
        >
          <MessageCircle size={32} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#7A1E1E] text-white brutal-border brutal-shadow px-6 py-3 font-display font-bold uppercase hidden md:block"
        >
          Order Now
        </motion.button>
      </div>

      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-40 bg-[#FFF6E5]/80 backdrop-blur-md border-b-3 border-black px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#7A1E1E] brutal-border flex items-center justify-center text-[#FFC857] font-display font-bold text-xl">
            HP
          </div>
          <span className="font-display font-black text-2xl tracking-tighter">HOT POT CHICKEN</span>
        </div>
        
        <div className="hidden md:flex gap-8 font-display font-bold uppercase text-sm tracking-widest">
          <a href="#menu" className="hover:text-[#7A1E1E] transition-colors">Menu</a>
          <a href="#about" className="hover:text-[#7A1E1E] transition-colors">Experience</a>
          <a href="#reviews" className="hover:text-[#7A1E1E] transition-colors">Reviews</a>
          <a href="#location" className="hover:text-[#7A1E1E] transition-colors">Location</a>
        </div>

        <div className="flex items-center gap-4">
          <BrutalButton className="hidden sm:block py-2 px-4 text-xs">Book Table</BrutalButton>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            <Menu size={32} />
          </button>
        </div>
      </nav>

      {/* --- Mobile Menu --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 z-50 bg-[#FFC857] p-8 flex flex-col"
          >
            <button onClick={() => setIsMenuOpen(false)} className="self-end mb-12">
              <X size={48} />
            </button>
            <div className="flex flex-col gap-8 text-5xl font-display font-black uppercase">
              <a href="#menu" onClick={() => setIsMenuOpen(false)}>Menu</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>Experience</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href="#location" onClick={() => setIsMenuOpen(false)}>Location</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Hero Section --- */}
      <header className="relative overflow-hidden border-b-3 border-black">
        <div className="container mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-[#7A1E1E] text-[#FFC857] px-4 py-1 brutal-border mb-6 font-display font-bold uppercase text-sm tracking-widest">
              Silchar's Favorite Since 2024
            </div>
            <h1 className="text-7xl md:text-9xl mb-8 leading-[0.85]">
              FEAST LIKE <br />
              <span className="text-[#7A1E1E] glow-text">ROYALTY</span>
            </h1>
            <p className="text-xl md:text-2xl font-serif italic mb-10 max-w-md">
              Hot. Spicy. Unforgettable. Experience the authentic taste of Assam's finest grilled delicacies.
            </p>
            <div className="flex flex-wrap gap-4">
              <BrutalButton className="text-lg px-10">Order Now</BrutalButton>
              <BrutalButton variant="secondary" className="text-lg px-10">Book Table</BrutalButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 brutal-border brutal-shadow-lg overflow-hidden aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop" 
                alt="Signature Mandi" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating UI Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 z-20 bg-white brutal-border brutal-shadow p-4 hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FFC857] rounded-full flex items-center justify-center font-bold">5★</div>
                <div>
                  <p className="font-bold text-sm">Top Rated</p>
                  <p className="text-xs opacity-60">Chicken Mandi</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 z-20 bg-[#1F3D2B] text-white brutal-border brutal-shadow p-6 hidden lg:block"
            >
              <p className="font-display font-bold uppercase text-xl">Freshly Grilled</p>
              <p className="text-sm opacity-80">Every single day</p>
            </motion.div>

            {/* Retro Badge */}
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 rotate-90 hidden xl:block">
              <span className="font-display font-black text-8xl opacity-10 uppercase whitespace-nowrap">AUTHENTIC DESI</span>
            </div>
          </motion.div>
        </div>
      </header>

      {/* --- Floating Menu Preview --- */}
      <section id="menu" className="py-24 bg-[#FFF6E5]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <SectionHeading 
              title="CRAVE-WORTHY SELECTION" 
              subtitle="Explore Our Menu" 
            />
          </div>

          <div className="relative group/slider">
            {/* Left Scroll Button */}
            <button 
              onClick={() => menuScrollRef.current?.scrollBy({ left: -380, behavior: 'smooth' })}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-10 w-12 h-12 brutal-border brutal-shadow bg-white flex items-center justify-center hover:bg-[#FFC857] transition-colors opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 transition-opacity"
            >
              <ChevronLeft />
            </button>

            {/* Right Scroll Button */}
            <button 
              onClick={() => menuScrollRef.current?.scrollBy({ left: 380, behavior: 'smooth' })}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 w-12 h-12 brutal-border brutal-shadow bg-white flex items-center justify-center hover:bg-[#FFC857] transition-colors opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 transition-opacity"
            >
              <ChevronRight />
            </button>

            <div ref={menuScrollRef} className="flex gap-8 overflow-x-auto pb-12 no-scrollbar snap-x">
              {MENU_ITEMS.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -10 }}
                  className="min-w-[300px] md:min-w-[350px] brutal-card snap-start flex flex-col"
                >
                  <div className="h-64 mb-6 brutal-border overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform hover:scale-110 duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl">{item.name}</h3>
                    <span className="font-display font-bold text-xl text-[#7A1E1E]">{item.price}</span>
                  </div>
                  <p className="text-sm opacity-70 mb-6 flex-grow">{item.description}</p>
                  <BrutalButton className="w-full flex items-center justify-center gap-2">
                    <ShoppingBag size={18} /> Add to Cart
                  </BrutalButton>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <a href="#" className="font-display font-bold uppercase border-b-3 border-black hover:bg-[#FFC857] px-2 transition-all">
              View Full Menu <ArrowRight className="inline ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* --- Social Proof --- */}
      <section className="py-20 bg-[#7A1E1E] text-white border-y-3 border-black overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="flex whitespace-nowrap animate-marquee">
            <span className="text-9xl font-black uppercase mx-8">HOT POT CHICKEN</span>
            <span className="text-9xl font-black uppercase mx-8">HOT POT CHICKEN</span>
            <span className="text-9xl font-black uppercase mx-8">HOT POT CHICKEN</span>
          </div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-6xl md:text-8xl mb-4">5000+</h2>
          <p className="text-2xl font-serif italic mb-12">Happy Food Lovers & Counting</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square brutal-border brutal-shadow overflow-hidden group">
                <img 
                  src={`https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?q=80&w=400&auto=format&fit=crop&sig=${i}`} 
                  alt="Customer" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Signature Dish --- */}
      <section className="py-24 border-b-3 border-black">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="brutal-border brutal-shadow-lg overflow-hidden">
              <img 
                src="/mandi.png" 
                alt="Melting Mandi" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#FFC857] brutal-border brutal-shadow p-6 rotate-3">
              <p className="font-display font-black text-3xl">MUST TRY!</p>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <SectionHeading 
              title="MANDI THAT MELTS IN YOUR MOUTH" 
              subtitle="Our Signature Dish" 
            />
            <p className="text-xl mb-8 opacity-80">
              Our Mandi is prepared using a traditional slow-cooking method that locks in all the juices and spices, resulting in chicken that literally falls off the bone.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Authentic Arabian Spices",
                "Slow Cooked for 6+ Hours",
                "Premium Quality Farm-Fresh Meat",
                "Served with Signature Garlic Sauce"
              ].map((point, i) => (
                <li key={i} className="flex items-center gap-4 text-lg font-bold">
                  <div className="w-6 h-6 bg-[#FFC857] brutal-border flex items-center justify-center">
                    <ChevronRight size={16} />
                  </div>
                  {point}
                </li>
              ))}
            </ul>
            <BrutalButton className="text-xl px-12">Order Signature Mandi</BrutalButton>
          </div>
        </div>
      </section>

      {/* --- Experience / Ambience --- */}
      <section id="about" className="py-24 bg-[#FFF6E5] relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <SectionHeading 
              title="NOT JUST FOOD — IT’S AN EXPERIENCE" 
              subtitle="The Ambience" 
            />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 brutal-border brutal-shadow h-[400px] overflow-hidden relative group">
              <img 
                src="/interior_1.jpeg" 
                alt="Interior" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <p className="text-white font-display font-bold text-3xl uppercase">Warm Lights & Cozy Seating</p>
              </div>
            </div>
            <div className="brutal-border brutal-shadow h-[400px] overflow-hidden group">
              <img 
                src="/interior_2.jpeg" 
                alt="Kitchen" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- Order System UI --- */}
      <section className="py-24 border-y-3 border-black bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading 
              title="ORDER IN 4 SIMPLE STEPS" 
              subtitle="Seamless Experience" 
            />
            <div className="space-y-8">
              {[
                { step: "01", title: "Select", desc: "Choose your favorite dishes from our menu." },
                { step: "02", title: "Customize", desc: "Add extra spice or your favorite sides." },
                { step: "03", title: "Order", desc: "Confirm your order via WhatsApp or Web." },
                { step: "04", title: "Enjoy", desc: "Get it delivered hot or pick it up fresh." }
              ].map((s, i) => (
                <div key={i} className="flex gap-6">
                  <div className="text-4xl font-display font-black text-[#7A1E1E] opacity-20">{s.step}</div>
                  <div>
                    <h4 className="text-2xl mb-1">{s.title}</h4>
                    <p className="opacity-70">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 flex items-center gap-6">
              <BrutalButton className="flex items-center gap-2">
                <MessageCircle size={20} /> Order on WhatsApp
              </BrutalButton>
              <span className="font-serif italic">or call us at +91 98765 43210</span>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="w-[300px] h-[600px] brutal-border brutal-shadow-lg bg-[#FFF6E5] rounded-[40px] overflow-hidden relative border-[12px] border-black">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20"></div>
              <div className="p-6 pt-12">
                <div className="flex justify-between items-center mb-6">
                  <div className="font-display font-bold">HOT POT</div>
                  <ShoppingBag size={20} />
                </div>
                <div className="space-y-4">
                  <div className="brutal-border bg-white p-3 flex gap-3">
                    <div className="w-16 h-16 bg-gray-200 brutal-border"></div>
                    <div>
                      <p className="font-bold text-sm">Chicken Mandi</p>
                      <p className="text-xs text-[#7A1E1E]">₹450</p>
                    </div>
                  </div>
                  <div className="brutal-border bg-white p-3 flex gap-3">
                    <div className="w-16 h-16 bg-gray-200 brutal-border"></div>
                    <div>
                      <p className="font-bold text-sm">Shawarma Wrap</p>
                      <p className="text-xs text-[#7A1E1E]">₹180</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6 bg-white border-t-3 border-black">
                  <div className="flex justify-between mb-4 font-bold">
                    <span>Total</span>
                    <span>₹630</span>
                  </div>
                  <button className="w-full bg-[#FFC857] brutal-border py-3 font-display font-bold uppercase">Checkout</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Reviews Section --- */}
      <section id="reviews" className="py-24 bg-[#FFF6E5]">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="WHAT OUR FOODIES SAY" 
            subtitle="Testimonials" 
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="brutal-card bg-white">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#FFC857" color="#FFC857" />
                  ))}
                </div>
                <p className="text-lg mb-6 font-serif">"{review.text}"</p>
                <div className="flex justify-between items-center">
                  <span className="font-display font-bold uppercase">{review.name}</span>
                  <span className="text-xs opacity-50 uppercase">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Location + Contact --- */}
      <section id="location" className="py-24 border-t-3 border-black bg-[#1F3D2B] text-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading 
              title="FIND US EASILY" 
              subtitle="Visit Us" 
            />
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#FFC857] brutal-border flex items-center justify-center text-black shrink-0">
                  <MapPin />
                </div>
                <div>
                  <h4 className="text-2xl mb-2 uppercase font-display">Address</h4>
                  <p className="text-xl opacity-80">Hot Pot Chicken, Nagatilla point, Trinayani Ln, Kanakpur, Silchar, Kanakpur Part-II, Assam 788005</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#FFC857] brutal-border flex items-center justify-center text-black shrink-0">
                  <Phone />
                </div>
                <div>
                  <h4 className="text-2xl mb-2 uppercase font-display">Contact</h4>
                  <p className="text-xl opacity-80">+91 98765 43210</p>
                  <p className="text-xl opacity-80">hello@hotpotchicken.com</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#FFC857] brutal-border flex items-center justify-center text-black shrink-0">
                  <Calendar />
                </div>
                <div>
                  <h4 className="text-2xl mb-2 uppercase font-display">Hours</h4>
                  <p className="text-xl opacity-80">Mon - Sun: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
            <div className="mt-12">
              <BrutalButton className="text-black">Get Directions</BrutalButton>
            </div>
          </div>
          
          <div className="h-[500px] brutal-border brutal-shadow-lg grayscale invert opacity-80 overflow-hidden">
            <iframe 
              src="https://maps.google.com/maps?q=Hot%20Pot%20Chicken%2C%20Nagatilla%20point%2C%20Trinayani%20Ln%2C%20Kanakpur%2C%20Silchar%2C%20Assam%20788005&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 bg-[#FFF6E5] border-t-3 border-black">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#7A1E1E] brutal-border flex items-center justify-center text-[#FFC857] font-display font-bold text-xl">
                HP
              </div>
              <span className="font-display font-black text-2xl tracking-tighter">HOT POT CHICKEN</span>
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="w-12 h-12 brutal-border brutal-shadow bg-white flex items-center justify-center hover:bg-[#FFC857] transition-colors"><Instagram /></a>
              <a href="#" className="w-12 h-12 brutal-border brutal-shadow bg-white flex items-center justify-center hover:bg-[#FFC857] transition-colors"><Facebook /></a>
              <a href="#" className="w-12 h-12 brutal-border brutal-shadow bg-white flex items-center justify-center hover:bg-[#FFC857] transition-colors"><Twitter /></a>
            </div>
          </div>
          
          <div className="border-t-3 border-black pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-bold uppercase tracking-widest">
            <p>© 2026 HOT POT CHICKEN. ALL RIGHTS RESERVED.</p>
            <p>Made with ❤️ in Assam</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#7A1E1E]">Privacy Policy</a>
              <a href="#" className="hover:text-[#7A1E1E]">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}} />
    </div>
  );
}
