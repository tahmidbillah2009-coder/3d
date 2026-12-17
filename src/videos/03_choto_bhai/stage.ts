// STAGE - "Choto Bhai": 3D Stick Figure Animation staging per frame (30 fps, identity timeline).
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {IndiaFx} from '../../engine/kits/india/azamgarh';
import {PTABLE} from '../../engine/kits/india/indiaData';
export {TOTAL, shotAt};

export type StoryFx = {
  wallet?: number;
  coin?: number;
  bag?: number;
  tiffin?: number;
  tiffinY?: number;
};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  fx: IndiaFx;
  storyFx: StoryFx;
};

const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);

const BEAT_SCENE: Record<string, string> = {
  hook: 'hook',
  walk: 'walk',
  kipta: 'kipta',
  scold: 'courtyard',
  lobh: 'courtyard',
  silent: 'courtyard',
  tiffin: 'courtyard',
  dinner: 'courtyard',
};
const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name] ?? 'hook';

function townWalkers(f: number, P: PersonP[]) {
  const a = ((f * 0.045) % 36) - 18;
  const b = 16 - ((f * 0.04 + 10) % 36);
  P.push({who: 'gramin4', p: [a, 0, 1.5], act: 'walk', bg: true});
  P.push({who: 'gramin5', p: [b, 0, 1.8], act: 'walk', bg: true});
}

export function stage(f: number): Stage {
  const P: PersonP[] = [];
  const fx: IndiaFx = {};
  const storyFx: StoryFx = {};
  const extra: string[] = [];
  const sc = sceneOf(f);

  const [tx, , tz] = PTABLE;
  const ELDER: V3 = [tx - 1.25, 0, tz];
  const CHOTO: V3 = [tx + 1.25, 0, tz];

  switch (sc) {
    case 'hook': {
      // Choto Bhai in town showing his wallet with 10,000 taka
      P.push({
        who: 'lalbihari',
        p: [3.5, 0, 2.3],
        ...seq(f, [
          [0, 'present', 'happy'],
          [w('hook', '10') - 2, 'proud', 'happy'],
        ]),
        gaze: 'cam',
      });
      storyFx.wallet = k01(f, w('hook', 'moneybag-e') - 4, w('hook', 'moneybag-e') + 6);
      break;
    }

    case 'walk': {
      // Choto Bhai walking 4 km along the town road toward home
      const keys: Key[] = [
        [F(3.08), -2.5, 4.4],
        [F(8.48), -11.5, 4.4],
      ];
      const [x, z] = pathAt(keys, f);
      P.push({
        who: 'lalbihari',
        p: [x, 0, z],
        ...seq(f, [
          [F(3.08), 'walk', 'neutral'],
          [w('walk', '4') - 2, 'walk', 'tired'],
        ]),
      });
      townWalkers(f, P);
      break;
    }

    case 'kipta': {
      // Elder brother in front of the house thinking Choto Bhai is a miser
      P.push({
        who: 'gramin1',
        p: ELDER,
        ...seq(f, [
          [F(8.5), 'think', 'smirk'],
          [w('kipta', 'kipta') - 4, 'cross', 'smug'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'lalbihari',
        p: CHOTO,
        act: 'idle',
        expr: 'tired',
        gaze: ELDER,
      });
      break;
    }

    case 'courtyard': {
      // Continuous courtyard scene: scold -> lobh -> silent -> tiffin -> dinner
      P.push({
        who: 'gramin1',
        p: ELDER,
        ...seq(f, [
          [F(11.74), 'talk', 'smug'],
          [w('scold', 'mejaj') - 2, 'point', 'smug'],
          [w('lobh', 'tor') - 2, 'point', 'smug'],
          [w('lobh', 'shongshare') - 2, 'shrug', 'smug'],
          [w('silent', 'o') - 2, 'cross', 'neutral'],
          [w('tiffin', 'rakhlo') - 4, 'idle', 'worried'],
          [w('dinner', 'ajker') - 2, 'slump', 'sad'],
        ]),
        gaze: f >= w('tiffin', 'rakhlo') - 4 ? [tx, 0.85, tz] : CHOTO,
      });

      P.push({
        who: 'lalbihari',
        p: CHOTO,
        ...seq(f, [
          [F(11.74), 'idle', 'worried'],
          [w('lobh', 'etoi') - 2, 'slump', 'sad'],
          [w('silent', 'o') - 2, 'idle', 'neutral'],
          [w('tiffin', 'chupchap') - 2, 'present', 'sad'],
          [w('tiffin', 'rakhlo') + 4, 'idle', 'sad'],
        ]),
        gaze: f >= w('tiffin', 'chupchap') && f < w('dinner', 'ajker') ? [tx, 0.85, tz] : ELDER,
      });

      // Family onlookers
      P.push({
        who: 'patni',
        p: [tx - 1.9, 0, tz - 0.6],
        ...seq(f, [
          [F(11.74), 'idle', 'worried'],
          [w('dinner', 'ajker') - 2, 'idle', 'sad'],
        ]),
        gaze: [tx, 1.0, tz],
      });
      P.push({
        who: 'gramin3',
        p: [tx + 1.9, 0, tz - 0.6],
        ...seq(f, [
          [F(11.74), 'idle', 'worried'],
          [w('dinner', 'ajker') - 2, 'idle', 'sad'],
        ]),
        gaze: [tx, 1.0, tz],
      });

      // 2-taka coin appears during lobh
      if (f >= w('lobh', '2') - 2 && f < w('silent', 'o')) {
        storyFx.coin = k01(f, w('lobh', '2') - 2, w('lobh', '2') + 6);
      }

      // Bag + Old Steel Tiffin Box appear during tiffin & dinner
      if (f >= w('tiffin', 'bag') - 2) {
        storyFx.bag = k01(f, w('tiffin', 'bag') - 2, w('tiffin', 'bag') + 6);
      }
      if (f >= w('tiffin', 'steel-er') - 2) {
        storyFx.tiffin = k01(f, w('tiffin', 'steel-er') - 2, w('tiffin', 'tiffin') + 4);
        const drop = ease(k01(f, w('tiffin', 'shamne') - 4, w('tiffin', 'rakhlo') + 2));
        storyFx.tiffinY = 0.25 * (1 - drop);
      }
      break;
    }
  }

  return {
    people: P,
    carts: [],
    extra,
    cars: [],
    meters: [],
    things: {},
    clock: f,
    nStoryCars: 0,
    fx,
    storyFx,
  };
}
