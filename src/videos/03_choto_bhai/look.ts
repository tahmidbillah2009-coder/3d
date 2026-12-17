// LOOK - "Choto Bhai": daylight street -> golden hour for the emotional tiffin-box reveal.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [22.42, 'golden']];
export const INTERIOR: {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]} | null = null;
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
