import { useState } from 'react';

const assetPathPrefix = '/assets';
const assets = {
  hero: '/images/aricee-hero-spread.png',
  logo: `${assetPathPrefix}/871e2.png`,
  swiggy: `${assetPathPrefix}/82743.png`,
  zomato: `${assetPathPrefix}/71ade.png`,
  ownly: `${assetPathPrefix}/4b226.png`,
  takeaway: `${assetPathPrefix}/28722.png`,
  mask: `${assetPathPrefix}/72686.svg`,
  zomatoMask: `${assetPathPrefix}/ce4a6.svg`,
  star: `${assetPathPrefix}/9984f.svg`,
  arrow: `${assetPathPrefix}/f0d8f.svg`,
  redArrow: `${assetPathPrefix}/bfa87.svg`,
  takeawayArrow: `${assetPathPrefix}/5fb42.svg`,
  rule: `${assetPathPrefix}/79e74.svg`,
};
const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#642714] focus-visible:ring-offset-4 focus-visible:ring-offset-[#fdc401]';
const platforms = [
  { name: 'TAKEAWAY', label: 'ORDER with ARICEE', image: assets.takeaway, arrow: assets.takeawayArrow, color: 'border border-[#642714] text-[#642714]', badge: '', href: '/takeaway', offset: '-left-2 -top-[7px] h-[78px] w-[78px]', mask: assets.mask },
  { name: 'Swiggy', label: 'ORDER ON', image: assets.swiggy, arrow: assets.arrow, color: 'bg-[#c64c01] text-white', badge: 'bg-[#ab3e0a]', rating: '4.6', offer: '50% OFF upto 100', href: 'https://www.swiggy.com/direct/brand/756174?source=swiggy-direct&subSource=google', offset: '-left-2 -top-[7px] h-[78px] w-[78px]', mask: assets.mask },
  { name: 'Zomato', label: 'ORDER ON', image: assets.zomato, arrow: assets.redArrow, color: 'bg-[#cc202e] text-white', badge: 'bg-[#a41d28]', rating: '4.7', offer: '150 OFF above 499', href: 'https://link.zomato.com/xqzv/rshare?id=1203152813056328d', offset: '-left-[10px] -top-[10px] h-[84px] w-[84px]', mask: assets.zomatoMask },
  { name: 'Ownly', label: 'ORDER ON', image: assets.ownly, arrow: assets.arrow, color: 'bg-[#ed176f] text-white', badge: 'bg-[#9f255d]', rating: '4.5', offer: 'Our best Prices', href: 'https://ownly.food/app/brand/BR416963', offset: '-left-px top-0 h-16 w-16', mask: assets.mask },
];
const widthAxis = { fontVariationSettings: '"wdth" 100' };
const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/aricee_theindiankitchen/' },
  { name: 'YouTube', href: 'https://youtube.com/@aricee_theindiankitchen?si=Fzbwd__gcXrbP527' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/showcase/aricee/about/' },
  { name: 'Facebook', href: 'https://www.facebook.com/people/Aricee/61597086302946/' },
];

function SocialIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className="h-6 w-6 shrink-0" aria-hidden="true">
    {name === 'Instagram' && <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm5.5-3.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z" />}
    {name === 'YouTube' && <path d="M5 4h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm5 4v8l6-4-6-4Z" />}
    {name === 'LinkedIn' && <path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm2 8v8h2.5v-8H6Zm1.25-4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM11 10v8h2.5v-4.4c0-2 2.5-2 2.5 0V18h2.5v-5.2c0-3.1-3.4-3.8-5-1.8v-1H11Z" />}
    {name === 'Facebook' && <path d="M12 1a11 11 0 1 0 0 22h-1.7v-8H7.7v-3h2.6V9.7c0-2.7 1.6-4.2 4-4.2 1.2 0 2.4.2 2.4.2v2.6h-1.4c-1.3 0-1.7.8-1.7 1.6V12h3l-.5 3h-2.5v7.9A11 11 0 0 0 12 1Z" />}
  </svg>;
}

function FooterOrderIcon({ platform }: { platform: typeof platforms[number] }) {
  return <span className="relative h-5 w-5 shrink-0" aria-hidden="true">
    <span className="absolute left-0 top-0 h-16 w-[63px] origin-top-left scale-[.3125]"
      style={{ maskImage: `url("${platform.mask}")`, maskSize: '63px 64px', maskRepeat: 'no-repeat' }}>
      <DesignImage src={platform.image} alt="" className={`absolute max-w-none object-cover ${platform.offset}`} />
    </span>
  </span>;
}

function DesignImage({ src, alt, className = '', priority = false }: {
  src: string; alt: string; className?: string; priority?: boolean;
}) {
  const [error, setError] = useState(false);
  if (error) return <svg viewBox="0 0 80 60" role="img" aria-label={alt || 'Image unavailable'} className={`shrink-0 ${className}`}>
    <rect width="80" height="60" rx="8" fill="#ffe094" />
    <path d="M15 27h50C62 45 51 50 40 50S18 45 15 27Zm15-16v10m10-14v14m10-10v10" fill="none" stroke="#642714" strokeWidth="2" />
  </svg>;
  return <img src={src} alt={alt} className={className} onError={() => setError(true)} fetchPriority={priority ? 'high' : undefined} />;
}

function OrderCard({ platform }: { platform: typeof platforms[number] }) {
  const takeaway = platform.name === 'TAKEAWAY';
  return <a
    href={platform.href}
    target={takeaway ? undefined : '_blank'}
    rel={takeaway ? undefined : 'noopener noreferrer'}
    aria-label={takeaway ? 'Choose a takeaway location' : `Order on ${platform.name}, opens in a new tab`}
    className={`${focus} ${platform.color} group relative flex min-h-[150px] min-w-0 items-start gap-2 rounded-[16px] p-3 transition-transform hover:-translate-y-1 motion-reduce:transform-none md:min-h-[134px] md:items-center md:gap-3 md:rounded-[20px] md:p-[10px]`}
  >
    <span className="absolute left-3 top-3 h-8 w-8 md:static md:h-16 md:w-[63px] md:shrink-0">
      <span
      className="relative block h-16 w-[63px] origin-top-left scale-50 md:scale-100"
      style={{ maskImage: `url("${platform.mask}")`, maskSize: '63px 64px', maskRepeat: 'no-repeat' }}
    >
      <DesignImage src={platform.image} alt="" className={`absolute max-w-none object-cover ${platform.offset}`} />
      </span>
    </span>
    <span className="flex min-w-0 flex-1 flex-col gap-px pt-9 md:pt-0" style={widthAxis}>
      <span className="font-open-semibold flex min-h-[23px] items-center text-xs font-semibold">{platform.label}</span>
      <span className="font-open-bold flex min-h-[26px] items-center text-lg font-bold leading-7 md:min-h-[30px] md:text-2xl md:leading-[33px]">{platform.name}</span>
      {takeaway
        ? <><span className="font-open-semibold py-1 text-sm font-semibold md:hidden">2 pickup locations</span><span className="font-open-semibold hidden py-1 text-sm font-semibold leading-[19px] md:block">• Electronic City Ph. 1<br />• Harlur</span></>
        : <>
          <span className="font-open-regular hidden py-0.5 text-sm font-normal leading-5 md:block">{platform.offer}</span>
          <span className={`${platform.badge} mt-0.5 inline-flex w-fit items-center gap-0.5 rounded-[5px] px-[7px]`}>
            <DesignImage src={assets.star} alt="" className="h-[14.4721px] w-[15.2169px] shrink-0" />
            <span className="font-open-semibold flex h-[23px] items-center text-xs font-semibold">{platform.rating} Rating</span>
          </span>
        </>}
    </span>
    <span className="absolute right-1 top-1 flex h-11 w-[43px] shrink-0 items-center justify-center md:static">
      <DesignImage src={platform.arrow} alt="" className="h-11 w-[43px] shrink-0" />
    </span>
  </a>;
}

function Footer() {
  return <footer className="border-t border-[#642714]/30 px-6 pb-7 pt-12 text-[#642714] sm:px-10 lg:px-[6%]">
    <div className="mx-auto max-w-[1332px]">
      <div className="grid gap-10 pb-10 md:grid-cols-2 xl:grid-cols-[1.3fr_1.2fr_.8fr_.8fr]">
        <div>
          <a href="#" aria-label="Aricee home" className={`${focus} inline-flex min-h-11 items-center`}>
            <DesignImage src={assets.logo} alt="Aricee" className="h-auto w-40" />
          </a>
          <p className="font-afacad-medium mt-5 max-w-xs text-2xl font-medium leading-7">Traditionally Nutritious,<br />Deliciously Modern.</p>
          <nav aria-label="Social media" className="mt-3 flex gap-1">
            {socialLinks.map(social => <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Aricee on ${social.name}, opens in a new tab`}
              className={`${focus} inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-[#642714]/10`}
            ><SocialIcon name={social.name} /></a>)}
          </nav>
        </div>
        <div id="locations" className="scroll-mt-8">
          <h2 className="font-open-bold mb-4 text-sm font-bold">PICK UP YOUR NEXT GOOD MEAL</h2>
          <div className="flex flex-col items-start gap-1">
            {['Electronic City Phase 1', 'Harlur'].map(location =>
              <a key={location} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Aricee ${location} Bengaluru`)}`} target="_blank" rel="noopener noreferrer" className={`${focus} flex min-h-11 items-center gap-4 text-sm underline-offset-4 hover:underline`}>
                {location}
              </a>)}
          </div>
        </div>
        <div>
          <h2 className="font-open-bold mb-4 text-sm font-bold">ORDER ONLINE</h2>
          <div className="flex flex-col items-start gap-1">
            {platforms.slice(1).map(platform => <a key={platform.name} href={platform.href} target="_blank" rel="noopener noreferrer" className={`${focus} flex min-h-11 items-center gap-3 text-sm underline-offset-4 hover:underline`}><FooterOrderIcon platform={platform} />{platform.name}</a>)}
          </div>
        </div>
        <nav aria-labelledby="footer-legal">
          <h2 id="footer-legal" className="font-open-bold mb-4 text-sm font-bold">LEGAL</h2>
          <div className="flex flex-col items-start gap-1">
            {['Terms and Conditions', 'Privacy Policy'].map(label => <a key={label} href="https://takeaway.aricee.in/policies.html#delivery" className={`${focus} flex min-h-11 items-center text-sm underline-offset-4 hover:underline`}>{label}</a>)}
          </div>
        </nav>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-t border-[#642714]/25 pt-6 text-xs">
        <p>© {new Date().getFullYear()} Aricee. All rights reserved.</p>
        <p>Offer might be updated on the platform.</p>
      </div>
    </div>
  </footer>;
}

export default function App() {
  return <div className="min-h-screen overflow-x-hidden bg-[#fdc401] font-sans text-[#642714] selection:bg-[#642714] selection:text-[#fdc401]">
    <main id="top" className="relative mx-auto min-h-[min(900px,100svh)] max-w-[1512px] px-6 pb-16 sm:px-10 lg:px-[6%] lg:pb-24">
      <div className="relative">
      <div className="pointer-events-none absolute -right-10 top-0 hidden w-[calc(49%+40px)] md:bottom-[-28px] md:block lg:bottom-[-24px] lg:right-0 lg:w-[56%]">
        <DesignImage src={assets.hero} alt="Aricee rice bowls, nourishing sides, and bottled drinks" className="h-full w-full object-contain object-right-top" priority />
      </div>
      <header className="relative z-10 flex items-center py-3 md:py-9 lg:py-[60px]">
        <a href="#top" className={`${focus} flex min-h-11 items-center`} aria-label="Aricee home">
          <DesignImage src={assets.logo} alt="Aricee" className="h-auto w-[125px] md:w-[160px] lg:w-[192px]" priority />
        </a>
      </header>
      <section aria-labelledby="hero-heading" className="relative z-10 pb-3 pt-1 md:pb-7 md:pt-3 lg:pt-4">
        <p className="font-afacad-bold mb-2 text-sm font-bold uppercase leading-5 md:mb-3 md:text-lg md:leading-7 lg:text-2xl">A taste of tradition. A fresh perspective.</p>
        <h1 id="hero-heading" className="font-heading max-w-[720px] text-[clamp(32px,8.5vw,44px)] font-normal leading-[1.12] md:text-[clamp(45px,4.77vw,72px)] md:leading-[1.2]">
          Traditionally<br />Nutritious,<br />
          <span className="font-script text-white [text-shadow:0_2px_2px_#642714]">Deliciously</span> Modern
        </h1>
      </section>
      </div>
      <section id="order" aria-labelledby="order-heading" className="relative z-10 mt-3 scroll-mt-8 lg:mt-2">
        <div className="mb-3 flex items-center gap-6 overflow-hidden md:mb-4">
          <h2 id="order-heading" className="font-afacad-medium shrink-0 text-xl font-medium md:text-2xl md:leading-8">Your next good meal starts here</h2>
          <DesignImage src={assets.rule} alt="" className="h-px w-[1010px] max-w-none shrink-0" />
        </div>
        <div className="grid grid-cols-2 gap-2.5 md:gap-[15px] xl:grid-cols-4">
          {platforms.map(platform => <OrderCard key={platform.name} platform={platform} />)}
        </div>
      </section>
      <div className="-mx-6 mt-4 md:hidden">
        <DesignImage src={assets.hero} alt="Aricee rice bowls, sides, and bottled drinks" className="h-auto w-full" priority />
      </div>
    </main>
    <Footer />
  </div>;
}
