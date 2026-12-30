import { useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

type Props = {
  src: string;
};

export function SoundtrackPlayer({ src }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const startPlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setPlaybackError(null);
    try {
      await audio.play();
    } catch (error) {
      const wasBlocked = error instanceof DOMException && error.name === "NotAllowedError";
      setPlaybackError(
        wasBlocked
          ? "Playback was blocked. Press Play to try again."
          : "The soundtrack could not be played. Check the audio stream and try again.",
      );
    }
  };

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void startPlayback();
    } else {
      audio.pause();
    }
  };

  const restartPlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    void startPlayback();
  };

  return (
    <aside className="book-soundtrack" aria-label="2027 soundtrack">
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        aria-label="2027 photo book soundtrack"
        onPlay={() => {
          setIsPlaying(true);
          setPlaybackError(null);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => setPlaybackError("The soundtrack could not be loaded. Try again later.")}
      />
      <span className="book-soundtrack-title">2027 soundtrack</span>
      <div className="book-soundtrack-controls">
        <button
          type="button"
          aria-label={isPlaying ? "Pause soundtrack" : "Play soundtrack"}
          aria-pressed={isPlaying}
          onClick={togglePlayback}
        >
          {isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          <span>{isPlaying ? "Pause" : "Play"}</span>
        </button>
        <button
          type="button"
          aria-label="Restart soundtrack from the beginning"
          onClick={restartPlayback}
        >
          <RotateCcw aria-hidden="true" />
          <span>Replay</span>
        </button>
      </div>
      {playbackError && (
        <p className="book-soundtrack-error" role="alert">
          {playbackError}
        </p>
      )}
    </aside>
  );
}
