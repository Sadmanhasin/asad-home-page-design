export default function VoiceOfMovement() {
  return (
    <section className="py-16 md:py-20 bg-surface px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 flex flex-col gap-5">
            <div className="mb-1">
              <h2 className="font-headline-lg text-headline-lg text-primary">Voice of the Movement</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">The people who make ASAD what it is.</p>
            </div>
            <span className="material-symbols-outlined text-secondary text-[48px] opacity-20">format_quote</span>
            <p className="font-headline-md text-[28px] leading-tight text-primary italic">
              &quot;I joined ASAD to contribute. Along the way, I discovered leadership, confidence and a community I genuinely belong to.&quot;
            </p>
            <div className="mt-2">
              <p className="font-body-md font-bold text-on-surface">Anjali Das</p>
              <p className="font-body-md text-on-surface-variant text-[14px]">Volunteer, University of Dhaka</p>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-[340px] md:h-[400px] w-full max-w-md mx-auto lg:ml-auto">
            <div className="absolute inset-0 bg-primary/10 rounded-xl transform -rotate-3 scale-105"></div>
            <img
              alt="Voice of the movement testimonial"
              className="w-full h-full object-cover rounded-xl relative z-10 shadow-md"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQtxh9co4L21h6gA2EHgZ768lQZInayQKnf7D6PlLewJAQLFOtwNCoLU5a0e9J6Ss7FS8VsbdUt_MR-ydbZ6uDgRg635G6KEPFje7ckYjNWWUiU9gsGMmXBOiMA31qwTN0O1TbCpnKAkUnSk5nmBUBxw5lJ_6Jrx_zfxu_L-VxGkgWVLIC5kl21m3vGkz3YeGbhuCKQXULNpfVhCZNlW9nrIF2bDFn6IJwRMGeVwqoVmkE-QlUHc8X"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
