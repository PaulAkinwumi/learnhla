const partners = [
  `${import.meta.env.BASE_URL}partners/cambridge uni.jpeg`,
  `${import.meta.env.BASE_URL}partners/deliveryasso.png`,
  `${import.meta.env.BASE_URL}partners/Duke-University-Logo.png`,
  `${import.meta.env.BASE_URL}partners/EPIC-ADRAP-PART.jpg`,
  `${import.meta.env.BASE_URL}partners/habiba consulting.jpeg`,
  `${import.meta.env.BASE_URL}partners/hfn.png`,
  `${import.meta.env.BASE_URL}partners/IHI.webp`,
  `${import.meta.env.BASE_URL}partners/lagosbs.jpeg`,
  `${import.meta.env.BASE_URL}partners/mDoclogo.jpeg`,
  `${import.meta.env.BASE_URL}partners/Nimsa.jpeg`,
  `${import.meta.env.BASE_URL}partners/PSHAN-Logo.png`,
  `${import.meta.env.BASE_URL}partners/USAID-Identity-2048x613.png`,
];

export default function ProofBar() {
  return (
    <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-8 overflow-hidden relative flex items-center">
      <div className="w-full px-margin-mobile md:px-margin-desktop flex items-center">
        <span className="font-label-bold text-label-bold text-outline uppercase tracking-widest mr-12 whitespace-nowrap hidden md:block">
          Trusted Partners
        </span>
        <div className="overflow-hidden mask-image-gradient flex-1">
          <div className="partner-scroll-track items-center gap-14 py-4">
            {[...partners, ...partners].map((partner, i) => (
              <img
                key={`${partner}-${i}`}
                src={partner}
                alt={`Partner logo ${(i % partners.length) + 1}`}
                className="h-10 md:h-12 w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
