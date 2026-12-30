import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SoundtrackPlayer } from "./soundtrack-player";

describe("SoundtrackPlayer", () => {
  it("starts only on request and does not expose native download controls", () => {
    const { container } = render(
      <SoundtrackPlayer src="https://example.supabase.co/storage/v1/object/public/audio/song.mp3" />,
    );
    const audio = container.querySelector("audio");

    expect(audio).not.toBeNull();
    expect(audio).toHaveAttribute("preload", "none");
    expect(audio).not.toHaveAttribute("autoplay");
    expect(audio).not.toHaveAttribute("controls");
    expect(screen.getByRole("button", { name: "Play soundtrack" })).toBeInTheDocument();
  });

  it("restarts the song from the beginning and plays it", async () => {
    const { container } = render(
      <SoundtrackPlayer src="https://example.supabase.co/storage/v1/object/public/audio/song.mp3" />,
    );
    const audio = container.querySelector("audio")!;
    const play = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(audio, "play", { configurable: true, value: play });
    Object.defineProperty(audio, "currentTime", { configurable: true, writable: true, value: 34 });

    fireEvent.click(screen.getByRole("button", { name: "Restart soundtrack from the beginning" }));

    await waitFor(() => expect(play).toHaveBeenCalledOnce());
    expect(audio.currentTime).toBe(0);
  });
});
