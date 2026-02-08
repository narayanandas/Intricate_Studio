
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  LayoutGrid,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { NAV_LINKS, CATEGORIES, SERVICES, PORTFOLIO, FAQS } from './constants.tsx';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = window.innerWidth >= 1024 ? 80 : 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-md py-2 shadow-lg' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-yellow-400 flex items-center justify-center font-bold text-black text-xl transition-transform group-hover:scale-110">I</div>
          <div>
            <span className="text-white font-bold text-lg block leading-none">INTRICATE</span>
            <span className="text-gray-400 text-[10px] tracking-[0.2em] block uppercase">Design Studio</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center space-x-6">
          {NAV_LINKS.map(link => (
            <a 
              key={link.label} 
              href={link.href} 
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-white text-sm font-medium hover:text-yellow-400 transition-colors uppercase tracking-wider"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center space-x-4">
          <a href="#appointment" onClick={(e) => handleLinkClick(e, '#appointment')} className="bg-yellow-400 text-black px-6 py-2.5 rounded-sm font-bold text-sm hover:bg-white transition-all uppercase">
            Book Appointment
          </a>
          <a href="tel:+918861019817" className="flex items-center gap-2 text-white font-bold bg-white/10 px-4 py-2 rounded-sm hover:bg-white/20 transition-colors">
            <Phone size={16} className="text-yellow-400" />
            <span>+91 88610 19817</span>
          </a>
        </div>

        <button className="lg:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle Menu">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-x-0 top-[60px] bg-black/95 backdrop-blur-xl transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-8 flex flex-col space-y-6">
          {NAV_LINKS.map(link => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-white text-xl font-bold uppercase tracking-widest border-b border-white/10 pb-2" 
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#appointment" 
            onClick={(e) => handleLinkClick(e, '#appointment')}
            className="bg-yellow-400 text-black w-full py-4 rounded-sm font-black text-center uppercase tracking-widest shadow-xl"
          >
            Book Appointment
          </a>
          <div className="flex justify-center gap-6 pt-4">
            <Instagram size={24} className="text-yellow-400" />
            <Youtube size={24} className="text-yellow-400" />
            <Facebook size={24} className="text-yellow-400" />
          </div>
        </div>
      </div>
    </header>
  );
};

const Hero = () => (
  <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img 
        src="https://images.unsplash.com/photo-1600607687940-472f6b69575a?auto=format&fit=crop&q=80&w=1920" 
        className="w-full h-full object-cover brightness-50"
        alt="Hero Architecture"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
    </div>
    
    <div className="relative container mx-auto px-4 text-center">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 uppercase tracking-tighter leading-[0.9]">
        Intricate <span className="text-yellow-400">Design</span> Studio
      </h1>
      <p className="text-white text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto italic">
        Building Homes For Generations
      </p>
      <div className="h-[2px] w-24 bg-yellow-400 mx-auto mb-8" />
      <p className="text-white text-lg md:text-xl font-medium mb-12 uppercase tracking-[0.2em] opacity-90 max-w-3xl mx-auto leading-snug">
        End-to-End Architectural Excellence: From Vision to Reality.
      </p>
      
      <div className="mt-12 flex flex-col md:flex-row gap-4 justify-center">
        <a href="#appointment" className="bg-yellow-400 text-black px-10 py-4 rounded-sm font-black uppercase tracking-wider hover:bg-white hover:scale-105 transition-all shadow-2xl text-center">
          Get Started
        </a>
        <a href="#portfolio" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-sm font-black uppercase tracking-wider hover:bg-white/20 transition-all text-center">
          Our Works
        </a>
      </div>
    </div>
  </section>
);

const CategoryStrip = () => (
  <section className="bg-black py-0">
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
      {CATEGORIES.map((cat, i) => (
        <div key={i} className="group relative h-40 md:h-48 overflow-hidden cursor-pointer border-[0.1px] border-white/5">
          <img 
            src={cat.image} 
            alt={cat.label} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-50 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-all" />
          <div className="absolute bottom-4 left-0 w-full text-center p-2">
            <span className="text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] block translate-y-2 group-hover:translate-y-0 transition-transform duration-300">{cat.label}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-20 lg:py-32 bg-white relative overflow-hidden scroll-mt-20">
    <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
      <div className="lg:w-1/2 relative">
        <div className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 w-full h-full border-4 border-yellow-400 z-0" />
        <img 
          src="https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=800" 
          alt="Architectural Sketch"
          className="relative z-10 w-full rounded-sm shadow-2xl"
        />
        <div className="absolute -bottom-8 -left-8 text-7xl md:text-9xl lg:text-[140px] font-black text-gray-100 -z-10 pointer-events-none select-none opacity-40 lg:opacity-100">
          ABOUT
        </div>
      </div>
      <div className="lg:w-1/2">
        <h2 className="text-4xl md:text-6xl font-black text-black mb-6 lg:mb-10 leading-none uppercase">Who are we?</h2>
        <div className="w-24 h-2 bg-yellow-400 mb-8 lg:mb-10" />
        <div className="space-y-6 text-gray-600 text-base md:text-lg leading-relaxed">
          <p className="font-medium text-black">
            Intricate Design Studio is a premium architectural firm committed to delivering high-quality personalized solutions.
          </p>
          <p>
            We actively understand each client's unique expectations, refining them into architectural brilliance. From pre-construction consultation to final implementation, we provide end-to-end assistance.
          </p>
          <p>
            Our firm has evolved into a thriving organization recognized for excellence, functionality, and a seamless blend of traditional and contemporary styles.
          </p>
        </div>
        <button className="mt-10 bg-yellow-400 text-black px-10 py-4 rounded-sm font-bold uppercase hover:bg-black hover:text-white transition-all shadow-xl flex items-center gap-3 w-full sm:w-fit justify-center">
          Our Story <ArrowRight size={20} />
        </button>
      </div>
    </div>
  </section>
);

const Portfolio = () => (
  <section id="portfolio" className="py-20 lg:py-32 bg-gray-50 scroll-mt-20">
    <div className="container mx-auto px-4 text-center mb-16">
      <h2 className="text-4xl md:text-6xl font-black text-black mb-4 uppercase tracking-tighter">Portfolio</h2>
      <div className="w-24 h-2 bg-yellow-400 mx-auto" />
    </div>

    <div className="container mx-auto px-4">
      {/* Featured Project */}
      <div className="relative group mb-12 overflow-hidden rounded-sm shadow-2xl aspect-[16/9] lg:aspect-[21/9]">
        <img 
          src={PORTFOLIO[0].image} 
          alt={PORTFOLIO[0].title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 lg:p-16">
          <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <p className="text-yellow-400 font-bold mb-2 uppercase tracking-widest text-sm md:text-base">Client: {PORTFOLIO[0].client}</p>
            <h3 className="text-white text-3xl md:text-5xl font-black uppercase mb-6">{PORTFOLIO[0].title}</h3>
            <button className="bg-yellow-400 text-black px-8 py-3 font-bold uppercase text-xs tracking-widest hover:bg-white transition-colors">
              Case Study
            </button>
          </div>
        </div>
        <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 md:p-3 rounded-full text-white backdrop-blur-sm transition-all hidden md:block">
          <ChevronLeft size={32} />
        </button>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 md:p-3 rounded-full text-white backdrop-blur-sm transition-all hidden md:block">
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PORTFOLIO.slice(1).map((item, i) => (
          <div key={i} className="group relative overflow-hidden bg-black aspect-square rounded-sm">
            <img 
              src={item.image} 
              alt={item.title} 
              className="w-full h-full object-cover opacity-80 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100" 
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-white text-xl font-black uppercase mb-4">{item.title}</h3>
              <button className="text-yellow-400 font-bold uppercase text-xs tracking-widest flex items-center gap-2">
                Explore Project <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <button className="bg-black text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all shadow-2xl w-full sm:w-fit">
          View All Projects
        </button>
      </div>
    </div>
  </section>
);

const ToolkitForm = () => (
  <section id="appointment" className="py-20 bg-gray-100 scroll-mt-20">
    <div className="container mx-auto px-4 max-w-4xl bg-white p-8 md:p-16 shadow-2xl rounded-sm">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase leading-tight tracking-tight">
          Build Your Home <span className="text-yellow-500">Toolkit</span>
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto uppercase text-xs tracking-[0.2em]">Free Download & Consultation Booking</p>
      </div>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        <input type="text" placeholder="Full Name" className="w-full p-4 bg-gray-50 border border-transparent focus:border-yellow-400 focus:bg-white outline-none transition-all" />
        <input type="email" placeholder="Email ID*" className="w-full p-4 bg-gray-50 border border-transparent focus:border-yellow-400 focus:bg-white outline-none transition-all" />
        <input type="tel" placeholder="Phone Number" className="w-full p-4 bg-gray-50 border border-transparent focus:border-yellow-400 focus:bg-white outline-none transition-all" />
        <input type="text" placeholder="Site Location" className="w-full p-4 bg-gray-50 border border-transparent focus:border-yellow-400 focus:bg-white outline-none transition-all" />
        <input type="text" placeholder="Plot Area in sq. ft." className="w-full p-4 bg-gray-50 border border-transparent focus:border-yellow-400 focus:bg-white outline-none transition-all" />
        <select className="w-full p-4 bg-gray-50 border border-transparent focus:border-yellow-400 focus:bg-white outline-none transition-all cursor-pointer">
          <option>Preferred Timeline</option>
          <option>Immediate (0-3 Months)</option>
          <option>Planned (3-6 Months)</option>
          <option>Future (6+ Months)</option>
        </select>
        <div className="md:col-span-2 flex items-center gap-3 bg-gray-50 p-4 border border-gray-100 rounded-sm">
          <input type="checkbox" className="w-5 h-5 accent-yellow-400 flex-shrink-0" />
          <span className="text-sm text-gray-500">I agree to be contacted for architectural consultation.</span>
        </div>
        <div className="md:col-span-2 text-center pt-4">
          <button className="bg-yellow-400 text-black px-16 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-xl w-full md:w-fit">
            Get My Free Toolkit
          </button>
        </div>
      </form>
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="py-20 lg:py-32 bg-white scroll-mt-20">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16 lg:mb-24">
        <h2 className="text-4xl md:text-6xl font-black text-black mb-4 uppercase tracking-tighter">Our Services</h2>
        <div className="w-24 h-2 bg-yellow-400 mx-auto" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {SERVICES.map((service, i) => (
          <div key={i} className={`relative min-h-[400px] lg:h-[500px] group overflow-hidden rounded-sm shadow-xl ${i === 2 ? 'lg:col-span-1' : ''}`}>
            <img src={service.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-8 lg:p-12 flex flex-col justify-end">
              <h3 className="text-yellow-400 text-3xl md:text-4xl font-black mb-4 uppercase tracking-tight leading-none">{service.title}</h3>
              <p className="text-white/80 text-base md:text-lg mb-8 max-w-md">{service.description}</p>
              <button className="bg-yellow-400 text-black py-4 px-10 rounded-sm font-black w-fit uppercase text-xs tracking-[0.2em] hover:bg-white transition-all">Explore</button>
            </div>
          </div>
        ))}
        
        <div className="bg-yellow-400 p-8 lg:p-12 flex flex-col justify-center rounded-sm">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-6 leading-[0.9] uppercase tracking-tighter">Leading <br/>Architecture <br/>Expertise</h2>
          <p className="text-black text-xl font-bold mb-8 italic opacity-80">Transforming Blank Spaces Into Elegant Structures That Inspire Living</p>
          <p className="text-black/70 text-base lg:text-lg mb-12">As an architectural firm, we believe in creating dream homes and high-end commercial buildings that inspire people.</p>
          <a href="#contact" className="text-black font-black flex items-center gap-4 group uppercase text-xs tracking-[0.3em] border-b-4 border-black pb-2 w-fit hover:gap-6 transition-all">
            Connect With Us <ArrowRight className="transition-transform" size={18} />
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Process = () => (
  <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-24">
        <div className="lg:w-1/3 flex flex-col gap-16 lg:gap-24 justify-center">
          <div className="relative">
            <div className="flex items-center gap-6 mb-4">
               <span className="text-7xl lg:text-8xl font-black text-gray-100 leading-none">01</span>
               <div className="w-16 h-16 bg-yellow-400 rounded-sm flex items-center justify-center shadow-lg -ml-12 lg:-ml-16">
                 <LayoutGrid className="text-black" size={32} />
               </div>
            </div>
            <h3 className="text-3xl font-black text-black mb-4 uppercase tracking-tight">Design Phase</h3>
            <p className="text-gray-500 leading-relaxed text-lg">We begin by comprehensively understanding your preferences, functional needs, and budgetary constraints.</p>
          </div>
          <div className="relative">
            <div className="flex items-center gap-6 mb-4">
               <span className="text-7xl lg:text-8xl font-black text-gray-100 leading-none">02</span>
               <div className="w-16 h-16 bg-black rounded-sm flex items-center justify-center shadow-lg -ml-12 lg:-ml-16">
                 <CheckCircle2 className="text-yellow-400" size={32} />
               </div>
            </div>
            <h3 className="text-3xl font-black text-black mb-4 uppercase tracking-tight">Planning</h3>
            <p className="text-gray-500 leading-relaxed text-lg">Finalizing design into comprehensive documents and securing necessary approvals for the project.</p>
          </div>
        </div>
        
        <div className="lg:w-2/3 relative flex items-center">
          <div className="w-full bg-gray-100 relative overflow-hidden rounded-sm min-h-[400px] lg:min-h-[600px] group shadow-2xl clip-path-polygon">
            <img 
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110" 
              alt="Execution"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center p-8 lg:p-16 bg-white/95 w-[90%] lg:w-2/3 shadow-2xl backdrop-blur-sm border-t-8 border-yellow-400">
              <span className="text-8xl lg:text-9xl font-black text-gray-100/50 absolute -top-10 left-0 w-full -z-10 select-none">03</span>
              <h3 className="text-3xl lg:text-5xl font-black text-black mb-4 lg:mb-6 uppercase tracking-tight">Execution</h3>
              <p className="text-gray-600 mb-8 lg:mb-10 text-base lg:text-lg font-medium">Our project managers oversee construction, ensuring timelines and quality standards are met within promised timeframes.</p>
              <a href="#appointment" className="inline-block bg-black text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all w-full md:w-fit text-center">
                Start Building
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-20 lg:py-32 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16 lg:mb-24">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black mb-4 uppercase tracking-tighter leading-none">What Our Clients Say</h2>
        <div className="w-24 h-2 bg-yellow-400 mx-auto" />
      </div>
      
      <div className="max-w-5xl mx-auto mb-16 relative">
        <div className="aspect-video relative rounded-sm overflow-hidden shadow-2xl bg-black">
          <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-70" alt="Video Placeholder" />
          <div className="absolute inset-0 flex items-center justify-center group cursor-pointer">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-red-600 rounded-full flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-red-700 transition-all shadow-2xl">
              <Play fill="currentColor" size={32} />
            </div>
          </div>
        </div>
        <div className="flex gap-2 md:gap-4 mt-6 md:mt-8">
           {[1,2,3,4].map(i => (
             <div key={i} className="flex-1 aspect-video bg-gray-300 rounded-sm cursor-pointer hover:opacity-80 transition-opacity overflow-hidden">
               <img src={`https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=300&sig=${i}`} className="w-full h-full object-cover" alt={`Thumb ${i}`} />
             </div>
           ))}
        </div>
      </div>

      <div className="text-center max-w-3xl mx-auto bg-white p-8 lg:p-16 shadow-xl rounded-sm border-b-8 border-yellow-400">
        <div className="flex justify-center mb-8">
          {[1,2,3,4,5].map(i => <span key={i} className="text-yellow-400 text-3xl">★</span>)}
        </div>
        <p className="text-gray-700 text-lg md:text-2xl italic mb-10 leading-relaxed font-light">
          "We chose Intricate Design Studio when we saw some of the best reviews. When we met Ar. Mahantesh, we were convinced by his construction knowledge and warm nature."
        </p>
        <h4 className="font-black text-xl uppercase tracking-widest text-black">Rekha R</h4>
        <p className="text-gray-400 text-sm uppercase mt-1">Bangalore, Karnataka</p>
      </div>
    </div>
  </section>
);

const Webinar = () => (
  <section className="py-24 md:py-32 relative overflow-hidden">
    <div className="absolute inset-0">
      <img src="https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover brightness-[0.15]" />
    </div>
    <div className="relative container mx-auto px-4 text-center">
       <span className="text-yellow-400 font-black text-xl md:text-2xl tracking-[0.4em] uppercase mb-6 block">Exclusive Webinar</span>
       <h2 className="text-3xl md:text-6xl lg:text-7xl font-black text-white mb-10 max-w-4xl mx-auto uppercase leading-tight tracking-tighter">Why You Should Hire an Architect for Your Dream Home</h2>
       <p className="text-white text-lg md:text-xl mb-12 opacity-80 font-medium italic">Hosted by: Ar. Mahantesh Yalameli — Principal Architect</p>
       <button className="bg-yellow-400 text-black px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-white hover:scale-105 transition-all shadow-2xl w-full sm:w-fit text-center">
         Enroll Now — Free Entry
       </button>
    </div>
  </section>
);

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 lg:py-32 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-black mb-4 uppercase tracking-tighter">FAQs</h2>
          <div className="w-24 h-2 bg-yellow-400 mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-6xl mx-auto">
          {FAQS.map((faq, i) => (
            <div key={i} className="border-b border-gray-100 py-6">
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between text-left group"
              >
                <span className="text-lg md:text-xl font-bold text-gray-800 group-hover:text-yellow-500 transition-colors uppercase tracking-tight pr-4">{faq.question}</span>
                <ChevronRight className={`transition-transform flex-shrink-0 text-yellow-500 ${open === i ? 'rotate-90' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-48 opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-500 leading-relaxed text-base md:text-lg border-l-4 border-yellow-400 pl-4 italic">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-20 lg:py-32 bg-black text-white scroll-mt-20">
    <div className="container mx-auto px-4 mb-20 text-center">
      <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">Stay Connected</h2>
      <div className="w-24 h-2 bg-yellow-400 mx-auto mb-8" />
      <p className="text-gray-400 mb-8 tracking-[0.3em] uppercase text-xs md:text-sm">Follow us on Instagram, YouTube, and Pinterest</p>
    </div>
    
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 bg-zinc-900 overflow-hidden rounded-sm shadow-2xl border border-white/5">
        <div className="lg:w-1/2 p-8 lg:p-20 bg-zinc-900">
          <h2 className="text-4xl lg:text-5xl font-black mb-16 uppercase tracking-tight">Contact Us</h2>
          <div className="space-y-12">
            <div className="flex gap-6 items-start group">
              <Phone className="text-yellow-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={32} />
              <div>
                <h4 className="font-black text-xl mb-2 uppercase tracking-wide">Client Enquiries</h4>
                <a href="tel:+918861019817" className="text-gray-400 hover:text-yellow-400 text-lg transition-colors font-medium">+91 88610 19817</a>
              </div>
            </div>
            <div className="flex gap-6 items-start group">
              <Phone className="text-yellow-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={32} />
              <div>
                <h4 className="font-black text-xl mb-2 uppercase tracking-wide">Careers & Vendors</h4>
                <p className="text-gray-400 text-lg font-medium">+91 73490 78882</p>
                <p className="text-gray-400 text-lg">info@intricatedesign.org</p>
              </div>
            </div>
            <div className="flex gap-6 items-start group">
              <MapPin className="text-yellow-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={32} />
              <div>
                <h4 className="font-black text-xl mb-2 uppercase tracking-wide">Address</h4>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Intricate Design Studio, SY no 259, 16th Cross, 5th Phase, JP Nagar,<br />
                  South Taluk, Bangalore, Karnataka 560078
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 p-8 lg:p-20 bg-zinc-800/50 border-l border-white/5">
          <form className="space-y-6">
            <input type="text" placeholder="Full Name" className="w-full bg-white/5 border-b border-white/20 p-4 focus:border-yellow-400 outline-none transition-all" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="tel" placeholder="Phone No." className="w-full bg-white/5 border-b border-white/20 p-4 focus:border-yellow-400 outline-none transition-all" />
              <input type="email" placeholder="Email ID" className="w-full bg-white/5 border-b border-white/20 p-4 focus:border-yellow-400 outline-none transition-all" />
            </div>
            <textarea placeholder="Tell us about your project" className="w-full bg-white/5 border-b border-white/20 p-4 focus:border-yellow-400 outline-none h-32 transition-all resize-none" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex items-center gap-3 text-sm font-medium cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 accent-yellow-400" /> 
                <span className="group-hover:text-yellow-400 transition-colors">Preliminary Design</span>
              </label>
              <label className="flex items-center gap-3 text-sm font-medium cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 accent-yellow-400" /> 
                <span className="group-hover:text-yellow-400 transition-colors">Construction Support</span>
              </label>
            </div>
            <button className="w-full bg-yellow-400 text-black py-5 font-black uppercase tracking-[0.2em] hover:bg-white hover:scale-[1.02] transition-all shadow-2xl">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black text-white pt-24 pb-12 border-t border-white/5">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-24">
        <div className="space-y-8">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-12 h-12 bg-yellow-400 flex items-center justify-center font-bold text-black text-2xl group-hover:rotate-12 transition-transform">I</div>
            <div>
              <span className="text-2xl font-black block leading-none">INTRICATE</span>
              <span className="text-gray-500 text-[10px] tracking-[0.3em] block uppercase">Design Studio</span>
            </div>
          </div>
          <p className="text-gray-400 font-medium italic">Think | Innovate | Design</p>
          <div className="flex gap-6">
            <Instagram className="text-yellow-400 hover:text-white transition-colors cursor-pointer" size={24} />
            <Facebook className="text-yellow-400 hover:text-white transition-colors cursor-pointer" size={24} />
            <Youtube className="text-yellow-400 hover:text-white transition-colors cursor-pointer" size={24} />
            <Linkedin className="text-yellow-400 hover:text-white transition-colors cursor-pointer" size={24} />
          </div>
        </div>
        
        <div>
          <h4 className="font-black text-lg mb-8 uppercase tracking-widest border-l-4 border-yellow-400 pl-4">Useful Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm font-medium uppercase tracking-widest">
            <li><a href="#about" className="hover:text-yellow-400 transition-colors">About Us</a></li>
            <li><a href="#portfolio" className="hover:text-yellow-400 transition-colors">Portfolio</a></li>
            <li><a href="#services" className="hover:text-yellow-400 transition-colors">Services</a></li>
            <li><a href="#faq" className="hover:text-yellow-400 transition-colors">FAQ</a></li>
            <li><a href="#contact" className="hover:text-yellow-400 transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-black text-lg mb-8 uppercase tracking-widest border-l-4 border-yellow-400 pl-4">Services</h4>
          <ul className="space-y-4 text-gray-400 text-sm font-medium uppercase tracking-widest">
            <li className="hover:text-white transition-colors cursor-default">Architecture</li>
            <li className="hover:text-white transition-colors cursor-default">Interior Design</li>
            <li className="hover:text-white transition-colors cursor-default">Construction</li>
            <li className="hover:text-white transition-colors cursor-default">Consultancy</li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="font-black text-lg mb-8 uppercase tracking-widest border-l-4 border-yellow-400 pl-4">Newsletter</h4>
          <div className="bg-zinc-900 p-6 rounded-sm">
            <p className="text-gray-400 text-sm mb-4">Subscribe for latest updates.</p>
            <div className="flex flex-col gap-3">
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 p-3 text-sm focus:border-yellow-400 outline-none" />
              <button className="bg-yellow-400 text-black py-3 font-black text-xs uppercase tracking-widest hover:bg-white transition-all">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center pt-12 border-t border-white/5">
        <p className="text-xs text-gray-500 uppercase tracking-[0.4em]">© 2024 Intricate Design Studio. All Rights Reserved.</p>
        <div className="flex justify-center gap-8 mt-6 text-[10px] text-gray-600 uppercase tracking-widest font-bold">
           <a href="#" className="hover:text-white">Privacy Policy</a>
           <a href="#" className="hover:text-white">Terms of Service</a>
           <a href="#" className="hover:text-white">Cookie Settings</a>
        </div>
      </div>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="relative">
      <Header />
      <Hero />
      <CategoryStrip />
      <About />
      <Portfolio />
      <ToolkitForm />
      <Services />
      <Process />
      <Testimonials />
      <Webinar />
      <FAQ />
      <Contact />
      <Footer />
      
      {/* Floating Call Action */}
      <a href="tel:+918861019817" className="fixed bottom-6 right-6 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-black shadow-2xl z-40 hover:scale-110 active:scale-95 transition-all group">
        <Phone size={28} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute right-20 bg-black text-white px-4 py-2 rounded-sm text-xs font-black uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden md:block border border-white/10">Call Us Now</span>
      </a>

      {/* WhatsApp Action */}
      <a href="#" className="fixed bottom-6 left-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl z-40 hover:scale-110 active:scale-95 transition-all">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412 0 12.048c0 2.123.554 4.197 1.606 6.023L0 24l6.163-1.615a11.83 11.83 0 005.883 1.565h.004c6.635 0 12.046-5.411 12.05-12.048a11.808 11.808 0 00-3.504-8.519"/></svg>
      </a>
    </div>
  );
};

export default App;
