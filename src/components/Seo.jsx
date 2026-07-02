import { useEffect } from 'react';

const SITE_NAME = 'Vidya Overseas';
const DEFAULT_DESC =
  'Vidya Overseas — study abroad consultants in Hyderabad. Free counselling, university selection, applications, education loans, and visa assistance for USA, UK, Canada, Australia and more.';

/**
 * Lightweight, dependency-free SEO helper for this SPA.
 * Sets the document <title> plus the standard description and
 * Open Graph / Twitter meta tags whenever a page mounts.
 *
 * Usage: <Seo title="About Us" description="..." />
 */
const setMeta = (selectorAttr, attrName, attrValue, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${selectorAttr}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const Seo = ({
  title,
  description = DEFAULT_DESC,
  image = '/images/home/home.png',
}) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Study Abroad Consultants in Hyderabad`;
    document.title = fullTitle;

    setMeta('name', 'name', 'description', description);

    // Open Graph
    setMeta('property', 'property', 'og:title', fullTitle);
    setMeta('property', 'property', 'og:description', description);
    setMeta('property', 'property', 'og:type', 'website');
    setMeta('property', 'property', 'og:site_name', SITE_NAME);
    setMeta('property', 'property', 'og:image', image);
    setMeta('property', 'property', 'og:url', window.location.href);

    // Twitter
    setMeta('name', 'name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'name', 'twitter:title', fullTitle);
    setMeta('name', 'name', 'twitter:description', description);
    setMeta('name', 'name', 'twitter:image', image);
  }, [title, description, image]);

  return null;
};

export default Seo;
