import BangladeshMap from "@/components/BangladeshMap";

export default function About() {
  return (
    <section id="about" className="py-6 md:py-8 bg-surface-container-low scroll-mt-[104px]">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-6 md:mb-8">
          <div className="relative grid grid-cols-2 gap-3 md:gap-4 max-w-[320px] md:max-w-[480px] mx-auto lg:mx-0">
            <div className="flex flex-col gap-3 md:gap-4 pt-8 md:pt-10">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJYYBxcUuvs_UafXjWaCuAOcJ2mi3d63-n3_qW0a9NymcxTyMAI_uw3i3Fl0WitIJ3bZa5Oc1jFQbNb5mHf73LOAh2CYK_KQ6Jk8Jv7X7ZhKQIri0ABsYlPLpmTBv9J08l17muMq0gAgI5eYt4_XhHHZ2xei9B_R-1uCXNEkWnTH8U63b-1guExGPiAr1Lt6aq5KKvzJFlhFXedJF5ciVSNWn_nRNigvigh4Cejxl3jQGEFc3o9wyU"
                alt="ASAD Blood Bank drive"
                className="w-full aspect-[5/4] object-cover rounded-2xl shadow-md animate-float"
                style={{ animationDelay: "0s" }}
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO_OJn1tgaU68KfIC2XTAC_4J4E9iIGv0tQUI8FOLr_PaQts9WuncrUosKrhb8aGIUjlkslzBWyD22kx17POqoOyAuDVWP3QFr4-QbG-ff7pT-muijvsSR1pxBqagMPZY4jg_qIVQcVs3o8Fb906cE-Q-f27KEecCvCod60DCtSC1kxrbdX6hTKJl_JEVYKFx6FgtiVKk9kzjHZWsffoRWpzxts9zBhtphKTb5-E0t5xWAhD8QP29z"
                alt="ASAD Charity distribution"
                className="w-full aspect-[5/4] object-cover rounded-2xl shadow-md animate-float"
                style={{ animationDelay: "1s" }}
              />
            </div>
            <div className="flex flex-col gap-3 md:gap-4">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW1AINKrEwyfXxaUDFoKnacANkcmiRYRk4rRg7w5yTHzzZ4T9Tn6Z4Xn-cqbvji-cZmGheB9RtrBHVCtcEuS9RqbFDqHqjZZBv1DaFwDJ0Baw2b1TU992Z4wERz1uDr_JQd4fcEknpca3kBy4hSt8-rW8Y8QndZP8CX7Mh6bLSAbQlplrUH4XdUF56BICDnD_1pylti0bimiRsM2wkEqq7f5EPWkCNntTwo4r3YhPJfTUHlEP77fmf"
                alt="ASAD Nature & Environment project"
                className="w-full aspect-[5/4] object-cover rounded-2xl shadow-md animate-float"
                style={{ animationDelay: "1.5s" }}
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbVDuk39rr7jKwsCWhOsj0uc5xzxcTVqeiaQ3PXufQ1fdIfJubIODVvjKP7gRarMaVYf1YL8Uvb9F86kPLBRHd65pmO_YYypFTQMkZxIVfvgadZXKZcsPdJYFQG7ZNFS3tIRxZjxS5pZuLUqgwzZq-55dxrexr70Gh9mnwX0bAa6Qe6iwssvpQdJol19skU2KkC3QhX2McqehsPFnYSgMF1aiAocO3048UN45CNwG7nJKcc6W_uniC"
                alt="ASAD Education session"
                className="w-full aspect-[5/4] object-cover rounded-2xl shadow-md animate-float"
                style={{ animationDelay: "0.5s" }}
              />
            </div>
            <div className="absolute -top-2 left-4 md:left-6 flex items-center gap-2 bg-surface shadow-lg rounded-DEFAULT pl-2 pr-3 py-1.5 border border-outline-variant/30">
              <span className="font-headline-md text-[13px] font-bold text-primary">1,400+</span>
              <span className="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-wide leading-tight">
                Active
                <br />
                Volunteers
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">About ASAD</span>
            <h2 className="font-headline-lg text-[26px] md:text-[36px] font-bold text-primary mt-3 leading-tight">
              Every Young Person Has The Potential To Create Change
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">
              ASAD exists to turn that potential into action—by creating opportunities to learn, volunteer, lead and make a meaningful impact.
            </p>
            <div className="mt-6 inline-flex items-center gap-3 bg-secondary/15 border border-secondary/30 rounded-DEFAULT px-5 py-3 w-fit">
              <span className="font-headline-md text-[22px] font-bold text-secondary">120K+</span>
              <span className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-wide">Lives Impacted</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="max-w-2xl flex flex-col gap-2">
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-headline-lg text-[22px] md:text-[26px] font-bold text-primary">Our Vision</h3>
                <p className="font-body-md text-[15px] md:text-[16px] text-on-surface-variant mt-2">
                  To build a generation of responsible, skilled and compassionate young leaders who shape a better Bangladesh.
                </p>
              </div>
              <div>
                <h3 className="font-headline-lg text-[22px] md:text-[26px] font-bold text-primary">Our Mission</h3>
                <p className="font-body-md text-[15px] md:text-[16px] text-on-surface-variant mt-2">
                  We create opportunities for young people to learn, volunteer, lead and turn their ideas into real-world impact.
                </p>
              </div>
            </div>
            <a
              className="font-label-caps text-label-caps text-primary flex items-center gap-2 hover:gap-4 transition-all duration-300 w-fit"
              href="#"
            >
              Learn More About ASAD
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
          <div className="mt-6 lg:mt-0">
            <BangladeshMap />
          </div>
        </div>
      </div>
    </section>
  );
}
