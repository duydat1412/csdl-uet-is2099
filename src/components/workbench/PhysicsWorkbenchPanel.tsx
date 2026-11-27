import React from 'react';
import { PhysicsKind, PhysicsPreset } from '../../domain/physics/types';
import { PhysicsCircuitsWorkbench } from './PhysicsCircuitsWorkbench';
import { PhysicsElectromagnetismWorkbench } from './PhysicsElectromagnetismWorkbench';
import { PhysicsElectrostaticsWorkbench } from './PhysicsElectrostaticsWorkbench';
import { PhysicsOpticsWorkbench } from './PhysicsOpticsWorkbench';

export function isPhysicsWorkbenchKind(kind: unknown): kind is PhysicsKind {
  return (
    kind === 'physics-electrostatics' ||
    kind === 'physics-circuits' ||
    kind === 'physics-electromagnetism' ||
    kind === 'physics-optics'
  );
}

export interface PhysicsWorkbenchPanelProps {
  kind: PhysicsKind;
  title: string;
  caption?: string;
  preset?: PhysicsPreset;
}

export const PhysicsWorkbenchPanel: React.FC<PhysicsWorkbenchPanelProps> = ({
  kind,
  title,
  caption,
  preset,
}) => {
  if (kind === 'physics-electrostatics') {
    const input = preset?.kind === 'physics-electrostatics' ? preset.input : undefined;
    return <PhysicsElectrostaticsWorkbench title={title} caption={caption} input={input} />;
  }

  if (kind === 'physics-circuits') {
    const input = preset?.kind === 'physics-circuits' ? preset.input : undefined;
    return <PhysicsCircuitsWorkbench title={title} caption={caption} input={input} />;
  }

  if (kind === 'physics-electromagnetism') {
    const input = preset?.kind === 'physics-electromagnetism' ? preset.input : undefined;
    return <PhysicsElectromagnetismWorkbench title={title} caption={caption} input={input} />;
  }

  if (kind === 'physics-optics') {
    const input = preset?.kind === 'physics-optics' ? preset.input : undefined;
    return <PhysicsOpticsWorkbench title={title} caption={caption} input={input} />;
  }

  return null;
};
