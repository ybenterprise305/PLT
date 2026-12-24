import { PhoneText } from '../components/WebsitePhone';
import React from 'react';
import { 
  ShieldCheck, 
  Truck, 
  Clock, 
  Phone, 
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Logo } from '../components/Logo';
import { 
  mobileWorkshopImg,
  locksmithVanImg, 
  techRekeyingImg 
} from '../assets/images';
import { useLanguage } from '../context/LanguageContext';

import { LocalizedA } from '../components/LocalizedA';
interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { isSpanish } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-12">
      <SEOHead
        title={isSpanish 
          ? "Sobre Pro Locksmith Tech | Cerrajería móvil en Florida"
          : "About Pro Locksmith Tech | Florida Mobile Locksmith"}
        description={isSpanish
          ? "Conozca Pro Locksmith Tech, una cerrajería móvil con base en Coral Springs y en expansión a otras ciudades de Florida."
          : "Meet Pro Locksmith Tech, a mobile locksmith based in Coral Springs and expanding to select Florida cities."}
        canonicalPath="/about"
        keywords="about Pro Locksmith Tech, cerrajero movil Sur de la Florida, South Florida mobile locksmith, locksmith Broward County, locksmith Miami, locksmith Palm Beach"
      />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-12">
        
        {/* About Hero */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="hidden shrink-0 sm:block"><Logo size="lg" showText={false} /></div>
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-md uppercase tracking-wider mb-2">
                    <Truck className="w-3.5 h-3.5" />
                    <span>{isSpanish ? 'Cerrajería móvil de domingo a viernes — Vamos a Donde Estés' : 'Mobile Locksmith Service — We Come to You'}</span>
                  </div>
                  <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                    {isSpanish ? 'Sobre ' : 'About '}
                    <span className="text-amber-400">Pro Locksmith Tech</span>
                  </h1>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {isSpanish 
                  ? 'Servicio profesional de cerrajería desde el año 2000. Pro Locksmith Tech ofrece servicios profesionales de cerrajería automotriz, residencial y comercial en Miami-Dade, Broward y Palm Beach. Nuestros técnicos acuden a su ubicación con servicio el mismo día y atención de emergencias de domingo a viernes.'
                  : 'We bring over 25 years of locksmith experience to car, home and business calls across Broward, Miami-Dade and Palm Beach counties. Our fully equipped technicians come to your location for same-day service and Sunday–Friday emergency locksmith help.'}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <LocalizedA
                  href="tel:+17542616528"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.02]"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span><PhoneText>{isSpanish ? 'Llamar: +1 754-261-6528' : 'Call +1 754-261-6528'}</PhoneText></span>
                </LocalizedA>

                
              </div>
            </div>

            {/* Crew Image */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl relative group">
                <img
                  src={mobileWorkshopImg}
                  alt={isSpanish ? 'Banco de trabajo dentro de la camioneta de cerrajería' : 'Tool drawers and workbench inside the Pro Locksmith Tech service van'}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-center bg-slate-950/90 py-1.5 px-3 rounded-lg border border-slate-800 text-xs text-amber-400 font-semibold">
                  {isSpanish ? 'Taller móvil de Pro Locksmith Tech' : 'Pro Locksmith Tech mobile workshop'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Authentic public review, not a fabricated testimonial or aggregate rating. */}
        <section className="plt-dark-panel grid gap-6 rounded-xl border p-6 sm:p-8 lg:grid-cols-2 lg:items-center" aria-label="Customer feedback">
          <div className="space-y-3">
            <p className="text-sm font-bold uppercase tracking-wide text-amber-300">{isSpanish ? 'Opinión de un cliente en Google' : 'From a real Google customer review'}</p>
            <blockquote className="text-base leading-8 text-slate-100">“Really happy with the service. Shawn made a new key for my 2022 Honda Accord and was very knowledgeable. The whole process was smooth and communication was excellent.”</blockquote>
            <p className="text-sm font-semibold text-slate-300">Roger Celler · Google review · November 13, 2026</p>
          </div>
          <div className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-white">{isSpanish ? 'Conozca nuestras opiniones públicas' : 'See What Customers Have Shared'}</h2>
            <p className="text-base leading-7 text-slate-300">{isSpanish ? 'Comentarios originales de clientes publicados en Google. Consulte las opiniones y nuestro perfil público.' : 'Customer feedback from our actual Google Business Profile, with a direct link to the original listing.'}</p>
            <LocalizedA href="/reviews" className="inline-flex min-h-[48px] items-center rounded-xl border border-amber-400/50 px-5 py-3 font-bold text-amber-300 hover:bg-slate-900">{isSpanish ? 'Leer opiniones de clientes' : 'Read Customer Reviews'}</LocalizedA>
          </div>
        </section>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">
              {isSpanish ? 'La Ventaja del Servicio Móvil' : 'The Mobile Service Advantage'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {isSpanish 
                ? 'Pro Locksmith Tech lleva el taller hasta su vehículo, casa o negocio. Traemos duplicadoras, equipos de programación y repuestos para reparar cerraduras y hacer llaves compatibles en el lugar.'
                : 'Pro Locksmith Tech brings the workshop to your vehicle, home or business. We carry key-cutting and programming equipment and a selection of parts for on-site lock repair and compatible replacement keys.'}
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">
              {isSpanish ? 'Horario de atención' : 'Service Hours'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {isSpanish 
                ? 'Sabemos que las emergencias no tienen horario comercial. Nuestro despacho móvil funciona de domingo a jueves, de 6:45 a. m. a 11:30 p. m.; viernes, de 6:45 a. m. a 4 p. m.; sábado cerrado (hora local; mismo horario en días festivos). Llame para confirmar disponibilidad en su ubicación.'
                : 'We know that lock problems do not conform to standard 9-to-5 business hours. Our mobile dispatch operates Sunday–Thursday, 6:45 a.m.–11:30 p.m.; Friday, 6:45 a.m.–4 p.m.; Saturday closed (local time; same schedule on holidays). Call to confirm emergency service at your location.'}
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">
              {isSpanish ? 'Técnicas No Destructivas' : 'Non-Destructive Craft'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {isSpanish 
                ? 'Cuando es adecuado, se consideran métodos que ayuden a evitar daños innecesarios en la cerradura o la puerta. El método depende del estado del equipo.'
                : 'When appropriate, we consider methods that help avoid unnecessary damage to the lock or door. The available approach depends on the condition of the hardware.'}
            </p>
          </div>
        </div>

        {/* Photos of Equipment & Tech at Work */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <img
              src={locksmithVanImg}
              alt={isSpanish ? 'Máquina de corte y herramientas dentro de la camioneta' : 'Key-cutting machine and tools inside the Pro Locksmith Tech van'}
              className="w-full h-64 object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="p-5">
              <h4 className="font-heading font-bold text-lg text-white">
                {isSpanish ? 'Camionetas Móviles Equipadas' : 'Equipped Mobile Vans'}
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                {isSpanish 
                  ? 'Acondicionadas a medida con electricidad a bordo, calibradoras de corte láser por código y pines de cerradura de alta precisión.' 
                  : 'Custom-outfitted with on-board electricity, key code calibrators, and heavy-duty lock pin sets.'}
              </p>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <img
              src={techRekeyingImg}
              alt={isSpanish ? 'Cerrajero trabajando con un cilindro en un banco de trabajo' : 'Locksmith handling a lock cylinder at the workbench'}
              className="w-full h-64 object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="p-5">
              <h4 className="font-heading font-bold text-lg text-white">
                {isSpanish ? 'Técnicos Capacitados' : 'Skilled Technicians'}
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                {isSpanish 
                  ? 'Servicio móvil para problemas de llaves y cerraduras de viviendas, negocios y autos.'
                  : 'Mobile service for residential, commercial and automotive key and lock problems.'}
              </p>
            </div>
          </div>
        </div>

        {/* Contact Banner */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
            {isSpanish ? '¿Necesita cerrajería en Florida?' : 'Need Locksmith Service in Florida?'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            {isSpanish 
              ? 'Contacte a Pro Locksmith Tech hoy. Nuestros técnicos móviles están disponibles durante el horario de atención en Broward, Miami-Dade y Palm Beach.'
              : 'Contact Pro Locksmith Tech today. Our mobile technicians are available during dispatch hours across Broward, Miami-Dade, and Palm Beach.'}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <LocalizedA
              href="tel:+17542616528"
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm rounded-xl shadow-lg transition-transform hover:scale-105"
            >
              <span><PhoneText>{isSpanish ? 'Llamar: (754) 261-6528' : 'Call (754) 261-6528'}</PhoneText></span>
            </LocalizedA>
            <LocalizedA href="/contact"
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm rounded-xl border border-slate-700 transition-colors cursor-pointer inline-block text-center"
            >
              <span>{isSpanish ? 'Detalles de Contacto' : 'Contact Details'}</span>
            </LocalizedA>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AboutPage;
