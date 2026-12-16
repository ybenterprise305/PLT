export interface CustomerReview {
  author: string;
  date?: string;
  quote: string;
  category: string;
  stars: 5;
  excerpt?: boolean;
}

export const GOOGLE_MAPS_REVIEWS_URL = 'https://maps.google.com/maps?cid=16992150185739281311';

// Verbatim public Google reviews. Labels describe only what the customer said;
// they do not assign an unverified location or imply a typical arrival time.
export const FEATURED_REVIEWS: CustomerReview[] = [
  {
    author: 'Ben A', stars: 5, category: 'Car key replacement',
    quote: 'Called because my 2017 Jeep Grand Cherokee needed a new key. Shawn showed up on time, was friendly, and got everything working. Would recommend!',
  },
  {
    author: 'max katz', stars: 5, category: 'Home lockout',
    quote: 'Shawn helped when I accidentally locked myself out of my house. He was respectful, communicated clearly, and made the experience easy.',
  },
  {
    author: 'Jennifer Julien', stars: 5, category: 'Car key programming',
    quote: 'He came in less than 10 minutes and helped program my key.', excerpt: true,
  },
  {
    author: 'Jacob Maman', stars: 5, category: 'Pickup truck lockout',
    quote: 'Locked myself out of my 2020 Chevrolet Silverado. Shawn answered quickly and came to help without making the situation stressful. Very professional.',
  },
  {
    author: 'M L', stars: 5, category: 'Lock repair',
    quote: 'I had a problem with bolt and Shawn has come and helped me at got it done in a hurry.', excerpt: true,
  },
  {
    author: 'Shai Mengelgrein', date: 'November 13, 2026', stars: 5, category: 'All keys lost',
    quote: 'Lost my only key to my 2019 Ford F-150 and thought I was going to have a huge problem. Shawn handled everything professionally and got me a working key. Definitely impressed.',
  },
  {
    author: 'michelet silien', stars: 5, category: 'Vehicle lockout',
    quote: 'Lost my car keys and they arrived in 20 minutes. Fast, friendly, and no damage to the door—would definitely call again.',
  },
  {
    author: 'Denis Gundogan', date: 'December 14, 2026', stars: 5, category: 'Lost car keys',
    quote: 'Shawn helped me big time after work. Lost my car keys and was super quick to my location and professional about it all too. 5/5',
  },
  {
    author: 'Roger Celler', date: 'November 13, 2026', stars: 5, category: 'Replacement car key',
    quote: 'Really happy with the service. Shawn made a new key for my 2022 Honda Accord and was very knowledgeable. The whole process was smooth and communication was excellent.',
  },
  {
    author: 'ROBERTO YOUNG', date: 'December 8, 2026', stars: 5, category: 'Car key replacement',
    quote: 'They helped me out quick and efficient key for my 2019 ford escape',
  },
  {
    author: 'Michael Fariello', stars: 5, category: 'Home lockout',
    quote: 'He opened my house in less then 2 mins and gave a good price wow',
  },
  {
    author: 'Patricia Edwards', stars: 5, category: 'Car key replacement',
    quote: 'They made a key for mt 2019 Honda crv quick and good price',
  },
];

export const PAID_PAGE_REVIEWS: CustomerReview[] = [
  {
    author: 'Tyrique Lombar', date: 'December 7, 2026', stars: 5, category: 'Replacement car key',
    quote: 'Needed a new key made ASAP and they definitely delivered!', excerpt: true,
  },
  {
    author: 'Leilani Winterdaal', date: 'November 4, 2026', stars: 5, category: 'Mobile locksmith service',
    quote: 'Technician came out in a timely matter, completed the job and was easy to work with.',
  },
  {
    author: 'Liad Mizrachi', stars: 5, category: 'Customer service',
    quote: 'Shawn was friendly, knowledgeable, and made sure everything was taken care of.', excerpt: true,
  },
];

export const reviewByAuthor = new Map([...FEATURED_REVIEWS, ...PAID_PAGE_REVIEWS].map(review => [review.author, review]));

const serviceReviewAuthors: Record<string, readonly string[]> = {
  'automotive-locksmith': ['Jennifer Julien', 'Jacob Maman'],
  'key-replacement': ['Ben A', 'Shai Mengelgrein'],
  'emergency-lockout-service': ['max katz', 'michelet silien'],
  'residential-locksmith': ['max katz', 'M L'],
  'lock-repair': ['M L'],
  'emergency-locksmith-service': ['Jacob Maman', 'max katz'],
};

export function reviewsForService(slug: string) {
  return (serviceReviewAuthors[slug] ?? []).map(author => reviewByAuthor.get(author)).filter(review => review !== undefined);
}

const EXAMPLE_REVIEWS = ['Ben A', 'max katz', 'Jacob Maman'] as const;

const categoryEs: Record<string, string> = {
  'Vehicle lockout': 'Apertura de auto',
  'Pickup truck lockout': 'Apertura de camioneta',
  'Home lockout': 'Apertura de vivienda',
  'Car key programming': 'Programación de llave de auto',
  'Lost car keys': 'Pérdida de llaves de auto',
  'Replacement car key': 'Llave nueva para auto',
  'All keys lost': 'Pérdida de todas las llaves',
  'Car key replacement': 'Reemplazo de llave de auto',
  'Lock repair': 'Reparación de cerraduras',
  'Mobile locksmith service': 'Cerrajería móvil',
  'Customer service': 'Atención al cliente',
};
export function reviewCategory(review: CustomerReview, isSpanish: boolean) {
  return isSpanish ? categoryEs[review.category] ?? review.category : review.category;
}

export function reviewsForPage(path: string, slug = '') {
  const direct = path.startsWith('/services/') ? reviewsForService(slug) : [];
  if (direct.length) return { reviews: direct, matched: true };
  const fallback = EXAMPLE_REVIEWS.map(author => reviewByAuthor.get(author)).filter(review => review !== undefined);
  if (path.startsWith('/recent-jobs/') || path.startsWith('/blog/') || path.startsWith('/tips/')) {
    if (/car-key|key-fob|vehicle-key|key-programming|two-car-key|mobile-locksmith-at-vehicle/.test(slug)) {
      return { reviews: reviewsForService('key-replacement'), matched: false };
    }
    if (/door|deadbolt|rekey|lock-changing|lock-repair/.test(slug)) {
      return { reviews: reviewsForService('residential-locksmith'), matched: false };
    }
  }
  return { reviews: fallback, matched: false };
}
