import React from 'react';
import { TEL } from '../config/business';
import { BusinessCallLink } from './WebsitePhone';
import { useLanguage } from '../context/LanguageContext';
import { canonicalLink, localizePath } from '../utils/locale';

/**
 * A normal <a> that keeps Spanish visitors on the Spanish version (/es/...) of every
 * page that has one. Business telephone links use the current website call number.
 */
export function LocalizedA({ href, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { language } = useLanguage();
  if (href === TEL) return <BusinessCallLink {...rest} />;
  const finalHref = typeof href === 'string' ? canonicalLink(localizePath(canonicalLink(href), language)) : href;
  return <a href={finalHref} {...rest} />;
}
