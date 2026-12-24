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
    answer: 'Yes. We bring our tools to your vehicle, home or business. You don’t need to take the lock off your door or bring your car to a shop.'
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
    answer: 'If you’re safe, check whether someone can bring a spare or your roadside plan includes entry. If the keys are in the trunk, mention that when you call. Opening the driver’s door doesn’t always release the trunk.'
  },
  {
    id: 'car-key-programming',
    category: 'automotive',
    question: 'Can you make replacement car keys and program key fobs on-site?',
    answer: 'For many vehicles, yes. The year, make, model and type of ignition help us check compatibility. If you bought a fob online, tell us before booking so we can check whether it can be paired.'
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
    answer: 'Yes. We work on office and storefront locks. A master key system can let a manager open several doors while employees keep access to their own rooms.'
  },
  {
    id: 'areas-served',
    category: 'general',
    question: 'What areas in South Florida do you serve?',
    answer: 'We’re based in Coral Springs and serve nearby communities including Parkland, Margate, Coconut Creek and Boca Raton. Call to check coverage for other parts of Broward, Palm Beach and Miami-Dade.'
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
    question: 'How do I arrange a mobile visit?',
    answer: 'Call (754) 261-6528 during business hours. Tell us where you are and which door or vehicle you need help with. We can then check availability and explain what proof of access you’ll need.'
  },
  ...ADDITIONAL_FAQS,
];
