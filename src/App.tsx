import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Instagram, ChevronRight, Star, Heart, 
  ArrowRight, Phone, Mail, MapPin, Facebook, Linkedin, Youtube
} from 'lucide-react';

// Reusable Animation Wrapper
const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ["Home", "About", "Services", "Portfolio", "Process", "Journal"];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-white/40 backdrop-blur-lg shadow-sm py-4 border-white/50' : 'bg-white/10 backdrop-blur-sm py-6 border-brand-blush/30'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex-1 hidden md:block">
          <ul className={`flex gap-8 text-[11px] tracking-widest font-medium uppercase transition-colors duration-300 text-brand-charcoal`}>
            {navLinks.slice(0, 3).map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="hover:text-brand-blush transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>
        
        <div className={`text-center flex-1 transition-colors duration-300 font-serif font-light text-2xl md:text-3xl tracking-[0.2em] text-brand-charcoal`}>
          <img src="https://twcwed.com/wp-content/uploads/2022/09/TWC-logo-open-version-18-1-1024x761.png" alt="TWC Logo" className="h-12 md:h-16 object-contain mx-auto" />
        </div>

        <div className="flex-1 hidden md:flex justify-end items-center gap-8">
          <ul className={`flex gap-8 text-[11px] tracking-widest font-medium uppercase transition-colors duration-300 text-brand-charcoal`}>
            {navLinks.slice(3).map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="hover:text-brand-blush transition-colors">{link}</a>
              </li>
            ))}
          </ul>
          <a href="#inquire" className="hidden lg:block border border-brand-gold px-6 py-2 rounded-full text-[11px] uppercase tracking-widest text-brand-charcoal hover:bg-brand-gold hover:text-white transition-all bg-white/20 backdrop-blur-sm">
            Consultation
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex justify-end flex-1">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`transition-colors text-brand-charcoal`}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-brand-ivory h-screen flex flex-col items-center pt-20 gap-8 border-t border-white/50"
          >
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-serif text-brand-charcoal hover:text-brand-gold transition-colors">
                {link}
              </a>
            ))}
            <a href="#inquire" className="mt-8 text-sm uppercase tracking-widest bg-brand-gold text-white px-8 py-4 rounded-full hover:bg-brand-gold-light transition-colors shadow-md">
              Book Consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-24 min-h-screen w-full flex items-center justify-center overflow-hidden">
      
      {/* Decorative Floral SVGs matching Frosted Glass theme */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none">
        <svg viewBox="0 0 200 200" fill="#e8bfd4"><path d="M100 0C100 0 90 40 50 40C10 40 0 0 0 0C0 0 40 10 40 50C40 90 0 100 0 100C0 100 40 90 40 50C40 10 80 0 100 0Z"/></svg>
      </div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-10 pointer-events-none rotate-180">
        <svg viewBox="0 0 200 200" fill="#e8bfd4"><path d="M100 0C100 0 90 40 50 40C10 40 0 0 0 0C0 0 40 10 40 50C40 90 0 100 0 100C0 100 40 90 40 50C40 10 80 0 100 0Z"/></svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-8 items-center">
        
        {/* Left Content */}
        <div className="md:col-span-7 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-8 md:pr-8">
          <FadeIn className="flex flex-col items-center md:items-start">
            <span className="text-brand-gold font-serif italic text-xl md:text-2xl mb-4 block">Bespoke Wedding Curation</span>
            <h1 className="text-5xl md:text-6xl lg:text-[70px] font-serif text-brand-charcoal leading-[1.1] mb-6">
              Where <span className="italic">Elegant</span> Celebrations <br/> Become Lasting Memories
            </h1>
            <p className="text-lg text-brand-charcoal-light font-light leading-relaxed max-w-lg mb-8">
              Tailoring the world's most intimate celebrations with grace, precision, and an editorial eye for detail.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2} className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 w-full">
            <a href="#portfolio" className="w-full sm:w-auto bg-brand-blush text-white px-8 py-4 rounded-full text-sm tracking-wider uppercase font-medium shadow-sm hover:shadow-md hover:bg-[#dcaed0] transition-shadow text-center border border-white/20">
              Explore Our Weddings
            </a>
            <a href="#about" className="w-full sm:w-auto bg-white/60 backdrop-blur-md border border-white/40 text-brand-charcoal px-8 py-4 rounded-full text-sm tracking-wider uppercase font-medium hover:bg-white/80 transition-all text-center">
              Book Consultation
            </a>
          </FadeIn>
        </div>

        {/* Right Content - Hero Image as Glass Card */}
        <div className="hidden md:block md:col-span-5 relative mt-12 md:mt-0">
          <FadeIn delay={0.4} className="relative group rounded-[2rem] overflow-hidden shadow-2xl border border-white/40 aspect-[4/5] bg-white/20">
            <div className="absolute inset-0 bg-brand-blush/10 z-10 pointer-events-none"></div>
            <img 
              src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Elegant wedding dress and veil"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  return (
    <section className="bg-white/20 backdrop-blur-md py-16 px-6 border-y border-white/30 hidden md:block">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 opacity-80">
        <FadeIn delay={0.1} className="text-center">
          <p className="font-serif text-4xl mb-2 text-brand-charcoal">50+</p>
          <p className="text-xs uppercase tracking-widest text-brand-charcoal-light">Curated Weddings</p>
        </FadeIn>
        <div className="hidden md:block w-px h-16 bg-brand-gold/30"></div>
        <FadeIn delay={0.2} className="text-center">
          <p className="font-serif text-4xl mb-2 text-brand-charcoal">15+</p>
          <p className="text-xs uppercase tracking-widest text-brand-charcoal-light">Years of Excellence</p>
        </FadeIn>
        <div className="hidden md:block w-px h-16 bg-brand-gold/30"></div>
        <FadeIn delay={0.3} className="text-center">
          <p className="font-serif text-4xl mb-2 text-brand-charcoal">100%</p>
          <p className="text-xs uppercase tracking-widest text-brand-charcoal-light">Stress-Free Couples</p>
        </FadeIn>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 md:py-36 px-6 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Side: Image with floating card */}
        <div className="flex-1 w-full relative">
          <FadeIn>
            <div className="aspect-[4/5] relative z-0 md:mr-8 md:mb-8">
               <div className="w-full h-full overflow-hidden rounded-[2rem] border border-white/50 shadow-xl bg-white/30 backdrop-blur-sm p-2">
                <img 
                  src="https://images.unsplash.com/photo-1581382575275-97901c2635b7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Portrait of the founder adjusting florals"
                  className="w-full h-full object-cover rounded-[1.5rem] hover:scale-105 transition-transform duration-1000"
                />
               </div>
            </div>
            
            {/* Overlapping Quote Card */}
            <div className="hidden md:block lg:absolute -bottom-6 -right-2 md:-right-6 w-full lg:w-80 bg-white/60 text-brand-charcoal p-8 rounded-[2rem] shadow-xl z-10 border border-white/50 backdrop-blur-xl mt-6 lg:mt-0">
              <p className="font-serif italic text-lg mb-4 leading-snug">
                "We don't just plan events; we weave stories of love."
              </p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">
                — THE TWC TEAM
              </p>
            </div>
          </FadeIn>
        </div>
        
        {/* Right Side: Text & Stats */}
        <div className="flex-1 lg:pl-8">
          <FadeIn className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-charcoal leading-tight mb-2">
              Our Legacy of <br/>
              <span className="italic text-brand-gold block mt-2">Excellence</span>
            </h2>
            
            <div className="w-16 h-[3px] bg-brand-gold mt-6 mb-8 rounded-full"></div>

            <div className="space-y-6 text-brand-charcoal-light font-light leading-relaxed mb-10 text-sm md:text-base">
              <p>
                At The Wedding Curator, we don’t just plan weddings - we design experiences that feel like poetry in motion.
              </p>
              <p>
                Rooted in an appreciation for timeless aesthetics and built on a passion for curating beautiful moments, TWC was born to serve couples who seek more than just a celebration. We believe a wedding should feel like you - refined, emotional, memorable, and effortlessly joyful.
              </p>
              <p>
                Whether it’s a regal estate wedding, an intimate lakeside affair, or a vibrant destination celebration, our team tailors every event to match your unique love story. From concept to execution, we bring creativity, precision, and warmth into every detail.
              </p>
            </div>
            
            {/* Stats section */}
            <div className="border-t border-brand-blush/40 pt-8 pb-8">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-3xl md:text-4xl font-serif text-brand-gold mb-2">50+</p>
                  <p className="text-[10px] uppercase tracking-widest text-brand-charcoal/60 font-bold">Weddings Planned</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-serif text-brand-gold mb-2">20+</p>
                  <p className="text-[10px] uppercase tracking-widest text-brand-charcoal/60 font-bold">Destinations Covered</p>
                </div>
              </div>
            </div>
            
            <div className="border-t border-brand-blush/40 pt-8">
              <a href="#portfolio" className="inline-flex items-center gap-3 text-brand-charcoal/80 uppercase text-xs tracking-widest hover:text-brand-gold transition-colors font-bold">
                Discover Our Story <ChevronRight size={14} className="text-brand-gold" />
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Full Wedding Planning",
      desc: "Comprehensive guidance from conceptualization to execution, ensuring every detail is perfectly orchestrated.",
      img: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
    },
    {
      title: "Destination Weddings",
      desc: "Exclusive access to breathtaking venues worldwide, managed with precise coordination regardless of borders.",
      img: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      title: "Styling & Design",
      desc: "Curating a complete aesthetic narrative from floral installations to custom tablescapes and fine stationery.",
      img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80"
    }
  ];

  return (
    <section id="services" className="py-24 md:py-36 px-6 bg-white/10 backdrop-blur-sm border-y border-brand-blush/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-charcoal mb-6">
              Curated <span className="italic text-brand-gold">Experiences</span>
            </h2>
            <span className="text-brand-charcoal/60 text-[10px] tracking-[0.2em] font-bold uppercase block mb-6">
              Our Signature Services
            </span>
            <p className="max-w-2xl mx-auto text-brand-charcoal-light font-light text-balance">
              We approach every celebration as a unique work of art, offering bespoke services tailored to your specific vision and needs.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 0.2}>
              <div className="group cursor-pointer bg-white/40 backdrop-blur-lg rounded-[2rem] border border-white/50 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden h-full">
                <div className="overflow-hidden aspect-[4/3] w-full">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col items-center md:items-start text-center md:text-left bg-white/20">
                  <h3 className="text-2xl font-serif text-brand-gold mb-4 group-hover:text-brand-charcoal transition-colors">{service.title}</h3>
                  <p className="text-brand-charcoal-light font-light text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 md:py-36 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row items-center md:items-end text-center md:text-left justify-between gap-8">
        <FadeIn className="flex flex-col items-center md:items-start">
          <span className="text-brand-gold text-sm tracking-[0.2em] uppercase mb-4 block">Our Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal">Real Love Stories</h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <a href="#gallery" className="inline-flex items-center gap-2 text-brand-charcoal uppercase text-xs tracking-widest hover:text-brand-gold transition-colors pb-1 border-b border-brand-charcoal hover:border-brand-gold">
            View All Weddings <ChevronRight size={14} />
          </a>
        </FadeIn>
      </div>

      <div className="flex flex-col md:flex-row gap-6 px-6 max-w-7xl mx-auto h-[800px] md:h-[600px]">
        <FadeIn className="flex-1 relative group rounded-[2rem] overflow-hidden shadow-xl border border-white/40 h-full" delay={0.1}>
          <img src="https://images.unsplash.com/photo-1586974726316-c6302de6a160?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Lake Como Wedding" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-brand-blush/20"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 pt-24 bg-gradient-to-t from-black/50 to-transparent text-white">
            <p className="text-white/80 text-xs uppercase tracking-widest mb-2 font-medium">Lake Como, Italy</p>
            <h3 className="text-white text-3xl font-serif">Sofia & Matteo</h3>
          </div>
        </FadeIn>

        <div className="flex-1 flex flex-col gap-6 h-full">
          <FadeIn className="flex-1 relative group rounded-[2rem] overflow-hidden shadow-xl border border-white/40" delay={0.2}>
            <img src="https://images.unsplash.com/photo-1670620800615-4225fe6ecb75?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="English Garden Wedding" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-brand-blush/20"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-black/50 to-transparent text-white">
              <p className="text-white/80 text-xs uppercase tracking-widest mb-2 font-medium">Cotswolds, UK</p>
              <h3 className="text-white text-2xl font-serif">Eleanor & James</h3>
            </div>
          </FadeIn>
          
          <FadeIn className="flex-1 relative group rounded-[2rem] overflow-hidden shadow-xl border border-white/40" delay={0.3}>
            <img src="https://images.unsplash.com/photo-1592651563903-4b13924f3c06?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UHJvdmVuY2UlMjBmcmFuY2V8ZW58MHx8MHx8fDA%3D" alt="Chateau Wedding" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-brand-blush/20"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-black/50 to-transparent text-white">
              <p className="text-white/80 text-xs uppercase tracking-widest mb-2 font-medium">Provence, France</p>
              <h3 className="text-white text-2xl font-serif">Chloe & Antoine</h3>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};


const Testimonials = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      // Check if it's currently scrollable (i.e. mobile view)
      if (container.scrollWidth <= container.clientWidth) return;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      
      // If we are at or very near the end, scroll back to 0
      if (container.scrollLeft >= maxScrollLeft - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const scrollAmount = container.children[0]?.clientWidth || 300;
        // Adding gap roughly or simply relying on snap point
        container.scrollBy({ left: scrollAmount + 24, behavior: 'smooth' }); // 24px is gap-6
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      quote: "Hiring The Wedding Curator was the single best decision we made. Their attention to detail and understanding of our vision was unmatched. We couldn't have asked for a better team.",
      name: "Amelia & Thomas",
      role: "Happy Couple"
    },
    {
      quote: "As a parent, I was stressed about the logistics, but TWC handled everything with such grace. The decor was breathtaking and every guest was incredibly impressed.",
      name: "Mrs. Kensington",
      role: "Mother of the Bride"
    },
    {
      quote: "The weekend was the highlight of our lives! The energy, the lighting, and the flow of events were perfect. Thank you for making our celebration truly special.",
      name: "Eleanor & James",
      role: "Happy Couple"
    },
    {
      quote: "The most seamless destination wedding experience! From coordinating 300 guests in Provence to the stunning floral design, The Wedding Curator exceeded every expectation.",
      name: "Chloe & Antoine",
      role: "Happy Couple"
    }
  ];

  return (
    <section className="py-24 md:py-36 px-6 bg-brand-blush/10 backdrop-blur-sm relative overflow-hidden mx-6 md:mx-12 rounded-[3rem] border border-white/50 shadow-sm my-24">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #2D2B2A 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        
        {/* Left Column */}
        <div className="lg:col-span-1 flex flex-col justify-start">
          <FadeIn className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal leading-tight mb-2">
              Whispers of <br/>
              <span className="italic text-brand-gold">Love</span>
            </h2>
            <div className="w-16 h-[2px] bg-brand-gold mt-6 mb-8"></div>
            <p className="text-brand-charcoal-light font-light text-sm md:text-base leading-relaxed mb-8 italic">
              What our clients say about their experience with The Wedding Curator.
            </p>
            <div className="flex gap-2 text-brand-gold">
              {[1, 2, 3, 4, 5].map(star => (
                <Star key={star} size={20} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Right Column Grid */}
        <div ref={scrollContainerRef} className="lg:col-span-2 flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 gap-6 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 md:mx-0 md:px-0">
          {testimonials.map((test, idx) => (
            <FadeIn key={idx} delay={idx * 0.15} className="w-[80vw] sm:w-[350px] md:w-auto shrink-0 snap-center bg-white/40 backdrop-blur-lg rounded-[2rem] border border-white/50 p-8 shadow-sm relative flex flex-col justify-between h-full">
              {/* Faint Heart Icon in Background */}
              <Heart className="absolute top-8 right-8 w-16 h-16 text-brand-blush opacity-20" fill="currentColor" strokeWidth={0} />
              
              <p className="text-sm font-light leading-relaxed italic text-brand-charcoal/80 mb-8 relative z-10">
                "{test.quote}"
              </p>
              
              <div className="relative z-10">
                <h4 className="font-serif text-brand-gold text-lg">{test.name}</h4>
                <p className="text-[10px] uppercase tracking-widest text-brand-charcoal/50 font-bold mt-1">{test.role}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { num: "01", title: "Discovery & Connection", desc: "We begin with an intimate conversation to hear your story, understand your vision, and ensure we are the perfect fit." },
    { num: "02", title: "Vision & Moodboarding", desc: "Translating your personality into a cohesive design narrative, selecting colors, textures, and atmospheres." },
    { num: "03", title: "Planning & Curation", desc: "Meticulous logistical planning, securing the perfect vendors, and mapping out the seamless flow of events." },
    { num: "04", title: "Wedding Day Execution", desc: "We orchestrate the entire weekend, allowing you to immerse yourselves entirely in the magic of the moment." }
  ];

  return (
    <section id="process" className="py-24 md:py-36 px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-20">
          <span className="text-brand-gold text-sm tracking-[0.2em] uppercase mb-4 block">Our Approach</span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal">A Seamless Journey</h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          {steps.map((step, idx) => (
            <FadeIn key={idx} delay={idx * 0.15} className="relative bg-white/40 backdrop-blur-md rounded-[2rem] p-8 border border-white/40 shadow-sm hover:shadow-md transition-shadow cursor-default">
              <span className="text-5xl md:text-6xl font-serif text-brand-gold block mb-6 opacity-30">{step.num}</span>
              <h4 className="text-xl font-serif text-brand-charcoal mb-4 relative z-10">{step.title}</h4>
              <p className="text-brand-charcoal-light font-light text-sm leading-relaxed">{step.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  return (
    <section id="inquire" className="py-24 md:py-36 px-6 bg-transparent">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row bg-white/40 backdrop-blur-lg shadow-xl border border-white/50 overflow-hidden rounded-[3rem]">
            <div className="lg:w-5/12 bg-white/30 p-12 lg:p-16 flex flex-col justify-between border-r border-white/20 text-center lg:text-left">
                <FadeIn className="flex flex-col items-center lg:items-start">
                    <span className="text-brand-gold text-xs tracking-[0.2em] uppercase mb-4 block">Let's Connect</span>
                    <h2 className="text-3xl lg:text-4xl font-serif mb-6 leading-tight text-brand-charcoal">Your beautiful beginning starts here.</h2>
                    <p className="text-brand-charcoal-light font-light text-sm leading-relaxed mb-12">
                        We accept a limited number of commissions each year to ensure our couples receive the highest level of dedication. Please provide as much detail as possible.
                    </p>
                </FadeIn>

                <FadeIn delay={0.2} className="space-y-6 text-sm text-brand-charcoal/80 flex flex-col items-center lg:items-start mt-8 lg:mt-0">
                    <div className="flex items-center gap-4 border border-white/40 bg-white/40 rounded-full py-3 px-6 shadow-sm w-fit backdrop-blur-sm">
                        <Mail className="w-4 h-4 text-brand-gold" />
                        <span>hello@theweddingcurator.com</span>
                    </div>
                    <div className="hidden md:flex items-center gap-4 border border-white/40 bg-white/40 rounded-full py-3 px-6 shadow-sm w-fit backdrop-blur-sm">
                        <MapPin className="w-4 h-4 text-brand-gold" />
                        <span>Available Worldwide, Based in Paris</span>
                    </div>
                </FadeIn>
            </div>
            
            <div className="lg:w-7/12 p-12 lg:p-16 bg-white/10">
                <form className="space-y-8 text-center md:text-left" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-brand-charcoal-light mb-2">First Name</label>
                            <input type="text" className="w-full bg-white/50 backdrop-blur-sm border border-brand-blush/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors shadow-sm" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-brand-charcoal-light mb-2">Last Name</label>
                            <input type="text" className="w-full bg-white/50 backdrop-blur-sm border border-brand-blush/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors shadow-sm" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-brand-charcoal-light mb-2">Email Address</label>
                            <input type="email" className="w-full bg-white/50 backdrop-blur-sm border border-brand-blush/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors shadow-sm" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-brand-charcoal-light mb-2">Wedding Date / Season</label>
                            <input type="text" className="w-full bg-white/50 backdrop-blur-sm border border-brand-blush/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors shadow-sm" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-brand-charcoal-light mb-2">Event Location (Venue or City)</label>
                        <input type="text" className="w-full bg-white/50 backdrop-blur-sm border border-brand-blush/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors shadow-sm" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-brand-charcoal-light mb-2">Tell us about your vision</label>
                        <textarea rows={4} className="w-full bg-white/50 backdrop-blur-sm border border-brand-blush/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors shadow-sm resize-none"></textarea>
                    </div>
                    <button className="w-full bg-brand-gold text-white px-8 py-4 uppercase tracking-widest text-xs rounded-full shadow-sm hover:shadow-md hover:bg-[#eadd96] hover:text-brand-charcoal transition-all duration-300 font-medium">
                        Request Consultation
                    </button>
                </form>
            </div>
        </div>
    </section>
  )
}

const Footer = () => {
  return (
    <footer className="bg-white/20 backdrop-blur-md border-t border-brand-blush/30 text-brand-charcoal pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 border-b border-brand-charcoal/10 pb-16">
        
        {/* Left Column */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
          <div className="flex justify-center md:justify-start w-full">
            {/* TWC Logo Representation */}
            <img src="https://twcwed.com/wp-content/uploads/2022/09/TWC-logo-open-version-18-1-1024x761.png" alt="TWC Logo" className="w-32 h-auto object-contain mb-4" />
          </div>
          
          <p className="text-brand-charcoal/90 text-sm font-medium leading-relaxed">
            The Wedding Curator is a luxury destination wedding planning and designing company which is known for creating experiences using creativity. Since 2014, serving wedding industry with innovative, creative, professional and energetic team.
          </p>
          
          <div className="flex justify-center md:justify-start gap-4 mt-2 w-full">
            <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors">
              <Facebook size={18} fill="currentColor" strokeWidth={0} />
            </a>
            <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.592 0 12.017 0z"/>
              </svg>
            </a>
            <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors">
              <Linkedin size={18} fill="currentColor" strokeWidth={0} />
            </a>
            <a href="#" className="text-brand-charcoal hover:text-brand-gold transition-colors">
              <Youtube size={20} />
            </a>
          </div>
        </div>
        
        {/* Middle Column */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 lg:ml-8">
          <h3 className="text-lg font-medium tracking-wide text-brand-charcoal">Important Links</h3>
          <ul className="flex flex-col items-center md:items-start gap-5">
            <li><a href="#" className="text-brand-charcoal uppercase text-sm tracking-widest font-medium hover:text-brand-gold transition-colors">HOME</a></li>
            <li><a href="#" className="text-brand-charcoal uppercase text-sm tracking-widest font-medium hover:text-brand-gold transition-colors">ABOUT US</a></li>
            <li><a href="#" className="text-brand-charcoal uppercase text-sm tracking-widest font-medium hover:text-brand-gold transition-colors">SERVICES</a></li>
            <li><a href="#" className="text-brand-charcoal uppercase text-sm tracking-widest font-medium hover:text-brand-gold transition-colors">OUR WORK</a></li>
            <li><a href="#" className="text-brand-charcoal uppercase text-sm tracking-widest font-medium hover:text-brand-gold transition-colors">BLOG</a></li>
            <li><a href="#" className="text-brand-charcoal uppercase text-sm tracking-widest font-medium hover:text-brand-gold transition-colors">CONTACT US</a></li>
          </ul>
        </div>

        {/* Right Column */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
          <h3 className="text-lg font-medium tracking-wide text-brand-charcoal uppercase">CONTACT INFO</h3>
          <ul className="flex flex-col items-center md:items-start gap-5 text-brand-charcoal font-medium text-sm leading-relaxed">
            <li>H-2/1, first floor, Vikaspuri, New Delhi,110018</li>
            <li>+91 98714 77022</li>
            <li>twcwed@gmail.com</li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 text-[10px] uppercase font-medium tracking-widest text-brand-charcoal/40">
        <p>&copy; {new Date().getFullYear()} The Wedding Curator. All Rights Reserved.</p>
        <div className="flex justify-center md:justify-start gap-6 w-full md:w-auto">
          <a href="#" className="hover:text-brand-charcoal transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-charcoal transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen text-brand-charcoal font-sans selection:bg-brand-blush/40 selection:text-white rounded-[1rem] overflow-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}
