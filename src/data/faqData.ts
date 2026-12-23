import { ADDITIONAL_FAQS } from './newFaqs';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'mobile' | 'automotive' | 'residential' | 'commercial' | 'emergency';
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'mobile-locksmith-service',
    category: 'mobile',
    question: 'Do you provide mobile locksmith service in South Florida?',
    answer: 'Yes. Pro Locksmith Tech provides on-site automotive, residential and commercial locksmith service throughout Miami-Dade, Broward and Palm Beach counties. Our equipped technicians offer same-day and emergency service.'
  },
  {
    id: 'how-fast-arrival',
    category: 'emergency',
    question: 'How fast can a mobile locksmith arrive at my location?',
    answer: 'Arrival depends on your exact location, traffic and technician availability. Call (754) 261-6528 to check availability and get an estimated arrival time.'
  },
  {
    id: 'car-lockout-help',
    category: 'automotive',
    question: 'What should I do if I am locked out of my car in South Florida?',
    answer: 'Call (754) 261-6528 to request a car locksmith at your location. We offer emergency lockout assistance and same-day car key replacement.'
  },
  {
    id: 'car-key-programming',
    category: 'automotive',
    question: 'Can you make replacement car keys and program key fobs on-site?',
    answer: 'Yes. We carry a wide selection of car keys, transponder keys, remotes, smart keys and key fobs for same-day cutting and programming at your vehicle. Call to request service.'
  },
  {
    id: 'rekeying-vs-replacement',
    category: 'residential',
    question: 'What is the difference between lock rekeying and lock replacement?',
    answer: 'Rekeying changes a compatible existing lock to work with a new key. Replacement changes the lock hardware itself and may be the right option if the lock is damaged, worn or unsuitable for the door.'
  },
  {
    id: 'commercial-master-keys',
    category: 'commercial',
    question: 'Do you provide commercial lock hardware and master key systems?',
    answer: 'Yes. Pro Locksmith Tech provides commercial locksmith solutions for storefronts, offices, and facilities across South Florida. Our commercial services include high-security Adams Rite mortise lock replacement, ANSI Grade 1 deadbolts, commercial rekeying, panic exit crash bar repair, and customized master key system design to give managers tiered property access with a single key.'
  },
  {
    id: 'areas-served',
    category: 'general',
    question: 'What areas in South Florida do you serve?',
    answer: 'We provide mobile service in parts of Broward County (Fort Lauderdale, Pompano Beach, Hollywood, Pembroke Pines), Palm Beach County (Boca Raton, Delray Beach, West Palm Beach), and Miami-Dade County (Miami, Hialeah, Doral, Miami Beach). Our technicians travel directly to you.'
  },
  {
    id: 'service-24-7',
    category: 'emergency',
    question: 'What are your emergency mobile locksmith hours?',
    answer: 'Pro Locksmith Tech accepts calls Sunday–Thursday, 6:45 a.m.–11:30 p.m.; Friday, 6:45 a.m.–4 p.m.; Saturday closed (local time; same schedule on holidays). Call to confirm a technician is available for your location and the type of help you need.'
  },
  {
    id: 'how-to-request',
    category: 'general',
    question: 'How do I request an immediate mobile locksmith?',
    answer: 'To request immediate mobile service, call our direct dispatch phone line at +1 (754) 261-6528 to request help. Our team can discuss availability and service options and connect you with a mobile technician.'
  },
  ...ADDITIONAL_FAQS,
];
