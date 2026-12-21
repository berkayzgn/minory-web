import { Composition } from "remotion";
import { Chords, Metronome, Recorder, Repertoire, Tuner } from "./screens";
import { Reel, REEL_FRAMES, REEL_SMOOTH } from "./Reel";

const phone = { width: 390, height: 844, fps: 30 };

export const Root = () => (
  <>
    <Composition id="tuner" component={Tuner} durationInFrames={360} {...phone} />
    <Composition id="metronome" component={Metronome} durationInFrames={240} {...phone} defaultProps={{ idle: false }} />
    <Composition id="chords" component={Chords} durationInFrames={280} {...phone} />
    <Composition id="repertoire" component={Repertoire} durationInFrames={300} {...phone} />
    <Composition id="recorder" component={Recorder} durationInFrames={270} {...phone} />
    <Composition id="reel" component={Reel} durationInFrames={REEL_FRAMES} width={1600} height={900} fps={30 * REEL_SMOOTH} defaultProps={{ locale: "en" as "en" | "tr" }} />
  </>
);
