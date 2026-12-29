/* Ads are OFF. To turn them on after AdSense approves the site:
   1. put your publisher id here, for example 'ca-pub-1234567890123456'
   2. create /ads.txt with:  google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
   3. update privacy.html (its "ads" paragraph). */
const ADSENSE_CLIENT = '';
if (ADSENSE_CLIENT) {
  const s = document.createElement('script');
  s.async = true; s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADSENSE_CLIENT;
  document.head.append(s);
}
