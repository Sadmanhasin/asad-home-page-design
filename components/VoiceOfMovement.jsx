"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "I joined ASAD to contribute. Along the way, I discovered leadership, confidence and a community I genuinely belong to.",
    name: "Anjali Das",
    institution: "Volunteer, University of Dhaka",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQtxh9co4L21h6gA2EHgZ768lQZInayQKnf7D6PlLewJAQLFOtwNCoLU5a0e9J6Ss7FS8VsbdUt_MR-ydbZ6uDgRg635G6KEPFje7ckYjNWWUiU9gsGMmXBOiMA31qwTN0O1TbCpnKAkUnSk5nmBUBxw5lJ_6Jrx_zfxu_L-VxGkgWVLIC5kl21m3vGkz3YeGbhuCKQXULNpfVhCZNlW9nrIF2bDFn6IJwRMGeVwqoVmkE-QlUHc8X",
  },
  // DUMMY placeholder — replace with a real second volunteer's photo, quote, name and institution.
  {
    quote: "Volunteering here pushed me to take on responsibilities I never thought I could handle. It's changed how I see myself.",
    name: "Rahim Uddin",
    institution: "Volunteer, Dhaka University of Engineering & Technology",
    image: "https://ui-avatars.com/api/?name=Rahim+Uddin&background=004d34&color=fff&size=400&bold=true",
  },
  // DUMMY placeholder — replace with a real third volunteer's photo, quote, name and institution.
  {
    quote: "I started with one event and stayed for the people. This movement feels like a second home now.",
    name: "Nusrat Jahan",
    institution: "Volunteer, North South University",
    image: "https://ui-avatars.com/api/?name=Nusrat+Jahan&background=ba0a06&color=fff&size=400&bold=true",
  },
];

const AUTO_ADVANCE_MS = 5000;
const TRANSITION_MS = 600;
const SLIDE_DISTANCE = 80;

export default function VoiceOfMovement() {
  const [index, setIndex] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      // Exit to the left.
      setInstant(false);
      setTranslateX(-SLIDE_DISTANCE);
      setOpacity(0);

      setTimeout(() => {
        // Snap to the right, off-screen, with no transition.
        setInstant(true);
        setIndex((i) => (i + 1) % testimonials.length);
        setTranslateX(SLIDE_DISTANCE);
        setOpacity(0);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            // Slide in from the right.
            setInstant(false);
            setTranslateX(0);
            setOpacity(1);
          });
        });
      }, TRANSITION_MS);
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(id);
  }, []);

  const active = testimonials[index];

  return (
    <section className="py-10 md:py-8 bg-surface px-margin-mobile md:px-margin-desktop overflow-hidden">
      <div className="max-w-container-max mx-auto">
        <div
          style={{
            transform: `translateX(${translateX}px)`,
            opacity,
            transition: instant ? "none" : `transform ${TRANSITION_MS}ms ease-out, opacity ${TRANSITION_MS}ms ease-out`,
          }}
        >
          {/* Mobile layout: quote on top, then a compact photo + name/designation row */}
          <div className="flex lg:hidden flex-col gap-5">
            <p className="font-headline-md text-[22px] leading-tight text-primary italic">
              &quot;{active.quote}&quot;
            </p>
            <div className="flex items-center gap-3">
              <img
                alt={`${active.name}, ${active.institution}`}
                className="w-14 h-14 rounded-full object-cover shadow-sm shrink-0"
                src={active.image}
              />
              <div>
                <p className="font-body-md font-bold text-on-surface text-[14px]">{active.name}</p>
                <p className="font-body-md text-on-surface-variant text-[12px]">{active.institution}</p>
              </div>
            </div>
          </div>

          {/* Desktop layout: large photo alongside quote */}
          <div className="hidden lg:grid grid-cols-2 gap-16 items-center">
            <div className="order-1 flex flex-col gap-5">
              <p className="font-headline-md text-[28px] leading-tight text-primary italic">
                &quot;{active.quote}&quot;
              </p>
              <div className="mt-2">
                <p className="font-body-md font-bold text-on-surface">{active.name}</p>
                <p className="font-body-md text-on-surface-variant text-[14px]">{active.institution}</p>
              </div>
            </div>
            <div className="order-2 relative h-[280px] w-full max-w-sm ml-auto">
              <div className="absolute inset-0 bg-primary/10 rounded-xl transform -rotate-3 scale-105"></div>
              <img
                alt={`${active.name}, ${active.institution}`}
                className="w-full h-full object-cover rounded-xl relative z-10 shadow-md"
                src={active.image}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((t, i) => (
            <span
              key={i}
              className={`rounded-full transition-all duration-300 ${
                i === index ? "w-2.5 h-2.5 bg-primary" : "w-2 h-2 bg-outline-variant"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
