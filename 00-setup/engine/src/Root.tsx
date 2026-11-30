import React from "react";
import { Composition } from "remotion";
import { CarcanoVideo } from "./videos/carcano/Video";
import CH from "./videos/carcano/chapters.json";
const DUR = (CH as unknown as { duration: number }).duration;
export const Root: React.FC = () => (
  <Composition id="Carcano" component={CarcanoVideo} width={1080} height={1920}
    fps={30} durationInFrames={Math.ceil(DUR * 30)} />
);
