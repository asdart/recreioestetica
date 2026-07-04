"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowUpRight, Search } from "lucide-react";

/* ───────── Types ───────── */

type EventType = "Workshop" | "Masterclass" | "Lançamento";

type UpcomingEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: EventType;
  image: string;
};

type PastEvent = {
  id: string;
  title: string;
  type: EventType;
  date: string;
  location: string;
  image: string;
};

/* ───────── Data ───────── */

const upcomingEvents: UpcomingEvent[] = [
  {
    id: "ev-1",
    title: "Linha Hydra Intense — Evento de Lançamento",
    description:
      "Seja a primeira a conhecer nossa nova linha de alta hidratação. Uma noite exclusiva com apresentações técnicas, degustação de produtos e consultoria personalizada com nossas especialistas.",
    date: "20 ABR 2026",
    time: "18h30",
    location: "Rio de Janeiro",
    type: "Lançamento",
    image: "/images/event-card-placeholder.jpg",
  },
  {
    id: "ev-2",
    title: "Linha Hydra Intense — Evento de Lançamento",
    description:
      "Seja a primeira a conhecer nossa nova linha de alta hidratação. Uma noite exclusiva com apresentações técnicas, degustação de produtos e consultoria personalizada com nossas especialistas.",
    date: "20 ABR 2026",
    time: "18h30",
    location: "Rio de Janeiro",
    type: "Lançamento",
    image: "/images/event-card-placeholder.jpg",
  },
  {
    id: "ev-3",
    title: "Linha Hydra Intense — Evento de Lançamento",
    description:
      "Seja a primeira a conhecer nossa nova linha de alta hidratação. Uma noite exclusiva com apresentações técnicas, degustação de produtos e consultoria personalizada com nossas especialistas.",
    date: "20 ABR 2026",
    time: "18h30",
    location: "Rio de Janeiro",
    type: "Lançamento",
    image: "/images/event-card-placeholder.jpg",
  },
  {
    id: "ev-4",
    title: "Linha Hydra Intense — Evento de Lançamento",
    description:
      "Seja a primeira a conhecer nossa nova linha de alta hidratação. Uma noite exclusiva com apresentações técnicas, degustação de produtos e consultoria personalizada com nossas especialistas.",
    date: "20 ABR 2026",
    time: "18h30",
    location: "Rio de Janeiro",
    type: "Lançamento",
    image: "/images/event-card-placeholder.jpg",
  },
  {
    id: "ev-5",
    title: "Linha Hydra Intense — Evento de Lançamento",
    description:
      "Seja a primeira a conhecer nossa nova linha de alta hidratação. Uma noite exclusiva com apresentações técnicas, degustação de produtos e consultoria personalizada com nossas especialistas.",
    date: "20 ABR 2026",
    time: "18h30",
    location: "Rio de Janeiro",
    type: "Lançamento",
    image: "/images/event-card-placeholder.jpg",
  },
  {
    id: "ev-6",
    title: "Linha Hydra Intense — Evento de Lançamento",
    description:
      "Seja a primeira a conhecer nossa nova linha de alta hidratação. Uma noite exclusiva com apresentações técnicas, degustação de produtos e consultoria personalizada com nossas especialistas.",
    date: "20 ABR 2026",
    time: "18h30",
    location: "Rio de Janeiro",
    type: "Lançamento",
    image: "/images/event-card-placeholder.jpg",
  },
];

const pastEvents: PastEvent[] = [
  {
    id: "pe-1",
    title: "Ácidos na Rotina: Mitos e Verdades",
    type: "Masterclass",
    date: "12 FEV 2026",
    location: "Rio de Janeiro",
    image: "/images/past-event-placeholder.jpg",
  },
  {
    id: "pe-2",
    title: "Ácidos na Rotina: Mitos e Verdades",
    type: "Masterclass",
    date: "12 FEV 2026",
    location: "Rio de Janeiro",
    image: "/images/past-event-placeholder.jpg",
  },
  {
    id: "pe-3",
    title: "Ácidos na Rotina: Mitos e Verdades",
    type: "Masterclass",
    date: "12 FEV 2026",
    location: "Rio de Janeiro",
    image: "/images/past-event-placeholder.jpg",
  },
  {
    id: "pe-4",
    title: "Ácidos na Rotina: Mitos e Verdades",
    type: "Masterclass",
    date: "12 FEV 2026",
    location: "Rio de Janeiro",
    image: "/images/past-event-placeholder.jpg",
  },
];

const filterOptions: { label: string; value: EventType | "all" }[] = [
  { label: "Todos", value: "all" },
  { label: "Workshop", value: "Workshop" },
  { label: "Masterclass", value: "Masterclass" },
  { label: "Lançamento", value: "Lançamento" },
];

/* ───────── Components ───────── */

function EventCard({ event }: { event: UpcomingEvent }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[32px] border border-[#bab1a8] bg-[#f5f4f0]">
      <div className="relative h-[208px] w-full overflow-hidden bg-[#eae8e4]">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-col gap-2 px-6 py-6">
        <div className="flex items-center gap-2">
          <Calendar className="h-3 w-3 text-[#6a6662]" />
          <span className="font-sans text-[10px] uppercase leading-4 tracking-[1px] text-[#6a6662]">
            {event.date}
          </span>
          <span className="text-[10px] text-[#6a6662]">·</span>
          <Clock className="h-3 w-3 text-[#6a6662]" />
          <span className="font-sans text-[10px] uppercase leading-4 tracking-[1px] text-[#6a6662]">
            {event.time}
          </span>
        </div>

        <h3 className="!text-xl !leading-7 font-heading text-[#2b2927]">
          {event.title}
        </h3>

        <p className="text-sm leading-5 text-[#6a6662]">
          {event.description}
        </p>
      </div>

      <div className="mt-auto px-6 pb-6">
        <Link
          href={`/eventos/${event.id}`}
          className="flex w-full items-center justify-center rounded-full border border-[#4a4744] px-6 py-[17px] font-sans text-base leading-6 tracking-[0.4px] text-[#2b2927] transition-colors hover:bg-[#2b2927] hover:text-[#faf9f7]"
        >
          Inscreva-se
        </Link>
      </div>
    </div>
  );
}

function PastEventRow({ event }: { event: PastEvent }) {
  return (
    <div className="flex items-center justify-between border-b border-[#eae8e4] py-6">
      <div className="flex items-center gap-4">
        <div className="relative h-[68px] w-[68px] flex-shrink-0 overflow-hidden rounded-xl bg-[#eae8e4]">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover opacity-70"
            sizes="68px"
          />
        </div>

        <div className="flex flex-col gap-1">
          <span className="inline-flex w-fit items-center rounded-full bg-[#2b2927] px-2 py-1 font-sans text-[10px] uppercase leading-3 tracking-[0.9px] text-[#faf9f7]">
            {event.type}
          </span>
          <p className="font-heading text-lg leading-7 text-[#2b2927]">
            {event.title}
          </p>
          <span className="font-sans text-[10px] uppercase leading-3 tracking-[1px] text-[#8b8985]">
            {event.date}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-sans text-[10px] uppercase leading-4 tracking-[1px] text-[#8b8985]">
          {event.location}
        </span>
        <ArrowUpRight className="h-3.5 w-3.5 text-[#8b8985]" />
      </div>
    </div>
  );
}

/* ───────── Page ───────── */

export default function EventosPage() {
  const [activeFilter, setActiveFilter] = useState<EventType | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = useMemo(() => {
    return upcomingEvents.filter((event) => {
      const matchesFilter =
        activeFilter === "all" || event.type === activeFilter;
      const matchesSearch =
        !searchQuery ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <>
      {/* ─── Hero ─── */}
      <section
        data-header-theme="light"
        className="relative isolate flex min-h-[510px] items-end -mt-[60px] overflow-hidden bg-[#2b2927]"
      >
        <Image
          src="/images/events-hero.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[rgba(43,41,39,0.72)]" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-end justify-between px-6 pb-16">
          <div className="flex max-w-[464px] flex-col gap-4">
            <span className="inline-flex w-fit rounded-full border border-white/30 px-6 py-2 font-sans text-[10px] uppercase leading-4 tracking-[2px] text-white/70">
              Agenda 2026
            </span>
            <h1 className="!text-[clamp(3rem,6vw,88px)] !leading-[0.95] tracking-[-2px] text-white">
              Eventos &{" "}
              <em className="font-heading italic text-white/70">
                Experiências
              </em>
            </h1>
            <p className="font-sans text-lg leading-7 text-[#fdfcfb]">
              Workshops, masterclasses e lançamentos exclusivos para quem leva a
              pele a sério.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Filter tabs ─── */}
      <div className="sticky top-[60px] z-40 border-b border-[#eae8e4] bg-[rgba(250,249,247,0.95)] backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] items-center gap-3 overflow-x-auto px-6 py-4">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setActiveFilter(option.value)}
              className={`flex-shrink-0 rounded-full border px-5 py-2 font-sans text-xs uppercase leading-[18px] tracking-[1.8px] transition-colors ${
                activeFilter === option.value
                  ? "border-[#2b2927] bg-[#2b2927] text-[#faf9f7]"
                  : "border-[#eae8e4] text-[#6a6662] hover:border-[#bab1a8]"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Upcoming events ─── */}
      <section data-header-theme="dark" className="py-16">
        <div className="mx-auto max-w-[1360px] px-6">
          <div className="flex flex-col gap-16">
            {/* Heading row */}
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-3">
                <h2 className="font-heading !text-[clamp(2.5rem,5vw,64px)] !leading-[1] tracking-[-2.25px] text-[#2b2927]">
                  Próximos eventos
                </h2>
                <p className="font-sans text-xs uppercase leading-4 tracking-[1.65px] text-[#666]">
                  {filteredEvents.length} Produtos encontrados
                </p>
              </div>

              <div className="relative w-full sm:w-[251px]">
                <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#bab1a8]" />
                <input
                  type="text"
                  placeholder="Buscar eventos"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-2xl border border-[#e4dfd8] bg-[#fdfcfb] py-3 pl-12 pr-5 font-sans text-sm leading-6 text-[#2b2927] placeholder:text-[#bab1a8] outline-none transition-colors focus:border-[#bab1a8]"
                />
              </div>
            </div>

            {/* Event grid */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <p className="py-12 text-center font-sans text-base text-[#6a6662]">
                Nenhum evento encontrado.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ─── Past events ─── */}
      <section data-header-theme="dark" className="py-16">
        <div className="mx-auto max-w-[1360px] px-6">
          <div className="flex flex-col gap-12">
            <h2 className="font-heading !text-5xl !leading-[48px] tracking-[-1.2px] text-[#2b2927]">
              Edições anteriores
            </h2>

            <div className="flex flex-col">
              {pastEvents.map((event) => (
                <PastEventRow key={event.id} event={event} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
