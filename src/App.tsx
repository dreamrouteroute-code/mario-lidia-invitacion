import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  MapPin,
  Clock,
  Shirt,
  Phone,
  Music,
  Heart,
  ChevronDown,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { weddingData } from './data/weddingData';
import AudioPlayer, { getAudioInstance } from './components/AudioPlayer';
import Countdown from './components/Countdown';
import Gallery from './components/Gallery';
import GiftSection from './components/GiftSection';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  // Scroll to a specific screen index inside the container
  const scrollToScreen = (screenIndex: number) => {
    const container = mainContentRef.current;
    const target = document.getElementById(`screen-${screenIndex}`);
    if (container && target) {
      container.scrollTo({
        top: target.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // Click on "Abrir invitación" triggers music and scrolls to Screen 2
  const handleOpenInvitation = async () => {
    console.log("Intentando reproducir audio");
    const audio = getAudioInstance();
    try {
      await audio.play();
      console.log("Audio iniciado correctamente");
      setIsPlaying(true);
    } catch (error) {
      console.error("Error al reproducir audio:", error);
    }

    setHasOpened(true);
    setTimeout(() => {
      scrollToScreen(2);
    }, 150);
  };

  // Google Calendar generator helper
  const getCalendarLink = () => {
    const title = encodeURIComponent(`Matrimonio ${weddingData.couple.displayName}`);
    const details = encodeURIComponent(
      `Con mucha alegría queremos invitarte a celebrar nuestro matrimonio.\n\n` +
      `💍 Ceremonia: ${weddingData.ceremony.place} - ${weddingData.ceremony.time}\n` +
      `🎉 Celebración: ${weddingData.reception.place} - ${weddingData.reception.time}\n\n` +
      `¡Te esperamos!`
    );
    const location = encodeURIComponent(`${weddingData.ceremony.place}, ${weddingData.ceremony.address}`);
    
    // Format YYYYMMDDTHHmmSS
    const start = "20261030T180000";
    const end = "20261031T030000";
    
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`;
  };

  // WhatsApp helper
  const getWhatsAppLink = () => {
    const formattedNumber = weddingData.whatsapp.number;
    const textMessage = encodeURIComponent(weddingData.whatsapp.message);
    return `https://wa.me/${formattedNumber}?text=${textMessage}`;
  };

  return (
    <div className="min-h-screen bg-brand-bg-secondary flex justify-center items-center font-serif text-brand-text-dark select-none antialiased relative">
      
      {/* Outer Desktop Landscape Frame Styling */}
      <div className="fixed inset-0 hidden lg:flex items-center justify-between p-16 pointer-events-none z-0">
        <div className="max-w-xs space-y-4 text-left">
          <p className="text-brand-gold uppercase tracking-[0.3em] text-xs font-sans font-semibold">
            {weddingData.couple.displayName}
          </p>
          <h1 className="text-4xl text-brand-forest font-serif italic font-bold">
            Invitación Digital
          </h1>
          <p className="text-brand-text-muted text-sm font-sans font-light leading-relaxed">
            Hemos diseñado esta invitación con una experiencia vertical de pantalla completa optimizada para celulares. Puedes interactuar usando los botones "Continuar".
          </p>
        </div>
        <div className="max-w-xs space-y-4 text-right">
          <span className="text-xs font-sans text-brand-text-muted font-medium uppercase tracking-widest">Fecha Oficial</span>
          <p className="text-3xl text-brand-forest font-serif italic font-semibold">{weddingData.wedding.displayDate}</p>
          <div className="w-16 h-[1px] bg-brand-gold/40 ml-auto" />
        </div>
      </div>

      {/* Main Container - behaves like a high-end mobile app shell */}
      <div 
        ref={mainContentRef}
        className="w-full md:max-w-[480px] h-[100vh] md:h-[90vh] md:rounded-[36px] bg-brand-bg-primary shadow-2xl relative flex flex-col overflow-y-auto overflow-x-hidden z-10 border border-brand-gold/15 scrollbar-thin scroll-smooth snap-y snap-mandatory"
      >
        
        {/* Floating audio controller */}
        {hasOpened && (
          <AudioPlayer 
            isPlaying={isPlaying} 
            setIsPlaying={setIsPlaying} 
          />
        )}

        {/* ================= PANTALLA 1: PORTADA ================= */}
        <section 
          id="screen-1" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-6 overflow-hidden snap-start"
        >
          {/* Top Elegant Watercolor Floral Border */}
          <div 
            className="absolute top-0 inset-x-0 h-44 bg-cover bg-top pointer-events-none opacity-90"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg-primary" />
          </div>

          {/* Top Label */}
          <div className="z-10 text-center mt-12">
            <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-brand-gold font-bold drop-shadow-sm">
              Nos Casamos
            </span>
            <div className="w-8 h-[1px] bg-brand-gold/40 mx-auto mt-2" />
          </div>

          {/* Bride & Groom names in elegant brush font */}
          <div className="z-10 text-center my-auto py-6">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-6xl md:text-7xl font-script text-brand-forest py-2 select-none"
            >
              {weddingData.couple.displayName}
            </motion.h2>
            
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="h-[1px] w-6 bg-brand-gold/30" />
              <Heart className="w-3.5 h-3.5 text-brand-gold fill-brand-gold/10" />
              <div className="h-[1px] w-6 bg-brand-gold/30" />
            </div>

            <p className="text-xs md:text-sm font-sans font-light tracking-[0.2em] text-brand-text-muted mt-6 uppercase">
              {weddingData.wedding.displayDate}
            </p>
          </div>

          {/* Footer Controls */}
          <div className="z-10 flex flex-col items-center gap-4 w-full px-6">
            <motion.button
              id="open-invitation-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenInvitation}
              className="w-full py-3.5 px-6 rounded-full bg-brand-forest text-brand-warm-white font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer shadow-md hover:shadow-lg hover:bg-brand-forest transition-all flex items-center justify-center gap-2 border border-brand-gold/30"
            >
              <Music className="w-4 h-4 animate-bounce text-brand-gold" />
              <span>Abrir Invitación</span>
            </motion.button>

            <button 
              onClick={() => scrollToScreen(2)}
              className="group flex flex-col items-center gap-1 text-[10px] font-sans text-brand-text-muted hover:text-brand-forest transition-colors cursor-pointer uppercase tracking-widest"
            >
              <span className="opacity-80">Desliza para continuar</span>
              <ChevronDown className="w-4 h-4 text-brand-gold group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 2: CUENTA REGRESIVA ================= */}
        <section 
          id="screen-2" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-6 overflow-hidden snap-start bg-brand-bg-primary"
        >
          {/* Top Watercolor Floral Banner matching the cover style */}
          <div 
            className="absolute top-0 inset-x-0 h-32 bg-cover bg-top pointer-events-none opacity-85"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg-primary" />
          </div>

          {/* Bottom Watercolor Floral Banner to frame the screen */}
          <div 
            className="absolute bottom-0 inset-x-0 h-28 bg-cover bg-bottom pointer-events-none opacity-85 rotate-180"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-brand-bg-primary" />
          </div>

          {/* Content */}
          <div className="z-10 text-center mt-16 md:mt-20">
            <span className="text-xs font-sans uppercase tracking-[0.3em] text-brand-gold font-bold block">
              La Cuenta Regresiva
            </span>
            <div className="w-12 h-[1px] bg-brand-gold/50 mx-auto mt-2.5 mb-2" />
            <h3 className="text-3xl md:text-4xl font-serif text-brand-forest italic font-semibold">
              Faltan muy pocos días
            </h3>
          </div>

          {/* Direct Centered Countdown (no outer box container) */}
          <div className="z-10 w-full my-auto py-8">
            <div className="text-center mb-6">
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-brand-gold font-bold block mb-1">
                Tiempo Restante
              </span>
              <div className="flex items-center justify-center gap-1.5 opacity-85">
                <Heart className="w-3 h-3 text-brand-gold fill-brand-gold/25 animate-pulse" />
                <span className="text-[10px] sm:text-xs font-sans tracking-widest text-brand-text-muted uppercase font-medium">Para nuestro gran día</span>
                <Heart className="w-3 h-3 text-brand-gold fill-brand-gold/25 animate-pulse" />
              </div>
            </div>
            <Countdown targetDate={weddingData.wedding.dateTime} />
          </div>

          <div className="z-10 text-center px-4 mb-4">
            <div className="inline-block bg-brand-warm-white/90 px-5 py-3 rounded-full border border-brand-gold/20 shadow-sm">
              <p className="text-[11px] sm:text-xs text-brand-text-dark font-sans tracking-wide uppercase font-semibold">
                Matrimonio religioso programado para las {weddingData.wedding.time} horas
              </p>
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="z-10 w-full px-6">
            <button
              onClick={() => scrollToScreen(3)}
              className="w-full py-3.5 px-6 rounded-full bg-brand-sage/20 text-brand-forest border border-brand-sage/40 font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer hover:bg-brand-sage/30 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Continuar</span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 3: MENSAJE DE INVITACIÓN ================= */}
        <section 
          id="screen-3" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-6 overflow-hidden snap-start bg-brand-bg-primary"
        >
          {/* Elegant Top Watercolor Floral Frame */}
          <div 
            className="absolute top-0 inset-x-0 h-32 bg-cover bg-top pointer-events-none opacity-85"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg-primary" />
          </div>

          {/* Elegant Bottom Watercolor Floral Frame */}
          <div 
            className="absolute bottom-0 inset-x-0 h-28 bg-cover bg-bottom pointer-events-none opacity-85 rotate-180"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-brand-bg-primary" />
          </div>

          {/* Delicate border decoration to outline the entire screen area */}
          <div className="absolute inset-6 border border-brand-gold/15 rounded-3xl pointer-events-none" />

          {/* Header */}
          <div className="z-10 text-center mt-8">
            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-brand-gold font-bold block">
              Nuestra Boda
            </span>
            <h2 className="text-4xl md:text-5xl font-script text-brand-forest py-1 select-none">
              {weddingData.couple.displayName}
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold/40 mx-auto mt-1" />
          </div>

          {/* Couple portrait in an elegant oval frame with background watercolor effect */}
          <div className="z-10 my-auto py-4 flex flex-col items-center">
            <div className="relative">
              {/* Outer double delicate gold ring/borders */}
              <div className="absolute inset-[-4px] border border-brand-gold/20 rounded-full pointer-events-none animate-pulse" />
              <div className="absolute inset-[-8px] border border-brand-gold/10 rounded-full pointer-events-none" />
              
              {/* Oval Image Frame (placeholder setup) */}
              <div className="w-36 h-48 rounded-full overflow-hidden border border-brand-gold/30 shadow-md relative bg-brand-bg-secondary">
                <img 
                  src="/images/photo1.jpg" 
                  alt={weddingData.couple.displayName} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-forest/5 pointer-events-none" />
              </div>

              {/* Decorative watercolor flower decoration on the bottom right of the oval */}
              <div 
                className="absolute -bottom-2 -right-2 w-12 h-12 bg-cover bg-center pointer-events-none opacity-85 rotate-45"
                style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
              />
            </div>
          </div>

          {/* Phrase Section */}
          <div className="z-10 text-center px-4 max-w-sm pb-6">
            <p className="font-serif italic text-base md:text-lg text-brand-text-dark leading-relaxed font-semibold">
              "Con mucha alegría queremos invitarte a celebrar nuestro matrimonio. Será un día muy especial y nos encantaría compartirlo contigo."
            </p>
          </div>

          {/* Bottom navigation */}
          <div className="z-10 w-full px-6">
            <button
              onClick={() => scrollToScreen(4)}
              className="w-full py-3.5 px-6 rounded-full bg-brand-sage/20 text-brand-forest border border-brand-sage/40 font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer hover:bg-brand-sage/30 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Continuar</span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 4: CEREMONIA ================= */}
        <section 
          id="screen-4" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-6 overflow-hidden snap-start bg-brand-bg-primary"
        >
          {/* Top Watercolor Floral Banner matching the cover style */}
          <div 
            className="absolute top-0 inset-x-0 h-32 bg-cover bg-top pointer-events-none opacity-85"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg-primary" />
          </div>

          {/* Bottom Watercolor Floral Banner to frame the screen */}
          <div 
            className="absolute bottom-0 inset-x-0 h-28 bg-cover bg-bottom pointer-events-none opacity-85 rotate-180"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-brand-bg-primary" />
          </div>

          {/* Delicate border decoration to outline the entire screen area */}
          <div className="absolute inset-6 border border-brand-gold/15 rounded-3xl pointer-events-none" />

          {/* Header */}
          <div className="z-10 text-center mt-12">
            <span className="text-xs font-sans uppercase tracking-[0.3em] text-brand-gold font-bold block">
              {weddingData.ceremony.subtitle || "Acto Religioso"}
            </span>
            <div className="w-12 h-[1px] bg-brand-gold/40 mx-auto mt-2.5 mb-2" />
            <h3 className="text-3xl md:text-4xl font-serif text-brand-forest italic font-semibold">
              Ceremonia
            </h3>
          </div>

          {/* Elegant Card Container for Ceremony info */}
          <div className="z-10 w-full my-auto py-4 px-2">
            <div className="bg-brand-warm-white/95 rounded-2xl p-6 border border-brand-gold/25 shadow-sm relative overflow-hidden text-center max-w-sm mx-auto space-y-5">
              <div className="absolute inset-1.5 border border-brand-gold/10 rounded-xl pointer-events-none" />
              
              {/* Calligraphic/Ornamental subtle divider */}
              <div className="flex items-center justify-center gap-2">
                <div className="w-10 h-[1px] bg-brand-gold/30" />
                <div className="w-2 h-2 rounded-full border border-brand-gold/45 bg-brand-warm-white flex items-center justify-center rotate-45">
                  <div className="w-1 h-1 bg-brand-gold" />
                </div>
                <div className="w-10 h-[1px] bg-brand-gold/30" />
              </div>

              <div className="w-12 h-12 bg-brand-sage/10 rounded-full flex items-center justify-center mx-auto border border-brand-gold/20 text-brand-forest">
                <MapPin className="w-5.5 h-5.5 text-brand-gold" />
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-2xl md:text-3xl text-brand-forest font-bold tracking-tight">
                  {weddingData.ceremony.title}
                </h4>
                
                {/* Elegant ornament separator */}
                <div className="flex items-center justify-center gap-1 text-brand-gold opacity-80">
                  <span className="text-xs">✦</span>
                  <span className="text-xs">✦</span>
                  <span className="text-xs">✦</span>
                </div>

                <p className="font-serif text-base md:text-lg font-semibold text-brand-text-dark">
                  {weddingData.ceremony.place}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-brand-text-muted leading-relaxed font-serif max-w-[280px] mx-auto px-2">
                {weddingData.ceremony.address}
              </p>

              <div className="flex justify-center items-center gap-2 text-sm sm:text-base text-brand-forest font-bold py-1 bg-brand-sage/10 rounded-lg max-w-[160px] mx-auto border border-brand-sage/20">
                <Clock className="w-4 h-4 text-brand-gold" />
                <span>{weddingData.ceremony.time}</span>
              </div>

              <a
                id="ceremony-map-btn"
                href={weddingData.ceremony.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-3 px-8 rounded-full bg-brand-sage text-brand-warm-white font-sans text-xs tracking-widest uppercase font-semibold hover:bg-brand-forest hover:shadow-md transition-all shadow-sm active:scale-95 cursor-pointer border border-brand-gold/20"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Ver Ubicación</span>
              </a>
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="z-10 w-full px-6">
            <button
              onClick={() => scrollToScreen(5)}
              className="w-full py-3.5 px-6 rounded-full bg-brand-sage/20 text-brand-forest border border-brand-sage/40 font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer hover:bg-brand-sage/30 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Continuar</span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 5: CELEBRACIÓN ================= */}
        <section 
          id="screen-5" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-6 overflow-hidden snap-start bg-brand-bg-primary"
        >
          {/* Top Watercolor Floral Banner matching the cover style */}
          <div 
            className="absolute top-0 inset-x-0 h-32 bg-cover bg-top pointer-events-none opacity-85"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg-primary" />
          </div>

          {/* Bottom Watercolor Floral Banner to frame the screen */}
          <div 
            className="absolute bottom-0 inset-x-0 h-28 bg-cover bg-bottom pointer-events-none opacity-85 rotate-180"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-brand-bg-primary" />
          </div>

          {/* Delicate border decoration to outline the entire screen area */}
          <div className="absolute inset-6 border border-brand-gold/15 rounded-3xl pointer-events-none" />

          {/* Header */}
          <div className="z-10 text-center mt-12">
            <span className="text-xs font-sans uppercase tracking-[0.3em] text-brand-gold font-bold block">
              {weddingData.reception.subtitle || "La Fiesta"}
            </span>
            <div className="w-12 h-[1px] bg-brand-gold/40 mx-auto mt-2.5 mb-2" />
            <h3 className="text-3xl md:text-4xl font-serif text-brand-forest italic font-semibold">
              Celebración
            </h3>
          </div>

          {/* Elegant Card Container for Celebration info */}
          <div className="z-10 w-full my-auto py-4 px-2">
            <div className="bg-brand-warm-white/95 rounded-2xl p-6 border border-brand-gold/25 shadow-sm relative overflow-hidden text-center max-w-sm mx-auto space-y-5">
              <div className="absolute inset-1.5 border border-brand-gold/10 rounded-xl pointer-events-none" />
              
              {/* Calligraphic/Ornamental subtle divider */}
              <div className="flex items-center justify-center gap-2">
                <div className="w-10 h-[1px] bg-brand-gold/30" />
                <div className="w-2 h-2 rounded-full border border-brand-gold/45 bg-brand-warm-white flex items-center justify-center rotate-45">
                  <div className="w-1 h-1 bg-brand-gold" />
                </div>
                <div className="w-10 h-[1px] bg-brand-gold/30" />
              </div>

              <div className="w-12 h-12 bg-brand-sage/10 rounded-full flex items-center justify-center mx-auto border border-brand-gold/20 text-brand-forest">
                <Sparkles className="w-5.5 h-5.5 text-brand-gold" />
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-2xl md:text-3xl text-brand-forest font-bold tracking-tight">
                  {weddingData.reception.title}
                </h4>
                
                {/* Elegant ornament separator */}
                <div className="flex items-center justify-center gap-1 text-brand-gold opacity-80">
                  <span className="text-xs">✦</span>
                  <span className="text-xs">✦</span>
                  <span className="text-xs">✦</span>
                </div>

                <p className="font-serif text-base md:text-lg font-semibold text-brand-text-dark">
                  {weddingData.reception.place}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-brand-text-muted leading-relaxed font-serif max-w-[280px] mx-auto px-2">
                {weddingData.reception.address}
              </p>

              <div className="flex justify-center items-center gap-2 text-sm sm:text-base text-brand-forest font-bold py-1 bg-brand-sage/10 rounded-lg max-w-[160px] mx-auto border border-brand-sage/20">
                <Clock className="w-4 h-4 text-brand-gold" />
                <span>{weddingData.reception.time}</span>
              </div>

              <a
                id="reception-map-btn"
                href={weddingData.reception.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-3 px-8 rounded-full bg-brand-sage text-brand-warm-white font-sans text-xs tracking-widest uppercase font-semibold hover:bg-brand-forest hover:shadow-md transition-all shadow-sm active:scale-95 cursor-pointer border border-brand-gold/20"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Ver Ubicación</span>
              </a>
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="z-10 w-full px-6">
            <button
              onClick={() => scrollToScreen(6)}
              className="w-full py-3.5 px-6 rounded-full bg-brand-sage/20 text-brand-forest border border-brand-sage/40 font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer hover:bg-brand-sage/30 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Continuar</span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 6: CÓDIGO DE VESTIMENTA ================= */}
        <section 
          id="screen-6" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-6 overflow-hidden snap-start bg-brand-bg-primary"
        >
          {/* Top Watercolor Floral Banner matching the cover style */}
          <div 
            className="absolute top-0 inset-x-0 h-32 bg-cover bg-top pointer-events-none opacity-85"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg-primary" />
          </div>

          {/* Bottom Watercolor Floral Banner to frame the screen */}
          <div 
            className="absolute bottom-0 inset-x-0 h-28 bg-cover bg-bottom pointer-events-none opacity-85 rotate-180"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-brand-bg-primary" />
          </div>

          {/* Delicate border decoration to outline the entire screen area */}
          <div className="absolute inset-6 border border-brand-gold/15 rounded-3xl pointer-events-none" />

          {/* Header */}
          <div className="z-10 text-center mt-12">
            <span className="text-xs font-sans uppercase tracking-[0.3em] text-brand-gold font-bold block">
              Código de Vestimenta
            </span>
            <div className="w-12 h-[1px] bg-brand-gold/40 mx-auto mt-2.5 mb-2" />
            <h3 className="text-3xl md:text-4xl font-serif text-brand-forest italic font-semibold">
              Cómo Vestir
            </h3>
          </div>

          {/* Elegant Card Container for Dress Code */}
          <div className="z-10 w-full my-auto py-4 px-2">
            <div className="bg-brand-warm-white/95 rounded-2xl p-6 border border-brand-gold/25 shadow-sm relative overflow-hidden text-center max-w-sm mx-auto space-y-6">
              <div className="absolute inset-1.5 border border-brand-gold/10 rounded-xl pointer-events-none" />
              
              {/* Calligraphic/Ornamental subtle divider */}
              <div className="flex items-center justify-center gap-2">
                <div className="w-10 h-[1px] bg-brand-gold/30" />
                <div className="w-2 h-2 rounded-full border border-brand-gold/45 bg-brand-warm-white flex items-center justify-center rotate-45">
                  <div className="w-1 h-1 bg-brand-gold" />
                </div>
                <div className="w-10 h-[1px] bg-brand-gold/30" />
              </div>

              {/* Silent formal clothing icon container */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-brand-sage/10 rounded-full flex items-center justify-center border border-brand-gold/20 text-brand-forest">
                  <Shirt className="w-5.5 h-5.5 text-brand-gold" />
                </div>
                <div className="w-[1px] h-6 bg-brand-gold/30" />
                <div className="w-12 h-12 bg-brand-sage/10 rounded-full flex items-center justify-center border border-brand-gold/20 text-brand-forest">
                  <Sparkles className="w-5.5 h-5.5 text-brand-gold" />
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-sans uppercase tracking-[0.25em] text-xs font-bold text-brand-gold">
                  {weddingData.dressCode.title || "Vestimenta"}
                </h4>
                
                <h3 className="font-serif text-3xl md:text-4xl text-brand-forest font-extrabold tracking-tight">
                  {weddingData.dressCode.value}
                </h3>
              </div>

              {/* Decorative separator */}
              <div className="w-16 h-[1px] bg-brand-gold/30 mx-auto" />

              <p className="text-sm md:text-base font-serif text-brand-text-dark leading-relaxed px-4 font-medium">
                {weddingData.dressCode.description}
              </p>
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="z-10 w-full px-6">
            <button
              onClick={() => scrollToScreen(7)}
              className="w-full py-3.5 px-6 rounded-full bg-brand-sage/20 text-brand-forest border border-brand-sage/40 font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer hover:bg-brand-sage/30 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Continuar</span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 7: GALERÍA DE FOTOS ================= */}
        <section 
          id="screen-7" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-4 overflow-hidden snap-start bg-brand-bg-primary"
        >
          <div className="z-10 text-center mt-4">
            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-brand-gold font-bold">
              Nuestros Momentos
            </span>
            <h3 className="font-serif text-xl text-brand-forest font-bold mt-1">
              Galería de Fotos
            </h3>
            <p className="text-[10px] font-serif text-brand-text-muted italic">
              Un pequeño recorrido de nuestra historia de amor
            </p>
          </div>

          {/* Large portrait image stack with lightbox support */}
          <div className="z-10 w-full my-auto py-2 overflow-y-auto max-h-[58vh] scrollbar-thin">
            <Gallery images={weddingData.gallery} />
          </div>

          {/* Bottom navigation */}
          <div className="z-10 w-full px-6 mt-2">
            <button
              onClick={() => scrollToScreen(8)}
              className="w-full py-3 px-6 rounded-full bg-brand-sage/15 text-brand-forest border border-brand-sage/35 font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer hover:bg-brand-sage/25 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Continuar</span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 8: REGALOS ================= */}
        <section 
          id="screen-8" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-4 overflow-hidden snap-start bg-brand-bg-primary"
        >
          {/* Top Watercolor Floral Banner matching the cover style */}
          <div 
            className="absolute top-0 inset-x-0 h-32 bg-cover bg-top pointer-events-none opacity-85"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg-primary" />
          </div>

          {/* Bottom Watercolor Floral Banner to frame the screen */}
          <div 
            className="absolute bottom-0 inset-x-0 h-28 bg-cover bg-bottom pointer-events-none opacity-85 rotate-180"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-brand-bg-primary" />
          </div>

          {/* Delicate border decoration to outline the entire screen area */}
          <div className="absolute inset-6 border border-brand-gold/15 rounded-3xl pointer-events-none" />

          {/* Header */}
          <div className="z-10 text-center mt-12">
            <span className="text-xs font-sans uppercase tracking-[0.3em] text-brand-gold font-bold block">
              Regalos
            </span>
            <div className="w-12 h-[1px] bg-brand-gold/40 mx-auto mt-2.5 mb-2" />
            <h3 className="text-3xl md:text-4xl font-serif text-brand-forest italic font-semibold">
              Lluvia de Sobres
            </h3>
          </div>

          {/* Bank details element with no internal scrolling */}
          <div className="z-10 w-full my-auto py-4">
            <GiftSection gifts={weddingData.gifts} />
          </div>

          {/* Bottom navigation */}
          <div className="z-10 w-full px-6">
            <button
              onClick={() => scrollToScreen(9)}
              className="w-full py-3.5 px-6 rounded-full bg-brand-sage/20 text-brand-forest border border-brand-sage/40 font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer hover:bg-brand-sage/30 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Continuar</span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 9: CONFIRMACIÓN ================= */}
        <section 
          id="screen-9" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-6 overflow-hidden snap-start bg-brand-bg-primary"
        >
          {/* Gentle background decorative watermark pattern */}
          <div 
            className="absolute inset-x-0 bottom-16 h-36 bg-cover bg-bottom pointer-events-none opacity-5 rotate-180"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          />

          <div className="z-10 text-center mt-6">
            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-brand-gold font-bold">
              Asistencia
            </span>
            <div className="w-8 h-[1px] bg-brand-gold/35 mx-auto mt-2" />
          </div>

          <div className="z-10 text-center my-auto space-y-6 px-4 max-w-sm">
            <h3 className="font-serif text-2xl text-brand-forest font-bold">
              Confirma tu asistencia
            </h3>
            
            <p className="text-xs font-serif text-brand-text-muted leading-relaxed">
              Agradecemos confirmar tu asistencia antes del <span className="font-bold text-brand-text-dark">{weddingData.wedding.rsvpDeadline}</span> para una mejor organización de nuestro gran día.
            </p>

            <div className="flex flex-col gap-3 pt-4 w-full">
              {/* WhatsApp RSVP button styled cleanly */}
              <a
                id="rsvp-whatsapp-link"
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-[#25D366] text-white font-sans font-semibold text-xs tracking-wider uppercase hover:shadow-md transition-all flex items-center justify-center gap-2 border border-emerald-600/20 active:scale-98"
              >
                <Phone className="w-3.5 h-3.5 fill-white text-white" />
                <span>Confirmar por WhatsApp</span>
              </a>

              {/* Add to Calendar button */}
              <a
                id="add-to-calendar-link"
                href={getCalendarLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-brand-warm-white text-brand-forest border border-brand-gold/30 font-sans font-semibold text-xs tracking-wider uppercase hover:bg-brand-bg-secondary transition-all flex items-center justify-center gap-2 shadow-sm active:scale-98"
              >
                <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                <span>Agregar al Calendario</span>
              </a>
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="z-10 w-full px-6">
            <button
              onClick={() => scrollToScreen(10)}
              className="w-full py-3 px-6 rounded-full bg-brand-sage/15 text-brand-forest border border-brand-sage/35 font-sans font-medium text-[11px] tracking-widest uppercase cursor-pointer hover:bg-brand-sage/25 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Continuar</span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </section>


        {/* ================= PANTALLA 10: DESPEDIDA FINAL ================= */}
        <section 
          id="screen-10" 
          className="relative w-full min-h-[100dvh] md:min-h-[90vh] flex flex-col justify-between items-center py-10 px-6 overflow-hidden snap-start bg-brand-bg-primary"
        >
          {/* Bottom Floral Bouquet decoration matching Cover top */}
          <div 
            className="absolute bottom-0 inset-x-0 h-44 bg-cover bg-bottom pointer-events-none opacity-90"
            style={{ backgroundImage: "url('/images/flower_banner.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-brand-bg-primary" />
          </div>

          <div className="z-10 text-center mt-12">
            <Heart className="w-5 h-5 text-brand-gold fill-brand-gold/15 mx-auto" />
          </div>

          <div className="z-10 text-center my-auto px-6 max-w-sm">
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="font-serif italic text-lg text-brand-text-dark leading-relaxed"
            >
              "Gracias por acompañarnos en este momento tan especial."
            </motion.p>

            <div className="space-y-1 mt-8">
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-brand-gold font-bold">
                Con mucho cariño,
              </span>
              <h2 className="font-script text-5xl text-brand-forest pt-2">
                {weddingData.couple.displayName}
              </h2>
            </div>
          </div>

          {/* Elegant top-scroll return control */}
          <div className="z-10 w-full px-6 mb-16">
            <button
              onClick={() => scrollToScreen(1)}
              className="w-full py-3 px-6 rounded-full bg-brand-forest text-brand-warm-white font-sans font-medium text-[10px] tracking-widest uppercase cursor-pointer hover:bg-brand-forest/90 transition-all flex items-center justify-center gap-1.5 active:scale-98"
            >
              <span>Volver al inicio</span>
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
