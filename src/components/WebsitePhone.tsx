import { useSyncExternalStore, type AnchorHTMLAttributes } from 'react';
import { PHONE, PHONE_E164 } from '../config/business';

// The published GTM call tag reads a text node and writes its enclosing tel link.
// Keep that node outside React, and let React render only validated results.
const targetId = 'website-call-forwarding-target';
const businessDigits = PHONE_E164.slice(-10);
const businessNumber = /(\+1[ -]?)?(\(754\)|754)([ -]?)261([ -]?)6528/g;
const listeners = new Set<() => void>();
let observer: MutationObserver | undefined;

function getBusinessNumber() {
  return PHONE_E164;
}

function getForwardingNumber() {
  const target = document.getElementById(targetId);
  const href = target?.getAttribute('href');
  const number = href?.match(/^tel:(?:\+?1)?([2-9]\d{2}[2-9]\d{6})$/)?.[1];
  // Google sets both the text and the dial link. The two must describe the same number.
  const displayed = target?.textContent?.trim();
  const displayDigits = displayed?.match(/^(?:\+?1[ .-]?)?(?:\((\d{3})\)|(\d{3}))[ .-]?(\d{3})[ .-]?(\d{4})$/);
  if (!number || !displayDigits) return PHONE_E164;
  const [, parenthesizedArea, area, exchange, subscriber] = displayDigits;
  return number === (parenthesizedArea ?? area) + exchange + subscriber ? '+1' + number : PHONE_E164;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const target = document.getElementById(targetId);
  if (target && !observer) {
    observer = new MutationObserver(() => listeners.forEach(notify => notify()));
    observer.observe(target, {
      attributeFilter: ['href'],
      characterData: true,
      childList: true,
      subtree: true,
    });
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      observer?.disconnect();
      observer = undefined;
    }
  };
}

function usePhoneNumber() {
  // Even when GTM has already responded, React first hydrates the business number.
  return useSyncExternalStore(subscribe, getForwardingNumber, getBusinessNumber);
}

function formatNumber(match: RegExpMatchArray, digits: string) {
  const [, country = '', originalArea, space, separator] = match;
  const area = digits.slice(0, 3);
  const first = country + (originalArea.startsWith('(') ? '(' + area + ')' : area);
  return [first, space + digits.slice(3, 6) + separator + digits.slice(6)];
}

export function PhoneText({ children = PHONE }: { children?: string }) {
  const digits = usePhoneNumber().slice(-10);
  const parts: string[] = [];
  let offset = 0;
  for (const match of children.matchAll(businessNumber)) {
    const index = match.index;
    parts.push(children.slice(offset, index), ...formatNumber(match, digits));
    offset = index + match[0].length;
  }
  if (offset === 0) return children;
  parts.push(children.slice(offset));
  // Adjacent React text nodes preserve copy, spacing and accessible text. GTM's
  // native replacement searches one text node at a time, so it only sees the target.
  return parts;
}

export function BusinessCallLink({ 'aria-label': label, title, ...props }: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const number = usePhoneNumber();
  const updateLabel = (text?: string) => number.slice(-10) === businessDigits ? text : text?.replace(
    businessNumber, (...match) => formatNumber(match, number.slice(-10)).join(''),
  );
  return <a {...props} href={'tel:' + number} aria-label={updateLabel(label)} title={updateLabel(title)} />;
}
