import React, { useState } from 'react';
import { useHotels } from './api';
import { Hotel } from './types';
import { HotelCard } from './components/HotelCard';
import { Footer } from './components/Footer';
import { SupportChat } from './components/SupportChat';
import { BookingModal } from './components/BookingModal';
import { AboutPage } from './pages/About';
import { ContactPage } from './pages/Contact';
import { AdminSupportPage } from './pages/AdminSupport';
import { AdminBookingsPage } from './pages/AdminBookings';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Calendar, Users, Menu, X } from 'lucide-react';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  const { hotels, loading } = useHotels();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(1500);
  const [minStars, setMinStars] = useState(0);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  // Search State
  const [searchParams, setSearchParams] = useState({
    location: 'Uberlândia, MG',
    checkIn: '',
    checkOut: '',
    guests: 2
  });

  const filteredHotels = hotels.filter(hotel => 
    hotel.price <= maxPrice && (minStars === 0 || hotel.stars === minStars)
  );

  // Simple routing
  const navigate = (newPath: string) => {
    window.history.pushState({}, '', newPath);
    setPath(newPath);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (path) {
      case '/sobre': return <AboutPage />;
      case '/contato': return <ContactPage />;
      case '/admin/support': return <AdminSupportPage />;
      case '/admin/bookings': return <AdminBookingsPage />;
      default: return (
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative min-h-[90vh] md:h-[80vh] flex items-center justify-center px-6 py-20 overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80"
                className="w-full h-full object-cover brightness-[0.4] md:brightness-50"
                alt="Hero"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="relative z-10 max-w-5xl w-full text-center space-y-8 md:space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none">
                  BENATTI<span className="text-slate-400">STAY</span>
                </h1>
                <p className="text-lg md:text-2xl text-slate-200 font-medium tracking-tight max-w-2xl mx-auto">
                  A nova era da hospitalidade premium em Uberlândia.
                </p>
              </motion.div>

              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white/10 backdrop-blur-2xl p-4 md:p-4 rounded-[2rem] md:rounded-[2.5rem] border border-white/20 shadow-2xl max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4"
              >
                <div className="flex flex-col items-start px-4 py-2 border-b md:border-b-0 md:border-r border-white/10">
                  <label className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-1">Localização</label>
                  <div className="flex items-center gap-2 text-white font-bold w-full">
                    <MapPin size={16} className="text-slate-400 shrink-0" />
                    <input 
                      type="text"
                      value={searchParams.location}
                      onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
                      className="bg-transparent border-none focus:outline-none text-white w-full placeholder:text-white/30"
                      placeholder="Para onde vamos?"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-start px-4 py-2 border-b md:border-b-0 md:border-r border-white/10">
                  <label className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-1">Check-in</label>
                  <div className="flex items-center gap-2 text-white font-bold w-full">
                    <Calendar size={16} className="text-slate-400 shrink-0" />
                    <input 
                      type="date"
                      className="bg-transparent border-none focus:outline-none text-white w-full [color-scheme:dark]"
                      onChange={(e) => setSearchParams({...searchParams, checkIn: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex flex-col items-start px-4 py-2 border-b md:border-b-0 md:border-r border-white/10">
                  <label className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-1">Hóspedes</label>
                  <div className="flex items-center gap-2 text-white font-bold w-full">
                    <Users size={16} className="text-slate-400 shrink-0" />
                    <select 
                      value={searchParams.guests}
                      onChange={(e) => setSearchParams({...searchParams, guests: Number(e.target.value)})}
                      className="bg-transparent border-none focus:outline-none text-white w-full appearance-none"
                    >
                      <option value="1" className="text-slate-900">1 Pessoa</option>
                      <option value="2" className="text-slate-900">2 Pessoas</option>
                      <option value="3" className="text-slate-900">3 Pessoas</option>
                      <option value="4" className="text-slate-900">4 Pessoas</option>
                    </select>
                  </div>
                </div>
                <button className="bg-white text-slate-950 rounded-[1.2rem] md:rounded-[1.5rem] py-4 md:py-0 font-black text-sm uppercase tracking-widest hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                  <Search size={18} />
                  Buscar
                </button>
              </motion.div>
            </div>
          </section>

          {/* Hotels Grid */}
          <section className="max-w-7xl mx-auto px-6 py-24 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-950 tracking-tighter">Estadias em Destaque</h2>
                <p className="text-slate-500 text-lg">Curadoria exclusiva das melhores propriedades em Uberlândia.</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
                {/* Price Filter */}
                <div className="space-y-3 w-full sm:w-64">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Preço Máximo</span>
                    <span className="text-sm font-black text-slate-900">R$ {maxPrice}</span>
                  </div>
                  <input 
                    type="range" 
                    min="200" 
                    max="1500" 
                    step="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-950"
                  />
                </div>

                {/* Stars Filter */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Classificação</span>
                  <div className="flex gap-2">
                    {[0, 4, 5].map((stars) => (
                      <button
                        key={stars}
                        onClick={() => setMinStars(stars)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                          minStars === stars 
                            ? 'bg-slate-950 text-white shadow-lg shadow-slate-200' 
                            : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
                        }`}
                      >
                        {stars === 0 ? 'Todos' : `${stars} Estrelas`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="aspect-[4/5] bg-slate-100 animate-pulse rounded-3xl" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredHotels.map(hotel => (
                  <HotelCard 
                    key={hotel.id} 
                    hotel={hotel} 
                    onReserve={(h) => setSelectedHotel(h)}
                  />
                ))}
              </div>
            )}
            
            {!loading && filteredHotels.length === 0 && (
              <div className="py-20 text-center space-y-4">
                <div className="text-5xl">🏨</div>
                <h3 className="text-2xl font-bold text-slate-950">Nenhum hotel encontrado</h3>
                <p className="text-slate-500">Tente ajustar seus filtros para encontrar a estadia perfeita.</p>
                <button 
                  onClick={() => { setMaxPrice(1500); setMinStars(0); }}
                  className="text-slate-950 font-bold underline underline-offset-4"
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </section>
        </main>
      );
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-slate-950 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="text-2xl font-black tracking-tighter text-slate-950">
            BENATTI<span className="text-slate-400">STAY</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => navigate('/')} className={`text-sm font-bold tracking-tight transition-colors ${path === '/' ? 'text-slate-950' : 'text-slate-500 hover:text-slate-950'}`}>Início</button>
            <button onClick={() => navigate('/sobre')} className={`text-sm font-bold tracking-tight transition-colors ${path === '/sobre' ? 'text-slate-950' : 'text-slate-500 hover:text-slate-950'}`}>Sobre</button>
            <button onClick={() => navigate('/contato')} className={`text-sm font-bold tracking-tight transition-colors ${path === '/contato' ? 'text-slate-950' : 'text-slate-500 hover:text-slate-950'}`}>Contato</button>
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
              <button onClick={() => navigate('/admin/support')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${path === '/admin/support' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-950'}`}>Suporte</button>
              <button onClick={() => navigate('/admin/bookings')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${path === '/admin/bookings' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-950'}`}>Reservas</button>
            </div>
            <button className="bg-slate-950 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">Entrar</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-950">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                <button onClick={() => navigate('/')} className="text-2xl font-black text-left">Início</button>
                <button onClick={() => navigate('/sobre')} className="text-2xl font-black text-left">Sobre</button>
                <button onClick={() => navigate('/contato')} className="text-2xl font-black text-left">Contato</button>
                <div className="flex flex-col gap-2 pt-4 border-t border-slate-100">
                  <button onClick={() => navigate('/admin/support')} className="text-lg font-bold text-left text-slate-400">Admin Suporte</button>
                  <button onClick={() => navigate('/admin/bookings')} className="text-lg font-bold text-left text-slate-400">Admin Reservas</button>
                </div>
                <button className="w-full bg-slate-950 text-white py-4 rounded-2xl font-bold text-lg">Entrar</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {renderPage()}

      <Footer />
      <SupportChat />

      <AnimatePresence>
        {selectedHotel && (
          <BookingModal 
            hotel={selectedHotel} 
            onClose={() => setSelectedHotel(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
