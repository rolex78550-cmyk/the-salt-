import { MapPin, Phone, Clock, Star, ArrowRight, ChevronRight, Menu, X, Instagram, Facebook, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const NAV_LINKS = ["Welcome", "Menu", "Reviews", "Visit"];

const MENU_HIGHLIGHTS = [
  {
    name: "Tandoor Specials",
    desc: "Smoky, authentic flavors straight from our traditional clay oven.",
    image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?q=80&w=2070&auto=format&fit=crop",
  },
  {
    name: "Aromatic Biryanis",
    desc: "Rich, fragrant rice delicacies layered with spices and tender meat.",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=2070&auto=format&fit=crop",
  },
  {
    name: "Pan-Asian & Chinese",
    desc: "Wok-tossed perfection delivering bold, vibrant, and umami-rich tastes.",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Signature Mocktails",
    desc: "Refreshing, handcrafted beverages to perfectly complement your meal.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
  },
];

const REVIEWS = [
  {
    text: "Sweet aromatic and magnificent taste. One of the best Restro.",
    author: "Local Guide",
    timing: "4 weeks ago"
  },
  {
    text: "Fantastic service & Fabulous taste❤️, Must Visit. Best in Town 👌",
    author: "Nilesh Kumar Singh",
    timing: "6 months ago"
  },
  {
    text: "Highly Recommended – Salt Restaurant. Had a wonderful dining experience...",
    author: "Biswadeep Patra",
    timing: "3 months ago"
  },
  {
    text: "Food good, staff good, service Good, Everybody here is amazing.",
    author: "Happy Customer",
    timing: "Recent"
  }
];

// Reusable animation preset for smooth fade-up
const fadeUpProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reviews, setReviews] = useState(REVIEWS);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", text: "", rating: 5 });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingReview(true);
    setTimeout(() => {
      setReviews([{ text: newReview.text, author: newReview.name, timing: "Just now" }, ...reviews]);
      setIsReviewModalOpen(false);
      setNewReview({ name: "", text: "", rating: 5 });
      setIsSubmittingReview(false);
    }, 800);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F5F5] font-sans selection:bg-[#C4A484] selection:text-black flex flex-col relative overflow-x-hidden">
      {/* Design Accents */}
      <div className="fixed top-1/2 right-[-50px] transform -translate-y-1/2 opacity-[0.03] select-none pointer-events-none z-0">
        <span className="text-[400px] font-serif overflow-hidden">NaCl</span>
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled
            ? "bg-[#050505]/80 backdrop-blur-md border-[rgba(255,255,255,0.05)] py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="font-[Oswald] text-3xl md:text-4xl tracking-widest uppercase font-bold cursor-pointer">
            THE SALT
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.1em] font-medium text-[rgba(245,242,237,0.7)]">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="hover:text-white transition-colors duration-300"
              >
                {link}
              </a>
            ))}
            <a
              href="https://ezymeal.in"
              target="_blank"
              rel="noreferrer"
              className="ml-4 px-8 py-3 bg-white text-black text-[12px] font-bold uppercase tracking-widest hover:bg-[#C4A484] transition-colors"
            >
              Order Online
            </a>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="md:hidden text-[rgba(245,242,237,0.7)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#050505] pt-28 px-6 flex flex-col gap-8 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-3xl tracking-wide uppercase border-b border-[rgba(255,255,255,0.1)] pb-4"
              >
                {link}
              </a>
            ))}
            <a
              href="https://ezymeal.in"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 bg-white text-black text-center px-8 py-4 uppercase tracking-widest text-[12px] font-bold"
            >
              Order Online
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop"
            alt="The Salt Restaurant Interior"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/40 to-[#050505]" />
        </div>
        
        <div className="flex-1 flex flex-col justify-center px-6 md:px-12 relative z-10 w-full max-w-[1400px] mx-auto h-full pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-end gap-4 mb-2"
          >
            <span className="text-[#C4A484] text-5xl md:text-7xl italic font-serif font-black pr-4">the</span>
            <div className="h-[2px] w-16 md:w-32 bg-[#C4A484] mb-4 opacity-80"></div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[120px] sm:text-[160px] md:text-[200px] lg:text-[250px] font-serif font-black leading-[0.75] tracking-tighter uppercase mb-8"
          >
            SALT
          </motion.h1>

          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-8 max-w-full">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="max-w-md"
            >
              <p className="text-2xl font-serif italic text-white/80 leading-relaxed mb-4">
                “Sweet aromatic and magnificent taste. One of the best culinary experiences in the heart of Odisha.”
              </p>
              <p className="md:text-lg text-[#F5F5F5]/60 font-light leading-relaxed mb-8">
                A premium multicuisine fine dining experience serving Indian, Chinese, Tandoor, Biryanis, and refreshing mocktails.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://ezymeal.in"
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-3 bg-white text-black text-[12px] font-bold uppercase tracking-widest hover:bg-[#C4A484] transition-colors text-center"
                >
                  Order Online
                </a>
                <a
                  href="#menu"
                  className="px-8 py-3 border border-white/20 text-white text-[12px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors text-center"
                >
                  View Menu
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="lg:text-right flex flex-row lg:flex-col gap-8 lg:gap-4 hidden sm:flex"
            >
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase opacity-40 mb-1 lg:justify-end flex">Location</p>
                <p className="text-sm font-medium">DNK Main Road, Umerkote<br/>Odisha 764073</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase opacity-40 mb-1 lg:justify-end flex">Status</p>
                <p className="text-sm font-medium flex items-center lg:justify-end gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                  Closed · Opens 11:30 AM
                </p>
              </div>
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-[rgba(255,255,255,0.5)] to-transparent" />
        </motion.div>
      </header>

      {/* Marquee Section */}
      <div className="w-full bg-[#C4A484] text-black py-6 overflow-hidden flex whitespace-nowrap border-y border-white/10">
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="flex font-[Oswald] text-4xl sm:text-5xl font-black tracking-widest uppercase italic gap-8 items-center"
        >
          <span>THE SALT RESTAURANT</span> <span>•</span>
          <span>BEST IN UMERKOTE</span> <span>•</span>
          <span>FINE DINING EXPERIENCE</span> <span>•</span>
          <span>MULTICUISINE PERFECTION</span> <span>•</span>
          <span>THE SALT RESTAURANT</span> <span>•</span>
          <span>BEST IN UMERKOTE</span> <span>•</span>
          <span>FINE DINING EXPERIENCE</span> <span>•</span>
          <span>MULTICUISINE PERFECTION</span> <span>•</span>
          <span>THE SALT RESTAURANT</span> <span>•</span>
          <span>BEST IN UMERKOTE</span> <span>•</span>
          <span>FINE DINING EXPERIENCE</span> <span>•</span>
          <span>MULTICUISINE PERFECTION</span> <span>•</span>
        </motion.div>
      </div>

      {/* About/Welcome Section */}
      <section id="welcome" className="py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUpProps}>
            <div className="text-[11px] tracking-[0.2em] uppercase text-[rgba(245,242,237,0.5)] mb-6 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-[rgba(245,242,237,0.3)]" />
              The Best in Town
            </div>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-black leading-[1] mb-8 tracking-tight">
              A culinary <br className="hidden md:block" /> <span className="italic text-[#C4A484] font-black">masterpiece</span> in every bite.
            </h2>
            <p className="text-lg leading-relaxed mb-8">
              Welcome to The Salt Restaurant. Located in the heart of Umerkote, Nabarangpur District, we bring together a curated blend of multicuisine perfection. 
            </p>
            <p className="leading-relaxed mb-10">
              Whether you are craving the fiery tandoor, the aromatic perfection of a freshly cooked biryani, or wok-tossed Pan-Asian delicacies, our kitchen uses the finest ingredients to create unforgettable dining moments. 
            </p>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 group text-sm tracking-widest uppercase"
            >
              Explore our Menu
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
          <motion.div 
            className="relative"
            {...fadeUpProps}
          >
            <div className="aspect-[4/5] overflow-hidden rounded-none relative z-10 w-4/5 ml-auto border border-white/10">
              <img
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGWuEHPSq5wvqMmz4XNtWbwxK7JZdDk1lqnlnbsUExW_o2YeT-ClpiX_EQeNuCJjgSz74QEIUbGcVL7vV6Q5ATEkXVFKOgGRkPxKY-Hdj5rfAORNCekOIj_Mvggl4yyx8GidytilnONirW9=w1000-h1000-k-no"
                alt="The Salt Restaurant Interior"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute bottom-12 -left-8 w-40 h-40 border border-[rgba(255,255,255,0.1)] rounded-full z-0 pointer-events-none" />
            <div className="absolute top-1/2 -left-12 -translate-y-1/2 text-5xl font-serif text-[rgba(255,255,255,0.03)] uppercase tracking-tighter whitespace-nowrap -rotate-90 pointer-events-none">
              Est. Signature
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Highlights Grid */}
      <section id="menu" className="py-24 bg-[#0D0D0D] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6" {...fadeUpProps}>
            <div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-[rgba(245,242,237,0.5)] mb-4">
                What we serve
              </div>
              <h2 className="font-serif text-5xl md:text-6xl font-black tracking-tight">
                Our <span className="italic text-[#C4A484] font-black">Signatures</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm">
              Discover a wide variety of delicious dishes, crafted with passion to elevate your palette.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {MENU_HIGHLIGHTS.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden aspect-[4/3] rounded-none border border-white/10 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="font-serif text-2xl md:text-3xl font-bold mb-2 flex items-center justify-between">
                    {item.name}
                    <ArrowRight size={20} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                  <p className="text-sm text-[rgba(245,242,237,0.6)]">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
             <a
              href="https://ezymeal.in"
              target="_blank"
              rel="noreferrer"
              className="inline-block px-8 py-4 border border-[rgba(255,255,255,0.3)] tracking-[0.15em] text-xs uppercase hover:bg-white hover:text-black transition-all duration-300"
            >
              View Full Menu & Order via Ezymeal
            </a>
          </div>
        </div>
      </section>

      {/* Reviews/Testimonials Multi-column */}
      <section id="reviews" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" {...fadeUpProps}>
             <div className="flex justify-center gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} className="text-[#C4A484] fill-[#C4A484]" />
                ))}
             </div>
             <h2 className="font-serif text-5xl md:text-6xl font-black mb-4 tracking-tight">
               Loved by <span className="italic text-[#C4A484] font-black">Many</span>
             </h2>
             <div className="text-[11px] tracking-[0.2em] uppercase text-[rgba(245,242,237,0.5)]">
                4.2 • 173 Reviews
             </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.slice(0, 4).map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-[#0D0D0D] p-8 border border-white/10 flex flex-col justify-between"
              >
                <p className="font-serif text-xl leading-relaxed mb-8 italic font-bold">"{review.text}"</p>
                <div>
                  <div className="text-sm font-bold tracking-widest uppercase">{review.author}</div>
                  <div className="text-xs text-[rgba(245,242,237,0.5)] mt-1">{review.timing}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button 
              onClick={() => setIsReviewModalOpen(true)}
              className="px-8 py-3 bg-white text-black text-[12px] font-bold uppercase tracking-widest hover:bg-[#C4A484] transition-colors"
            >
              Write a Review
            </button>
          </div>
        </div>
      </section>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-[#0D0D0D] border border-white/10 p-8 w-full max-w-lg relative"
            >
              <button 
                onClick={() => setIsReviewModalOpen(false)}
                className="absolute top-6 right-6 text-white/50 hover:text-white"
              >
                <X size={24} />
              </button>
              <h3 className="font-serif text-3xl mb-6">Write a <span className="italic text-[#C4A484]">Review</span></h3>
              <form onSubmit={handleReviewSubmit} className="flex flex-col gap-6 text-sm">
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-white/50 mb-2 block">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="focus:outline-none"
                      >
                        <Star 
                          size={24} 
                          className={`${star <= newReview.rating ? "text-[#C4A484] fill-[#C4A484]" : "text-white/20"} transition-colors`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-white/50 mb-2 block">Name</label>
                  <input 
                    required
                    type="text" 
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-[#C4A484] transition-colors"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                   <label className="text-[10px] tracking-[0.2em] uppercase text-white/50 mb-2 block">Review</label>
                   <textarea 
                     required
                     rows={4}
                     value={newReview.text}
                     onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                     className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-[#C4A484] transition-colors resize-none"
                     placeholder="Share your dining experience..."
                   />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmittingReview}
                  className="w-full py-4 mt-2 bg-white text-black text-[12px] font-bold uppercase tracking-widest hover:bg-[#C4A484] hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {isSubmittingReview ? "Submitting..." : <><Send size={16} /> Submit Review</>}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info & Location Strip */}
      <section id="visit" className="py-24 bg-[#0D0D0D] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-16">
          <motion.div {...fadeUpProps} transition={{ delay: 0 }}>
             <Clock className="mb-6 opacity-60" size={28} />
             <h3 className="font-[Oswald] text-3xl font-bold tracking-widest uppercase mb-4">Opening Hours</h3>
             <div className="space-y-2 text-sm text-[rgba(245,242,237,0.7)]">
               <div className="flex justify-between border-b border-[rgba(255,255,255,0.1)] pb-2">
                 <span>Monday - Sunday</span>
                 <span>11:30 AM – 11:00 PM</span>
               </div>
               <div className="pt-2 text-xs opacity-70">
                 Dine-in · Drive-through · Delivery
               </div>
             </div>
          </motion.div>
          
          <motion.div {...fadeUpProps} transition={{ delay: 0.1 }}>
             <MapPin className="mb-6 opacity-60" size={28} />
             <h3 className="font-[Oswald] text-3xl font-bold tracking-widest uppercase mb-4">Location</h3>
             <p className="text-sm text-[rgba(245,242,237,0.7)] leading-relaxed">
               BUILDING, INFRONTOF, TRENDS, HERO SHOWROOM, DNK MAIN ROAD<br />
               Umerkote, Odisha 764073
             </p>
             <a
               href="https://www.google.com/maps/place/?q=place_id:ChIJLZCHx99ZJToRMJPsyp1IAFE"
               target="_blank"
               rel="noreferrer"
               className="inline-block mt-4 text-[11px] tracking-widest uppercase border-b border-[rgba(255,255,255,0.3)] pb-1 hover:border-white transition-colors"
             >
               Get Directions
             </a>
          </motion.div>

          <motion.div {...fadeUpProps} transition={{ delay: 0.2 }}>
             <Phone className="mb-6 opacity-60" size={28} />
             <h3 className="font-[Oswald] text-3xl font-bold tracking-widest uppercase mb-4">Contact</h3>
             <p className="text-sm text-[rgba(245,242,237,0.7)] leading-relaxed mb-4">
               For reservations or catering inquiries, feel free to reach out to us.
             </p>
             <button className="w-full py-4 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-[#C4A484] transition-colors">
               Call Now
             </button>
          </motion.div>
        </div>

        {/* Google Maps Integration */}
        <motion.div 
          className="mt-16 max-w-7xl mx-auto px-6 md:px-12"
          {...fadeUpProps} 
          transition={{ delay: 0.3 }}
        >
          <div className="w-full h-[400px] border border-white/10 relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            <iframe
              src="https://maps.google.com/maps?q=THE+SALT+RESTAURANT+UMERKOTE,Odisha&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Salt Restaurant Location on Google Maps"
              className="absolute inset-0"
            />
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[rgba(255,255,255,0.1)] text-center text-sm md:text-xs tracking-widest uppercase text-[rgba(245,242,237,0.5)]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>&copy; {new Date().getFullYear()} The Salt Restaurant.</div>
          <div className="flex gap-6">
             <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
             <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
          </div>
          <div>Odisha, India</div>
        </div>
      </footer>
    </div>
  );
}
