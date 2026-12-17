// SOUND EFFECTS - "Choto Bhai": every cue starts on the exact frame of its on-screen event (0.20-0.30 volume).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.64, 'pop', "wallet with 10,000 taka pops into view on moneybag-e", 0.25),
  cue(1.20, 'cash', "10,000 taka notes visible", 0.25),
  cue(2.96, 'whoosh', "cut to brother walking 4 km along the road", 0.25),
  cue(8.38, 'whoosh', "cut to elder brother at the house courtyard", 0.25),
  cue(12.32, 'impact', "elder brother loses his temper (mejaj kharap)", 0.28),
  cue(17.18, 'coin', "2-taka coin appears as elder brother scolds him", 0.25),
  cue(20.56, 'pop_soft', "younger brother stays calm (o raag korlo na)", 0.22),
  cue(24.24, 'pop', "old steel tiffin box comes out of the bag", 0.25),
  cue(25.82, 'thud', "tiffin box placed onto the wooden table", 0.28),
  cue(27.92, 'chime_up', "emotional realization: ajker dinner-ta or jonno", 0.30),
];
