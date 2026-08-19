import ImpactStats from "@/components/ImpactStats";

export default function Hero() {
  return (
    <section className="flex flex-col justify-center pb-3 lg:pb-4">
      <img
        className="w-full aspect-[3089/1356] object-cover"
        alt="ASAD — Amar Somoy, Amar Desh. Together We Can Change."
        src="/hero-banner.jpg"
      />
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="pt-3">
          <ImpactStats />
        </div>
      </div>
    </section>
  );
}
