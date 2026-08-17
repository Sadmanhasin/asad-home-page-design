export default function Sectors() {
  return (
    <section className="py-16 md:py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Find where you belong.</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Different interests. One movement.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[220px]">
        {/* Sector 1: Large */}
        <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-DEFAULT bg-surface-container-high cursor-pointer">
          <img
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="A lush, expansive photograph of volunteers planting saplings in a Bangladeshi forest."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW1AINKrEwyfXxaUDFoKnacANkcmiRYRk4rRg7w5yTHzzZ4T9Tn6Z4Xn-cqbvji-cZmGheB9RtrBHVCtcEuS9RqbFDqHqjZZBv1DaFwDJ0Baw2b1TU992Z4wERz1uDr_JQd4fcEknpca3kBy4hSt8-rW8Y8QndZP8CX7Mh6bLSAbQlplrUH4XdUF56BICDnD_1pylti0bimiRsM2wkEqq7f5EPWkCNntTwo4r3YhPJfTUHlEP77fmf"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <h3 className="font-headline-md text-on-primary">Nature &amp; Environment</h3>
            <p className="font-body-md text-surface-variant mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
              Restoring ecosystems and promoting sustainability.
            </p>
          </div>
        </div>
        {/* Sector 2 */}
        <div className="group relative overflow-hidden rounded-DEFAULT bg-primary cursor-pointer flex items-center justify-center p-6 hover:bg-primary-container transition-colors duration-300">
          <div className="flex flex-col items-center text-center z-10 text-on-primary">
            <span className="material-symbols-outlined text-[48px] mb-4">menu_book</span>
            <h3 className="font-headline-md text-[20px] leading-tight">Education</h3>
          </div>
        </div>
        {/* Sector 3 */}
        <div className="group relative overflow-hidden rounded-DEFAULT bg-surface-container-high cursor-pointer">
          <img
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="A close-up, impactful image of a blood donation drive."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJYYBxcUuvs_UafXjWaCuAOcJ2mi3d63-n3_qW0a9NymcxTyMAI_uw3i3Fl0WitIJ3bZa5Oc1jFQbNb5mHf73LOAh2CYK_KQ6Jk8Jv7X7ZhKQIri0ABsYlPLpmTBv9J08l17muMq0gAgI5eYt4_XhHHZ2xei9B_R-1uCXNEkWnTH8U63b-1guExGPiAr1Lt6aq5KKvzJFlhFXedJF5ciVSNWn_nRNigvigh4Cejxl3jQGEFc3o9wyU"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <h3 className="font-headline-md text-[20px] text-on-primary">Blood Bank</h3>
          </div>
        </div>
        {/* Sector 4 */}
        <div className="md:col-span-2 group relative overflow-hidden rounded-DEFAULT bg-surface-container-high cursor-pointer">
          <img
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale hover:grayscale-0"
            alt="A wide-angle shot of a large-scale relief distribution event in a rural village."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO_OJn1tgaU68KfIC2XTAC_4J4E9iIGv0tQUI8FOLr_PaQts9WuncrUosKrhb8aGIUjlkslzBWyD22kx17POqoOyAuDVWP3QFr4-QbG-ff7pT-muijvsSR1pxBqagMPZY4jg_qIVQcVs3o8Fb906cE-Q-f27KEecCvCod60DCtSC1kxrbdX6hTKJl_JEVYKFx6FgtiVKk9kzjHZWsffoRWpzxts9zBhtphKTb5-E0t5xWAhD8QP29z"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <h3 className="font-headline-md text-[24px] text-on-primary">Charity &amp; Relief</h3>
          </div>
        </div>
        {/* Sector 5 */}
        <div className="group relative overflow-hidden rounded-DEFAULT bg-surface-variant cursor-pointer p-6 hover:bg-surface-dim transition-colors duration-300 flex flex-col justify-end border border-outline-variant/30">
          <span className="material-symbols-outlined text-[32px] text-primary mb-auto">sports_soccer</span>
          <h3 className="font-headline-md text-[20px] text-primary">ASAD Sports Club</h3>
        </div>
        {/* Sector 6 */}
        <div className="group relative overflow-hidden rounded-DEFAULT bg-surface-variant cursor-pointer p-6 hover:bg-surface-dim transition-colors duration-300 flex flex-col justify-end border border-outline-variant/30">
          <span className="material-symbols-outlined text-[32px] text-primary mb-auto">photo_camera</span>
          <h3 className="font-headline-md text-[20px] text-primary">Photography</h3>
        </div>
      </div>
    </section>
  );
}
