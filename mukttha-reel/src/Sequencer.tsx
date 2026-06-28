import { Sequence, Video, useCurrentFrame, interpolate, Easing } from "remotion";
import { CLIPS, ClipDef, FPS } from "./clips";

/** Placeholder cap — Remotion's <Video> will stop at actual EOF anyway */
const MAX_FRAMES = 3600 * FPS; // 1 hour hard cap

function buildSequences(clips: ClipDef[]) {
  let cursor = 0;
  return clips.map((clip) => {
    const rawDuration = clip.endAt - clip.startFrom;
    const durationInFrames = Math.max(1, Math.min(rawDuration, MAX_FRAMES));
    const entry = { clip, from: cursor, durationInFrames };
    cursor += durationInFrames;
    return entry;
  });
}

/** Black fade-in / fade-out overlay — 9 frames = 0.3 s */
const FadeOverlay: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const FADE = 9;
  const opacity = interpolate(
    frame,
    [0, FADE, Math.max(FADE + 1, durationInFrames - FADE), durationInFrames],
    [1, 0,    0,                                             1],
    {
      extrapolateLeft:  "clamp",
      extrapolateRight: "clamp",
      easing: Easing.ease,
    }
  );
  return (
    <div
      style={{
        position:      "absolute",
        inset:         0,
        background:    "#000",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

const ClipPlayer: React.FC<{ clip: ClipDef; durationInFrames: number }> = ({
  clip,
  durationInFrames,
}) => (
  <div style={{ position: "relative", width: "100%", height: "100%" }}>
    <Video
      src={`/${clip.file}`}
      startFrom={clip.startFrom}
      endAt={clip.endAt}
      volume={clip.volume ?? 1}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
    <FadeOverlay durationInFrames={durationInFrames} />
  </div>
);

export const Sequencer: React.FC = () => {
  const sequences = buildSequences(CLIPS);
  return (
    <>
      {sequences.map(({ clip, from, durationInFrames }) => (
        <Sequence
          key={clip.id}
          from={from}
          durationInFrames={durationInFrames}
          name={clip.label}
        >
          <ClipPlayer clip={clip} durationInFrames={durationInFrames} />
        </Sequence>
      ))}
    </>
  );
};
