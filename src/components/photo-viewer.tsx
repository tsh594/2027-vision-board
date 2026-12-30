import type { RefObject } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export type Goal = {
  id: string;
  photo: string;
  desk: string;
  phone: string;
  alt: string;
  caption: string;
};

type Props = {
  goals: Goal[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
  /** The print that opened the viewer; it gets the keyboard focus back on close. */
  returnFocus: RefObject<HTMLButtonElement | null>;
};

/** A closer look at one photo; the arrows leaf through the others. */
export function PhotoViewer({ goals, index, onIndexChange, returnFocus }: Props) {
  const goal = index === null ? undefined : goals[index];
  const leaf = (step: number) => {
    if (index !== null) onIndexChange((index + step + goals.length) % goals.length);
  };

  return (
    <Dialog open={goal !== undefined} onOpenChange={(open) => !open && onIndexChange(null)}>
      {goal && (
        <DialogContent
          className="photo-viewer"
          aria-describedby={undefined}
          onCloseAutoFocus={() => returnFocus.current?.focus()}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") leaf(1);
            if (event.key === "ArrowLeft") leaf(-1);
          }}
        >
          <div key={goal.id} className="photo-viewer-page">
            <img src={goal.photo} alt={goal.alt} />
            <DialogTitle className="photo-viewer-caption">{goal.caption}</DialogTitle>
          </div>
          <div className="photo-viewer-nav">
            <button type="button" aria-label="Previous photo" onClick={() => leaf(-1)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => leaf(1)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
