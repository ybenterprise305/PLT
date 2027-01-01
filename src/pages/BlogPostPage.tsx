import { localReading } from '../data/localReading';
import { SpanishDriverBlog } from './SpanishDriverBlog';
import { useLanguage } from '../context/LanguageContext';
import { doorGuides } from '../data/doorPosts';
import { cityDriverPosts } from '../data/cityDriverPosts';
import { PhoneText } from '../components/WebsitePhone';
import { ResourceLinks } from '../components/ResourceLinks';
const reading: Record<string, [string, string][]> = {
  "mobile-locksmith-parking-garage-condo-south-florida": [
    [
      "Who can help with a routine lockout?",
      "/tips/lockout-what-to-do"
    ]
  ],
  "spare-car-key-vs-all-keys-lost": [
    [
      "What does the chip in a car key actually do?",
      "/tips/transponder-car-key-programming-guide"
    ]
  ],
  "storefront-door-will-not-latch-or-lock": [
    [
      "How to document a commercial latch alignment problem",
      "/tips/commercial-door-latch-alignment"
    ]
  ],
  "condo-lock-change-south-florida-checklist": [
    [
      "How to document a rental lock change",
      "/tips/rental-lock-changes"
    ]
  ],
  "can-locksmith-make-car-key-without-original": [
    [
      "How to check a car key or fob before buying it",
      "/tips/vehicle-key-compatibility"
    ]
  ],
  "why-is-my-key-fob-not-working": [
    [
      "How to check a car key or fob before buying it",
      "/tips/vehicle-key-compatibility"
    ]
  ],
  "how-much-does-car-key-programming-cost": [
    [
      "How a mobile service visit works",
      "/tips/locksmith-pricing-factors"
    ]
  ],
  "rekeying-vs-changing-locks-difference": [
    [
      "How to narrow down a sticking door lock",
      "/tips/how-to-fix-sticking-door-lock"
    ]
  ],
  "what-to-do-when-locked-out-of-car": [
    [
      "Who can help with a routine lockout?",
      "/tips/lockout-what-to-do"
    ]
  ],
  "what-to-do-when-locked-out-of-house": [
    [
      "Smart lock battery dead? How to restore normal operation",
      "/tips/smart-lock-dead-battery-override"
    ]
  ],
  "can-locksmith-program-push-to-start-key": [
    [
      "How to check a car key or fob before buying it",
      "/tips/vehicle-key-compatibility"
    ]
  ],
  "should-you-rekey-locks-after-moving": [
    [
      "Standard or high-security deadbolt? Compare the features",
      "/tips/high-security-vs-standard-deadbolts"
    ]
  ],
  "why-wont-car-key-turn-in-ignition": [
    [
      "Is the ignition wearing out or is the key failing?",
      "/tips/failing-car-ignition-symptoms"
    ]
  ],
  "what-information-needed-before-calling-mobile-locksmith": [
    [
      "How a mobile service visit works",
      "/tips/locksmith-pricing-factors"
    ]
  ]
};
import { StructuredData } from '../components/StructuredData';
import { articleData } from '../utils/structuredData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import React from 'react';
import {
  ArrowLeft,
  Clock,
  Calendar,
  User,
  Phone,
  Share2,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Truck,
  MapPin,

} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { BLOG_POSTS } from '../data/blogData';
import { trackPhoneClick } from '../utils/analytics';
import { NotFoundPage } from './NotFoundPage';

import { LocalizedA } from '../components/LocalizedA';
interface BlogPostPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  if (useLanguage().isSpanish) return <SpanishDriverBlog slug={slug} />;
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) return <NotFoundPage onNavigate={onNavigate} />;

  const published = new Date(post.date + ' UTC').toISOString().slice(0, 10);
  const articleHelp: Record<string, [string, string]> = {
    "mobile-locksmith-parking-garage-condo-south-florida": [
        "Can someone find your parking space?",
        "Check the nearest elevator sign for the level and building number. If you call, tell us which entrance visitors can use."
    ],
    "spare-car-key-vs-all-keys-lost": [
        "Do you already have a usable spare?",
        "Take the main fob out of range and try the spare on its own while parked. If it starts the car, ask us about copying that key."
    ],
    "storefront-door-will-not-latch-or-lock": [
        "What’s catching at the threshold?",
        "Look for a folded mat or loose debris in the door’s path. Clear it if safe and let the door close normally. Call if the latch still misses."
    ],
    "condo-lock-change-south-florida-checklist": [
        "Can you keep the hallway side unchanged?",
        "Check the building’s alteration rules for approved finishes and key requirements. If the outside trim must stay, ask us whether the existing cylinder can be rekeyed."
    ],
    "can-locksmith-make-car-key-without-original": [
        "Is there a key code tag in your paperwork?",
        "Look in the original delivery envelope for a numbered key tag. Keep it private. Even without the tag, you can call with the year, make and model to check mobile options."
    ],
    "why-is-my-key-fob-not-working": [
        "Did the remote stop after a battery change?",
        "Compare the battery number and the plus sign with the diagram in the manual. A reversed cell can look like a programming failure. Call if the buttons still won’t respond."
    ],
    "how-much-does-car-key-programming-cost": [
        "The remote unlocks the door but the engine won’t start?",
        "We can check whether your vehicle recognizes the chip in the key."
    ],
    "rekeying-vs-changing-locks-difference": [
        "Does the inside turn move freely?",
        "Try the thumbturn with the door open and retract the bolt before closing. A stiff mechanism may need repair even after the key changes. We can check both."
    ],
    "what-to-do-when-locked-out-of-car": [
        "Already enrolled in connected services?",
        "From a safe place, check your vehicle app for an active unlock option. If the car is offline, you can call us with the parking location."
    ],
    "what-to-do-when-locked-out-of-house": [
        "Is a spare closer than you think?",
        "If you rent, check your resident portal for the after-hours lockout policy. A manager may have a spare available. If you prefer mobile help, call us."
    ],
    "can-locksmith-program-push-to-start-key": [
        "Will a look-alike remote work?",
        "Before buying, compare the part number on the listing with your working remote. Identical buttons alone cannot confirm compatibility. Call us to check the vehicle and remote together."
    ],
    "should-you-rekey-locks-after-moving": [
        "Which keys came with the house?",
        "Match the closing envelope labels to each entrance, including the garage side door. Set aside any unidentified keys. Call if you want to retire old copies."
    ],
    "why-wont-car-key-turn-in-ignition": [
        "Is the steering wheel under pressure?",
        "With the car parked and parking brake set, follow the manual’s steering lock instructions. Never twist a resisting key harder. Call if the key still binds."
    ],
    "what-information-needed-before-calling-mobile-locksmith": [
        "Is your car in a gated garage?",
        "A building manager can authorize access for a mobile technician if needed."
    ]
};
  const door = doorGuides.find(item => item.english.slug === slug);
  const local = door?.english ?? cityDriverPosts.find(entry => entry.slug === slug);
  const area = local?.relatedAreas?.[0];
  const companion = door ? doorGuides.find(item => item.area.name === door.area.name &&
    item.topic === ({home:'rekey',business:'change',rekey:'change',change:'rekey'} as Record<string,string>)[door.topic])?.english : area && cityDriverPosts.find(entry => entry.slug !== slug && entry.relatedAreas?.[0]?.name === area.name);
  const urgent = slug === 'parkland-child-locked-in-car';
  const articleCall = door ? [door.english.relatedServices[0].name + ' in ' + door.area.name, 'Call Pro Locksmith Tech for mobile service at your home or business.'] : area
    ? [local?.category === 'Emergency' ? 'Need your car opened in ' + area.name + '?' : 'Need a replacement key in ' + area.name + '?',
       'Our mobile locksmiths come to your vehicle. Call Pro Locksmith Tech for help in ' + area.name + '.']
    : articleHelp[post.slug];
  const otherPosts = BLOG_POSTS.filter(p => p.slug !== post.slug);
  const relatedPosts = [
    ...otherPosts.filter(p => p.category === post.category),
    ...otherPosts.filter(p => p.category !== post.category),
  ].slice(0, 3);


  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-10">
      <SEOHead
        title={localReading.find(item => item.slug === slug)?.en ?? `${post.title} | Pro Locksmith Tech Blog`}
        description={post.metaDescription}
        keywords={post.keywords.join(', ')}
        ogType="article"
      />
      <StructuredData data={articleData({
        type: 'BlogPosting', path: `/blog/${post.slug}`, language: 'en',
        headline: post.title, description: local ? post.quickAnswer : post.excerpt,
        author: 'PLT LLC', datePublished: published, dateModified: post.dateModified, image: post.image,
      })} />

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <Breadcrumbs trail={[['Blog', '/blog'], [post.title, `/blog/${post.slug}`]]} />

        {/* Back Link */}
        <div className="flex items-center justify-between gap-4 my-6">
          <LocalizedA href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer text-center"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </LocalizedA>

          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-950 text-amber-400 border border-slate-800">
            {post.category}
          </span>
        </div>

        {/* Article Header */}
        <header className="space-y-4 mb-8">
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 border-b border-slate-800 pb-6">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <time dateTime={published}>{post.date}</time>
              {post.dateModified && <span> · Updated <time dateTime={post.dateModified}>{new Date(post.dateModified + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' })}</time></span>}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>{post.readTime}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-400" />
              <span className="article-byline">PLT LLC</span>
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Truck className="w-3.5 h-3.5" />
              <span>Mobile service based in Coral Springs · Technicians across South Florida</span>
            </span>
          </div>
        </header>

        <p className="mb-6 text-base leading-relaxed text-slate-200">{local ? post.quickAnswer : post.excerpt}</p>
        {post.slug === 'can-locksmith-make-car-key-without-original' && <p className="mb-6">
          <LocalizedA className="text-amber-300 underline" href="/services/key-replacement/">Mobile car key replacement</LocalizedA>
          {' · '}<a className="text-amber-300 underline" lang="es" href="/es/services/key-replacement/">Servicio en español para llaves de auto</a>
        </p>}
        {['condo-lock-change-south-florida-checklist', 'rekeying-vs-changing-locks-difference'].includes(post.slug) && <p className="mb-6">
          For a working lock, ask about <LocalizedA className="text-amber-300 underline" href="/services/lock-rekeying/">rekeying</LocalizedA>. For worn hardware, compare
          {' '}<LocalizedA className="text-amber-300 underline" href="/services/lock-replacement/">lock replacement</LocalizedA> options.
        </p>}

        {post.relatedAreas && (
          <nav aria-label="Related service areas" className="mb-6 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-slate-300">Related service areas</span>
            {post.relatedAreas.map((area) => (
              <LocalizedA className="text-amber-300 underline" href={area.path} key={area.path}>{area.name}</LocalizedA>
            ))}
          </nav>
        )}

        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden mb-10 border border-slate-800 aspect-[16/9] shadow-2xl bg-slate-950">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body Content */}
        <div className="space-y-8 text-slate-200 leading-relaxed text-base sm:text-lg">
          {post.content.map((section, idx) => (
            <section key={idx} className="space-y-4 border-t border-slate-700 pt-5">
              <h2 className="font-heading font-black text-2xl sm:text-3xl text-white pt-2 border-b border-slate-800/80 pb-2">
                {section.heading}
              </h2>

              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {p}
                </p>
              ))}

              {section.tips && section.tips.length > 0 && (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 my-4 space-y-2.5">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400 block">
                    Key Takeaways & Best Practices:
                  </span>
                  <ul className="space-y-2">
                    {section.tips.map((tip, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </div>

        {!urgent && (
        <div className="bg-gradient-to-r from-amber-500/20 to-slate-950 border-2 border-amber-500/40 rounded-2xl p-6 sm:p-7 mb-10 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-400">
              <Truck className="w-4 h-4" />
              <span>{articleCall ? 'Prefer help? Call our mobile locksmith' : 'Need Immediate Locksmith Service?'}</span>
            </div>
            <h2 className="font-heading font-black text-xl text-white">
              {articleCall?.[0] ?? 'Locked Out Right Now? We Come to You.'}
            </h2>
            <p className="text-xs text-slate-300 max-w-md">
              {articleCall?.[1] ?? 'Call our mobile dispatch hotline for prompt arrival in Broward, Miami-Dade, or Palm Beach County.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto shrink-0">
            <LocalizedA
              href="tel:+17542616528"
              onClick={() => trackPhoneClick({ ctaLocation: 'blog_post_urgent_call', pagePath: `/blog/${post.slug}` })}
              className="py-3 px-5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform hover:scale-105 cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span><PhoneText>Call: (754) 261-6528</PhoneText></span>
            </LocalizedA>

          </div>
        </div>

        )}
        <div className="my-8 space-y-6">
          {companion && <ResourceLinks title={door ? 'Related reading' : 'More for local drivers'} links={[[companion.title, '/blog/' + companion.slug + '/']]} />}
          {reading[post.slug] && <ResourceLinks title="Related guides" links={reading[post.slug]} />}
          {post.sources && <ResourceLinks title="Sources" links={post.sources} />}
        </div>

        {/* Related Services Links */}
        {post.relatedServices && post.relatedServices.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-800 space-y-4">
            <h3 className="font-heading font-black text-xl text-white">
              Related Mobile Locksmith Services:
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {post.relatedServices.filter((entry, i, all) => all.findIndex(item => item.slug === entry.slug) === i).map((service, sIdx) => (
                <LocalizedA href={`/services/${service.slug}`}
                  key={sIdx}
                  className="px-4 py-2.5 bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-slate-200 border border-slate-800 hover:border-amber-400 rounded-xl transition-all font-semibold text-xs flex items-center gap-2 cursor-pointer group text-center"
                >
                  <span>{service.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:text-slate-950 group-hover:translate-x-0.5 transition-transform" />
                </LocalizedA>
              ))}
            </div>
          </div>
        )}

        {/* Service Coverage Footer Callout */}
        {!urgent && (
        <div className="mt-12 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 text-center sm:text-left sm:flex sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-400">
              South Florida mobile service
            </span>
            <h4 className="font-heading font-black text-2xl text-white mt-1">
              Would you like help on site?
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-md">
              Sunday–Thursday, 6:45 a.m.–11:30 p.m.; Friday, 6:45 a.m.–4 p.m.; Saturday closed (local time; same schedule on holidays).
            </p>
          </div>

          <LocalizedA
            href="tel:+17542616528"
            onClick={() => trackPhoneClick({ ctaLocation: 'blog_post_bottom_call', pagePath: `/blog/${post.slug}` })}
            className="mt-4 sm:mt-0 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-xl transition-transform hover:scale-105 cursor-pointer shrink-0"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span><PhoneText>Call +1 754-261-6528</PhoneText></span>
          </LocalizedA>
        </div>
        )}

        {/* More Articles Section */}
        <div className="mt-14 pt-10 border-t border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-black text-xl text-white">
              More Locksmith Guides
            </h3>
            <LocalizedA href="/blog"
              className="text-xs font-bold text-amber-400 hover:underline cursor-pointer inline-block text-center"
            >
              View All Articles
            </LocalizedA>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((rel) => (
              <LocalizedA key={rel.id} href={`/blog/${rel.slug}`} className="block bg-slate-950 border border-slate-800 hover:border-amber-500/50 p-4 rounded-xl transition-all cursor-pointer group">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                  {rel.category}
                </span>
                <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors mt-1 line-clamp-2">
                  {rel.title}
                </h4>
                <span className="text-[11px] text-slate-400 mt-2 block">
                  {rel.readTime}
                </span>
              </LocalizedA>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
