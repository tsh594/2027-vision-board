import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { OpenSpread, TurnedSpread } from "../components/photo-book-paper";
import { PhotoViewer, type Goal } from "../components/photo-viewer";
import { SoundtrackPlayer } from "../components/soundtrack-player";

export const Route = createFileRoute("/")({ component: Index });

// Must match the media query that switches the book layout in styles.css.
const UPRIGHT = "(max-width: 820px) and (max-aspect-ratio: 1/1)";
const image = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;
const soundtrackUrl = import.meta.env.VITE_SOUNDTRACK_URL?.trim();

const goals: Goal[] = [
  {
    id: "career",
    photo: image("career.png"),
    desk: image("print-career-desk.webp"),
    phone: image("print-career-phone.webp"),
    alt: "A sunlit analytics workspace with a laptop, notebook, and plants",
    caption:
      "I share a finished data project that brings my programming and database skills together, a step toward a career that supports my family.",
  },
  {
    id: "family",
    photo: image("family.jpg"),
    desk: image("print-family-desk.webp"),
    phone: image("print-family-phone.webp"),
    alt: "A family sitting closely together on a beach at sunset",
    caption: "We share a relaxed day by the water, talking comfortably and laughing together.",
  },
  {
    id: "health",
    photo: image("health.png"),
    desk: image("print-health-desk.webp"),
    phone: image("print-health-phone.webp"),
    alt: "A person stretching in a warm, sunlit home office",
    caption:
      "After a gentle stretch, I notice I'm moving with more ease and feel stronger and more at home in my body.",
  },
];

function Index() {
  const [open, setOpen] = useState<number | null>(null);
  const openedFrom = useRef<HTMLButtonElement>(null);

  const goal = (index: number) => {
    const item = goals[index]!;
    return (
      <figure className={`book-goal book-goal-${item.id}`}>
        <button
          type="button"
          className="book-print"
          onClick={(event) => {
            openedFrom.current = event.currentTarget;
            setOpen(index);
          }}
        >
          <picture>
            <source media={UPRIGHT} srcSet={item.phone} />
            <img src={item.desk} alt={item.alt} />
          </picture>
        </button>
        <figcaption className="book-caption">{item.caption}</figcaption>
      </figure>
    );
  };

  return (
    <main className="book-table">
      <img className="book-table-wood" src={image("table.webp")} alt="" />
      <div className="book-stage">
        <OpenSpread />
        <TurnedSpread />
        <section className="book-page book-page-first">
          <h1 className="book-title">2027</h1>
          {goal(0)}
        </section>
        <section className="book-page book-page-second">
          {goal(1)}
          {goal(2)}
        </section>
      </div>
      <PhotoViewer goals={goals} index={open} onIndexChange={setOpen} returnFocus={openedFrom} />
      {soundtrackUrl && <SoundtrackPlayer src={soundtrackUrl} />}
    </main>
  );
}
