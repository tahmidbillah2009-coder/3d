// SET - "Choto Bhai": Azamgarh town/courtyard kit + custom 3D story props (wallet, 2-taka coin, worn bag, old steel tiffin box).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Azamgarh} from '../../engine/kits/india/azamgarh';
import {PTABLE} from '../../engine/kits/india/indiaData';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'choto_bhai/voice.wav',
  bed: null,
};

export const useSetData = () => null;

const [tx, , tz] = PTABLE;

const StoryProps: React.FC<{st: Stage; f: number}> = ({st, f}) => {
  const {wallet = 0, coin = 0, bag = 0, tiffin = 0, tiffinY = 0} = st.storyFx;

  return (
    <group>
      {/* Wallet with 10,000 Taka notes in hook */}
      {wallet > 0 && (
        <group position={[3.5, 1.15, 2.75]} scale={wallet} rotation={[0.1, -0.3 + Math.sin(f * 0.08) * 0.1, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.24, 0.16, 0.05]} />
            <meshToonMaterial color="#5c3420" />
          </mesh>
          {/* Green/red taka banknotes */}
          <mesh position={[0.02, 0.06, 0]} castShadow>
            <boxGeometry args={[0.19, 0.08, 0.025]} />
            <meshToonMaterial color="#4caf50" />
          </mesh>
          <mesh position={[-0.01, 0.08, 0.008]} rotation={[0, 0, 0.08]} castShadow>
            <boxGeometry args={[0.19, 0.08, 0.02]} />
            <meshToonMaterial color="#d97706" />
          </mesh>
        </group>
      )}

      {/* 2-Taka Coin */}
      {coin > 0 && (
        <group position={[tx, 1.35 + Math.sin(f * 0.15) * 0.04, tz]} scale={coin} rotation={[Math.PI / 2, f * 0.09, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.025, 24]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>
      )}

      {/* Worn Bag on Table */}
      {bag > 0 && (
        <group position={[tx - 0.34, 0.87, tz]} scale={bag} rotation={[0, 0.25, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.28, 0.22, 0.12]} />
            <meshToonMaterial color="#6b5240" />
          </mesh>
          <mesh position={[0, 0.11, 0]} castShadow>
            <boxGeometry args={[0.29, 0.05, 0.13]} />
            <meshToonMaterial color="#4a3728" />
          </mesh>
        </group>
      )}

      {/* Old 3-tier Steel Tiffin Box */}
      {tiffin > 0 && (
        <group position={[tx + 0.05, 0.88 + tiffinY, tz]} scale={tiffin}>
          {/* Bottom tier */}
          <mesh position={[0, 0, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.09, 24]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.3} />
          </mesh>
          {/* Middle tier */}
          <mesh position={[0, 0.095, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.09, 24]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.35} />
          </mesh>
          {/* Top tier + lid */}
          <mesh position={[0, 0.19, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.09, 24]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.115, 0.115, 0.02, 24]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Side metal clamp */}
          <mesh position={[0.115, 0.11, 0]} castShadow>
            <boxGeometry args={[0.015, 0.25, 0.03]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[-0.115, 0.11, 0]} castShadow>
            <boxGeometry args={[0.015, 0.25, 0.03]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      )}
    </group>
  );
};

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (
  <>
    <Azamgarh tod={tod} />
    <StoryProps st={st} f={f} />
  </>
);
export const SetAfter: React.FC<P> = () => null;
