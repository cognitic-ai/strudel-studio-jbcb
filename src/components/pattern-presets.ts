export interface PatternPreset {
  id: string;
  name: string;
  description: string;
  icon: string;
  code: string;
}

export const patternPresets: PatternPreset[] = [
  {
    id: "basic-beat",
    name: "Basic Beat",
    description: "Simple kick and snare pattern",
    icon: "waveform",
    code: `// Basic beat pattern
s("bd sd bd sd")
  .speed(1)`,
  },
  {
    id: "house",
    name: "House",
    description: "Classic house rhythm",
    icon: "music.note",
    code: `// House beat
stack(
  s("bd*4"),
  s("~ hh ~ hh").speed(1.2),
  s("~ sd ~ sd")
)`,
  },
  {
    id: "ambient",
    name: "Ambient",
    description: "Dreamy ambient pads",
    icon: "cloud",
    code: `// Ambient pads
note("c3 eb3 g3 bb3")
  .sound("sawtooth")
  .lpf(800)
  .lpq(5)
  .delay(0.5)
  .room(0.8)`,
  },
  {
    id: "melody",
    name: "Melody",
    description: "Simple melodic sequence",
    icon: "pianokeys",
    code: `// Melodic sequence
note("c4 e4 g4 b4 c5 b4 g4 e4")
  .sound("triangle")
  .decay(0.2)
  .sustain(0.3)`,
  },
  {
    id: "bass",
    name: "Bass Line",
    description: "Funky bass line",
    icon: "speaker.wave.3",
    code: `// Bass line
note("c2 c2 eb2 f2")
  .sound("sawtooth")
  .lpf(400)
  .decay(0.1)
  .sustain(0.5)`,
  },
  {
    id: "glitch",
    name: "Glitch",
    description: "Experimental glitch pattern",
    icon: "bolt",
    code: `// Glitch pattern
s("bd*8")
  .sometimes(x => x.speed(2))
  .sometimes(x => x.crush(4))
  .room(0.3)`,
  },
  {
    id: "arpeggio",
    name: "Arpeggio",
    description: "Rising arpeggio pattern",
    icon: "arrow.up.right",
    code: `// Arpeggio
note("<c3 f3 g3 ab3>*4")
  .sound("sine")
  .decay(0.1)
  .sustain(0.2)
  .delay(0.3)`,
  },
  {
    id: "trap",
    name: "Trap",
    description: "Modern trap beat",
    icon: "waveform.path.badge.plus",
    code: `// Trap beat
stack(
  s("bd ~ ~ bd ~ ~ bd ~"),
  s("~ ~ ~ ~ sd ~ ~ ~"),
  s("hh*8").gain(0.6)
)`,
  },
];
