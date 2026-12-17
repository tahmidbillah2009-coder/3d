// CAMERA - "Choto Bhai": subject-driven framing solver & smooth continuous takes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {MILESTONE, PTABLE} from '../../engine/kits/india/indiaData';

const [tx, , tz] = PTABLE;

export const PROPS: Props = {
  wallet: [[3.5, 1.15, 2.75], [0.34, 0.24, 0.14]],
  milestone: [[MILESTONE[0], 0.45, MILESTONE[2]], [0.32, 0.45, 0.16]],
  coin: [[tx, 1.35, tz], [0.22, 0.22, 0.06]],
  tiffin: [[tx, 0.96, tz], [0.28, 0.36, 0.28]],
};

const t = T;

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'MS on Choto Bhai holding his wallet with 10,000 taka -> push in on wallet',
    keys: [
      K(R.hook, 'lalbihari', 'MS', 8, 4, 38, {push: 1.05}),
      K(t('hook', 'moneybag-e'), ['lalbihari', 'prop:wallet'], 'MCU', 12, 6, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.06}),
    ],
  },
  {
    name: 'walk',
    why: 'cut to town road: FS tracking Choto Bhai walking 4 km past shops and milestone',
    keys: [
      K(R.walk, 'lalbihari', 'WS', 4, 6, 40, {push: 1.03, track: 6}),
      K(t('walk', '4') - 0.1, ['lalbihari', 'prop:milestone'], 'MS', 8, 6, 38, {move: 'dolly', lead: 0.1, dur: 0.7, track: 10}),
    ],
  },
  {
    name: 'kipta',
    why: 'cut to house courtyard: Elder Brother frowning -> pull back to show both brothers',
    keys: [
      K(R.kipta, 'gramin1', 'MCU', -8, 4, 36, {push: 1.04}),
      K(t('kipta', 'boro') - 0.1, ['gramin1', 'lalbihari'], 'MS', 6, 8, 38, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.7}),
    ],
  },
  {
    name: 'scold',
    why: 'continuous courtyard take: Elder Brother scolding in front of family -> coin -> silent -> tiffin box -> dinner reveal',
    keys: [
      K(R.scold, ['gramin1', 'lalbihari', 'patni'], 'WS', 4, 10, 38, {push: 1.03}),
      K(t('scold', 'mejaj'), 'gramin1', 'MCU', -10, 4, 36, {move: 'arc', lead: 0.2, dur: 0.6, push: 1.04}),
      K(t('lobh', 'tor'), ['gramin1', 'lalbihari'], 'MS', 8, 8, 38, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.7}),
      K(t('lobh', '2') - 0.1, 'prop:coin', 'MCU', 4, 6, 34, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.05}),
      K(t('lobh', 'chokhe'), 'lalbihari', 'MCU', 12, 4, 36, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.03}),
      K(t('silent', 'o'), 'lalbihari', 'MCU', 6, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
      K(t('tiffin', 'chupchap'), ['lalbihari', 'prop:tiffin', 'gramin1'], 'MS', 4, 12, 38, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.8}),
      K(t('tiffin', 'steel-er'), ['lalbihari', 'prop:tiffin'], 'MS', 6, 14, 38, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
      K(t('dinner', 'ajker'), ['prop:tiffin', 'gramin1'], 'MS', -8, 12, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
