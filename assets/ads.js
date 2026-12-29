/* Google AdSense for this site. Set ADSENSE_CLIENT to '' to turn the ads off. */
const ADSENSE_CLIENT = 'ca-pub-3490142324349944';
if (ADSENSE_CLIENT) {
  const s = document.createElement('script');
  s.async = true; s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADSENSE_CLIENT;
  document.head.append(s);
}
