"use client";

import { useEffect, useState } from "react";

const sectors = [
  {
    name: "Photography",
    description: "Capture the people, projects and stories behind the movement.",
    // TODO: no real Photography-sector photo available yet
    image: null,
  },
  {
    name: "Blood Bank",
    description: "Organizing donation drives and matching donors in emergencies.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJYYBxcUuvs_UafXjWaCuAOcJ2mi3d63-n3_qW0a9NymcxTyMAI_uw3i3Fl0WitIJ3bZa5Oc1jFQbNb5mHf73LOAh2CYK_KQ6Jk8Jv7X7ZhKQIri0ABsYlPLpmTBv9J08l17muMq0gAgI5eYt4_XhHHZ2xei9B_R-1uCXNEkWnTH8U63b-1guExGPiAr1Lt6aq5KKvzJFlhFXedJF5ciVSNWn_nRNigvigh4Cejxl3jQGEFc3o9wyU",
  },
  {
    name: "Nature & Environment",
    description: "Restoring ecosystems and promoting sustainability.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCW1AINKrEwyfXxaUDFoKnacANkcmiRYRk4rRg7w5yTHzzZ4T9Tn6Z4Xn-cqbvji-cZmGheB9RtrBHVCtcEuS9RqbFDqHqjZZBv1DaFwDJ0Baw2b1TU992Z4wERz1uDr_JQd4fcEknpca3kBy4hSt8-rW8Y8QndZP8CX7Mh6bLSAbQlplrUH4XdUF56BICDnD_1pylti0bimiRsM2wkEqq7f5EPWkCNntTwo4r3YhPJfTUHlEP77fmf",
  },
  {
    name: "Education",
    description: "Free learning & skill-development sessions for young learners.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBbVDuk39rr7jKwsCWhOsj0uc5xzxcTVqeiaQ3PXufQ1fdIfJubIODVvjKP7gRarMaVYf1YL8Uvb9F86kPLBRHd65pmO_YYypFTQMkZxIVfvgadZXKZcsPdJYFQG7ZNFS3tIRxZjxS5pZuLUqgwzZq-55dxrexr70Gh9mnwX0bAa6Qe6iwssvpQdJol19skU2KkC3QhX2McqehsPFnYSgMF1aiAocO3048UN45CNwG7nJKcc6W_uniC",
  },
  {
    name: "Charity",
    description: "Distributing relief, food and essentials to families in need.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDO_OJn1tgaU68KfIC2XTAC_4J4E9iIGv0tQUI8FOLr_PaQts9WuncrUosKrhb8aGIUjlkslzBWyD22kx17POqoOyAuDVWP3QFr4-QbG-ff7pT-muijvsSR1pxBqagMPZY4jg_qIVQcVs3o8Fb906cE-Q-f27KEecCvCod60DCtSC1kxrbdX6hTKJl_JEVYKFx6FgtiVKk9kzjHZWsffoRWpzxts9zBhtphKTb5-E0t5xWAhD8QP29z",
  },
  {
    name: "Medical",
    description: "Support healthcare-related initiatives and community-focused activities.",
    // TODO: no real Medical-sector photo available yet
    image: null,
  },
  {
    name: "Cultural Sector",
    description: "Celebrating heritage through festivals, performances and cultural events.",
    // TODO: no real Cultural-sector photo available yet
    image: null,
  },
  {
    name: "English Language Club",
    description: "Practice sessions and public speaking to build English communication skills.",
    // TODO: no real English Language Club photo available yet
    image: null,
  },
  {
    name: "Memers Club",
    description: "Creative, light-hearted content that keeps the community engaged online.",
    // TODO: no real Memers Club photo available yet
    image: null,
  },
];

const AUTO_ADVANCE_MS = 3500;
const MAX_VISIBLE_OFFSET = 2;

function mod(n, m) {
  return ((n % m) + m) % m;
}

export default function Sectors() {
  const [index, setIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (isHovering) return undefined;
    const id = setInterval(() => {
      setIndex((i) => mod(i + 1, sectors.length));
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [isHovering]);

  const goTo = (i) => setIndex(mod(i, sectors.length));

  return (
    <section id="sectors" className="py-10 md:py-14 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto scroll-mt-[104px]">
      <div className="mb-10">
        <h2 className="font-headline-lg text-[26px] md:text-[32px] font-bold text-primary text-center">Find where you belong.</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 text-center">Different interests. One movement.</p>
      </div>

      <div
        className="relative h-[340px] sm:h-[380px] md:h-[440px] flex items-center justify-center overflow-hidden"
        style={{ perspective: "1400px" }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {sectors.map((sector, i) => {
          let offset = i - index;
          if (offset > sectors.length / 2) offset -= sectors.length;
          if (offset < -sectors.length / 2) offset += sectors.length;

          const abs = Math.abs(offset);
          if (abs > MAX_VISIBLE_OFFSET) return null;

          const isCenter = offset === 0;
          const translateX = offset * 175;
          const rotateY = offset * -25;
          const scale = isCenter ? 1 : 1 - abs * 0.1;
          const opacity = isCenter ? 1 : 1 - abs * 0.22;
          const zIndex = 10 - abs;

          return (
            <div
              key={sector.name}
              onClick={() => goTo(i)}
              className={`absolute w-[210px] sm:w-[240px] md:w-[280px] h-[300px] sm:h-[340px] md:h-[400px] flex flex-col bg-white border border-[#ffd5d3] rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all duration-500 ease-out ${
                abs === MAX_VISIBLE_OFFSET ? "hidden md:flex" : ""
              }`}
              style={{
                transform: `translateX(${translateX}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
              }}
            >
              <div className="relative h-[45%] w-full shrink-0 bg-surface-container-low">
                {sector.image ? (
                  <img
                    src={sector.image}
                    alt={sector.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center border-b-2 border-dashed border-outline-variant/50">
                    <span className="material-symbols-outlined text-on-surface-variant/30 text-[32px]">image</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center text-center flex-1 p-4 md:p-5">
                <h3 className="font-headline-md text-[14px] md:text-[16px] text-on-surface mb-2">{sector.name}</h3>
                <p className="font-body-md text-[12px] md:text-[13px] text-on-surface-variant">{sector.description}</p>
                {isCenter && (
                  <a
                    href="#"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-auto pt-3 font-label-caps text-label-caps text-primary hover:text-primary-container transition-colors duration-200"
                  >
                    Learn More
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2 mt-6">
        {sectors.map((sector, i) => (
          <button
            key={sector.name}
            onClick={() => goTo(i)}
            aria-label={`Go to ${sector.name}`}
            className={`rounded-full transition-all duration-300 ${
              i === index ? "w-2.5 h-2.5 bg-primary" : "w-2 h-2 bg-outline-variant"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
