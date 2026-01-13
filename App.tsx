
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  ChevronRight, 
  Quote,
  Zap,
  ShieldCheck,
  TrendingUp,
  Mail,
  ArrowUp,
  UserCheck,
  Award,
  Globe,
  Target,
  Smartphone
} from 'lucide-react';

// Import Images
import img1768312920446 from './src/assets/images/1768312920446.jpg';
import img1768312926384 from './src/assets/images/1768312926384.jpg';
import img1768312932892 from './src/assets/images/1768312932892.jpg';
import img1768313105280 from './src/assets/images/1768313105280.jpg';
import img1768313120318 from './src/assets/images/1768313120318.jpg';
import img1768313148391 from './src/assets/images/1768313148391.jpg';
import img1768313253226 from './src/assets/images/1768313253226.jpg';
import img1768313298800 from './src/assets/images/1768313298800.jpg';

// --- Shared Components ---
const SectionTitle: React.FC<{ title: string; subtitle?: string; light?: boolean }> = ({ title, subtitle, light }) => (
  <div className="mb-16 text-center">
    <h2 className={`text-4xl md:text-5xl font-black mb-6 ${light ? 'text-white' : 'text-gray-900'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`max-w-3xl mx-auto text-xl ${light ? 'text-green-50' : 'text-gray-600'}`}>
        {subtitle}
      </p>
    )}
    <div className={`w-24 h-2 mx-auto mt-8 rounded-full ${light ? 'bg-white' : 'bg-green-600'}`}></div>
  </div>
);

// --- Sections ---

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Empowerment', href: '#digital' },
    { name: 'Impact', href: '#impact' },
    { name: 'Vision 2027', href: '#vision' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-xl py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center space-x-3 group">
          <div className="bg-green-700 text-white font-black px-4 py-1.5 rounded-lg text-2xl tracking-tighter shadow-lg group-hover:bg-green-600 transition-colors">IID</div>
          <span className={`font-black text-xl tracking-tight hidden sm:block ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            ISHAYA INUWA DURKWA
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map(link => (
            <a 
              key={link.name}
              href={link.href} 
              className={`font-bold text-sm uppercase tracking-widest transition-all hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-green-700' : 'text-white hover:text-green-300'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:07044779211" 
            className="bg-green-600 text-white px-6 py-3 rounded-full font-black text-sm uppercase tracking-widest hover:bg-green-700 transition-all flex items-center gap-2 shadow-xl hover:-translate-y-1"
          >
            <Phone size={16} /> Contact
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`lg:hidden p-2 rounded-xl transition-colors ${scrolled ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu (fixed at top-level stacking context) */}
      <div
        className={`lg:hidden fixed inset-0 transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ backgroundColor: '#ffffff', zIndex: 9999, height: '100vh' }}
      >
        <div className="flex flex-col h-full pt-24 px-8 space-y-8">
          {navLinks.map(link => (
            <a 
              key={link.name}
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-3xl font-black text-gray-900 hover:text-green-700 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:07044779211" 
            className="bg-green-600 text-white px-8 py-5 rounded-2xl font-black text-xl text-center flex justify-center items-center gap-3 shadow-2xl"
          >
            <Phone size={24} /> 07044779211
          </a>
          <button onClick={() => setIsOpen(false)} className="mt-auto mb-12 text-gray-400 font-bold uppercase tracking-widest">Close Menu</button>
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gray-900">
      {/* Background Image: Speaking Podium */}
      <div className="absolute inset-0 z-0">
        <img 
          src={img1768313253226} 
          alt="Ishaya Inuwa Durkwa Portrait" 
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-900/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-white py-12">
          <div className="inline-block px-4 py-1.5 bg-green-500/20 backdrop-blur-md border border-green-400/30 rounded-full text-green-300 font-black mb-8 text-xs uppercase tracking-[0.3em] shadow-lg">
            Forward Adamawa
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] drop-shadow-2xl">
            Character <br />
            <span className="text-green-400 italic">&</span> Competence.
          </h1>
          <p className="text-xl md:text-3xl text-gray-100 mb-12 max-w-xl font-light leading-relaxed drop-shadow-xl border-l-4 border-green-500 pl-6">
            "What we need are leaders who care and leaders who can. Change starts with fixing the man."
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="#digital" className="bg-white text-green-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-green-50 transition-all text-center flex items-center justify-center gap-3 group shadow-2xl hover:-translate-y-1">
              Join the Movement <ChevronRight className="group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="#vision" className="border-2 border-white/40 backdrop-blur-md text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/10 transition-all text-center shadow-xl">
              Vision 2027
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
         <span className="text-white/40 text-[10px] uppercase tracking-[0.4em] font-bold">Scroll Down</span>
         <div className="w-1 h-12 bg-gradient-to-b from-green-500 to-transparent rounded-full"></div>
      </div>
    </section>
  );
};

const AboutBanner: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="The Movement" 
          subtitle="Building a foundation of resilience and innovation for the next generation of leaders in Adamawa."
        />
        
        {/* Banner: Adamawa '27 Campaign */}
        <div className="relative rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[12px] border-gray-50 mb-20 group">
           <img src={img1768313298800} alt="Adamawa '27 Campaign" className="w-full h-96 object-cover transform group-hover:scale-105 transition-transform duration-1000" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
              <p className="text-white text-2xl font-black italic">"We shall stop at nothing until the nation is fixed."</p>
           </div>
        </div>

        <div className="max-w-4xl mx-auto text-center">
           <Quote size={64} className="text-green-600/10 mx-auto mb-8" />
           <p className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-12">
             "Leadership is about <span className="text-green-600">believing in your abilities</span> and being willing to use them to make a difference."
           </p>
           <p className="text-xl text-gray-600 font-medium leading-relaxed">
             Ishaya Inuwa Durkwa is a visionary leader dedicated to social change. He believes that by equipping the youth with character and modern skills, we can transform the trajectory of Adamawa State and Nigeria.
           </p>
        </div>
      </div>
    </section>
  );
};

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="The IID Philosophy" 
          subtitle="Synthesizing academic excellence with practical, digital-era productivity."
        />
        
        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
           {/* Graduation Gown - Academic Excellence */}
           <div className="relative group">
              <div className="absolute -inset-4 bg-green-600 rounded-[3rem] opacity-10 group-hover:opacity-20 transition-all rotate-3"></div>
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transform transition-transform group-hover:scale-[1.02] duration-500">
                 <img src={img1768313148391} alt="Academic Excellence" className="w-full h-96 object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 max-w-xs">
                 <Award className="text-green-600 mb-4" size={40} />
                 <h4 className="text-xl font-black text-gray-900 mb-2">Competence</h4>
                 <p className="text-sm text-gray-500 leading-relaxed font-medium">Equipping the next generation with the technical skills to lead in the global economy.</p>
              </div>
           </div>

           <div className="space-y-12">
              <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
                 <h3 className="text-3xl font-black text-gray-900 mb-6 flex items-center gap-4">
                   <ShieldCheck className="text-green-600" size={36} /> Character First
                 </h3>
                 <p className="text-lg text-gray-600 leading-relaxed">
                    "Just fix the man and the nation is FIXED." Ishaya's core message focuses on integrity as the prerequisite for any sustainable development. Without character, competence is dangerous.
                 </p>
              </div>

              <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
                 <h3 className="text-3xl font-black text-gray-900 mb-6 flex items-center gap-4">
                   <Zap className="text-green-600" size={36} /> Catching Up
                 </h3>
                 <p className="text-lg text-gray-600 leading-relaxed">
                    "Our school curricula remain outdated. We are committed to helping our youths catch up with the world through practical digital literacy."
                 </p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

const DigitalEmpowerment: React.FC = () => {
  return (
    <section id="digital" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Digital Empowerment" 
          subtitle="The digital economy knows no boundaries. We are bringing the 4th Industrial Revolution to Adamawa."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto mb-20">
          <div className="space-y-8">
             <div className="inline-flex items-center gap-2 px-6 py-2 bg-green-100 text-green-700 rounded-full font-black text-xs uppercase tracking-widest shadow-sm">
                <Globe size={16} /> Global Market Access
             </div>
             <h2 className="text-5xl font-black text-gray-900 leading-tight">
                Train Your Hands, <br />
                <span className="text-green-600">Feed Your Future.</span>
             </h2>
             <p className="text-xl text-gray-600 leading-relaxed">
                In this era of AI and digital ergonomics, technology defines how we work. Ishaya has fully paid for free Android phone training for Adamawa youths.
             </p>
             
             {/* Grey Suit Laptop - Tech Success */}
             <div className="bg-gray-950 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
                <div className="relative z-10 flex items-center gap-6">
                   <div className="hidden sm:block w-32 h-32 rounded-2xl overflow-hidden border-2 border-green-500/30">
                      <img src={img1768313120318} alt="Tech Success" className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <h4 className="text-xl font-black mb-2">Remote Work Potential</h4>
                      <p className="text-gray-400 font-medium text-sm">"Adamawa youth can serve clients in Lagos, London, or Los Angeles from right here."</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="relative">
             {/* Digital Skills Vision */}
             <div className="rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-gray-100">
                <img src={img1768312932892} alt="Digital Skills Vision" className="w-full h-96 object-cover" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Vision2027: React.FC = () => {
  return (
    <section id="vision" className="py-24 bg-green-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionTitle title="Project 2027" subtitle="Forward Adamawa: The movement to birth peace and prosperity." light />

        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
           {/* Yellow Wear - I believe in young people */}
           <div className="relative group">
              <div className="relative rounded-[4rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)] border-4 border-white/20">
                 <img src={img1768312926384} alt="I believe in young people" className="w-full h-96 object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
              </div>
              <div className="absolute -bottom-10 left-10 right-10 bg-white p-8 rounded-[2rem] shadow-2xl">
                 <p className="text-gray-900 font-black text-xl italic leading-tight">
                    "I believe in young people not because of what they'll become tomorrow, but because of what they can build today."
                 </p>
              </div>
           </div>

           <div className="space-y-10">
              <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 group hover:bg-white/10 transition-colors">
                 <div className="flex gap-6 items-start">
                    <div className="bg-green-500 p-4 rounded-2xl shadow-lg">
                       <Target className="text-white" size={32} />
                    </div>
                    <div>
                       <h4 className="text-2xl font-black mb-4">Fix the Man</h4>
                       <p className="text-gray-300 leading-relaxed font-medium">Re-orienting the mindset of our people from dependency to self-reliance through character development.</p>
                    </div>
                 </div>
              </div>

              {/* Handshake - Collaboration */}
              <div className="grid grid-cols-2 gap-6">
                 <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10">
                    <TrendingUp className="text-green-400 mb-4" size={32} />
                    <h4 className="font-black text-xl mb-2">Social Change</h4>
                    <p className="text-sm text-gray-400">Rallying Nigerians to lead a movement of peace.</p>
                 </div>
                 <div className="rounded-[2rem] overflow-hidden shadow-2xl border-2 border-white/10">
                    <img src={img1768313105280} alt="Collaboration" className="w-full h-64 object-cover" />
                 </div>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-6">
                 <a href="tel:07044779211" className="bg-white text-green-900 px-10 py-5 rounded-2xl font-black text-lg text-center flex items-center justify-center gap-3 shadow-2xl hover:bg-green-50 transition-colors">
                    <Phone size={24} /> Partner With Us
                 </a>
                 <div className="flex items-center gap-4 text-green-400 font-black uppercase tracking-widest text-xs">
                    <ShieldCheck size={20} /> Resilience & Resolve
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

const ImpactStories: React.FC = () => {
  const testimonials = [
    {
      name: "Abubakar S.",
      location: "Yola, Adamawa",
      quote: "I used to think my phone was just for social media. Through IID's free training, I've learned digital productivity tools and now earn remotely.",
      icon: <UserCheck className="text-green-600" size={24} />
    },
    {
      name: "Fatima B.",
      location: "Mubi, Adamawa",
      quote: "The Project 2027 vision gave me hope. The focus on character and skills makes us feel prepared for the future economy.",
      icon: <Award className="text-green-600" size={24} />
    }
  ];

  return (
    <section id="impact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Voice of the People" 
          subtitle="Real impact across communities in Adamawa State."
        />
        
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Speaking Podium */}
          <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-gray-50 h-[500px]">
             <img src={img1768313148391} alt="Ishaya Speaking" className="w-full h-96 object-cover" />
          </div>

          <div className="space-y-8">
            {testimonials.map((t, idx) => (
             <div key={idx} className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 hover:shadow-xl transition-all group relative">
                <Quote className="text-green-100 mb-4 group-hover:text-green-200 transition-colors" size={40} />
                <p className="text-lg text-gray-700 italic font-medium leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                   <div className="bg-green-600/10 p-3 rounded-xl">{t.icon}</div>
                   <div>
                      <h4 className="text-lg font-black text-gray-900">{t.name}</h4>
                      <p className="text-xs text-green-600 font-bold uppercase tracking-widest">{t.location}</p>
                   </div>
                </div>
             </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-20 border-b border-white/10 pb-20">
          <div className="col-span-2">
            <div className="bg-green-600 text-white font-black px-4 py-1.5 rounded-lg text-2xl tracking-tighter inline-block mb-8 shadow-xl">IID</div>
            <h3 className="text-4xl font-black mb-8 leading-tight">Ishaya Inuwa Durkwa</h3>
            <p className="text-gray-400 text-xl max-w-md mb-10 leading-relaxed font-light">
              Igniting hope and rallying Nigerians to lead a movement of social change that will birth peace and prosperity.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-green-600 transition-all shadow-xl group">
                <Mail size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="tel:07044779211" className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-green-600 transition-all shadow-xl group">
                <Smartphone size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-green-600 transition-all shadow-xl group">
                <Globe size={24} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-widest text-green-500">Navigation</h4>
            <ul className="space-y-6 text-gray-400 font-bold text-lg">
              <li><a href="#about" className="hover:text-white transition-colors">About IID</a></li>
              <li><a href="#philosophy" className="hover:text-white transition-colors">Philosophy</a></li>
              <li><a href="#digital" className="hover:text-white transition-colors">Empowerment</a></li>
              <li><a href="#vision" className="hover:text-white transition-colors">Project 2027</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-widest text-green-500">The Movement</h4>
            <div className="flex flex-wrap gap-3">
              {["#Adamawa", "#ForwardAdamawa", "#Project2027", "#IID", "#Nigeria", "#FixTheMan"].map(tag => (
                <span key={tag} className="px-4 py-2 bg-white/5 rounded-xl text-xs font-black text-gray-400 border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 font-bold text-sm tracking-widest uppercase">
            © {new Date().getFullYear()} Ishaya Inuwa Durkwa. Professional Brand Site.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 text-green-500 font-black uppercase tracking-widest text-xs hover:text-green-400 transition-all group"
          >
            Back to Top <ArrowUp size={20} className="group-hover:-translate-y-2 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-white min-h-screen selection:bg-green-200 selection:text-green-950 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <AboutBanner />
        <Philosophy />
        <DigitalEmpowerment />
        <ImpactStories />
        <Vision2027 />

        {/* Big CTA Section */}
        <section className="py-32 bg-green-600 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="container mx-auto px-6 relative z-10">
            <h2 className="text-5xl md:text-8xl font-black mb-10 leading-tight">Change is <br /> <span className="underline decoration-white/30">Possible.</span></h2>
            <p className="text-2xl mb-16 max-w-3xl mx-auto opacity-90 font-medium leading-relaxed">
              Join thousands of Adamawa youths who are catching up with the world. The future is digital, and it starts with competence and character.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <a href="tel:07044779211" className="bg-white text-green-700 px-14 py-6 rounded-3xl font-black text-2xl hover:scale-105 transition-all shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] flex items-center justify-center gap-4">
                <Phone size={32} /> Register Free
              </a>
              <a href="#about" className="text-white border-2 border-white/40 hover:bg-white/10 px-14 py-6 rounded-3xl font-black text-2xl transition-all">
                Learn More
              </a>
            </div>
            <p className="mt-20 font-black text-green-200 tracking-[0.5em] uppercase text-sm">#ForwardAdamawa #Project2027</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
