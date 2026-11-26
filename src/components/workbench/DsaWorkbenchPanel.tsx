import React from 'react';
import { DsaPreset, DsaWorkbenchKind } from '../../domain/dsa/types';
import { DsaLinearWorkbench } from './DsaLinearWorkbench';
import { DsaSortHeapWorkbench } from './DsaSortHeapWorkbench';
import { DsaTreeHashWorkbench } from './DsaTreeHashWorkbench';
import { DsaGraphWorkbench } from './DsaGraphWorkbench';

export interface DsaWorkbenchPanelProps {
  kind: DsaWorkbenchKind;
  title: string;
  caption?: string;
  preset?: DsaPreset;
}

export const DsaWorkbenchPanel: React.FC<DsaWorkbenchPanelProps> = ({
  kind,
  title,
  caption,
  preset,
}) => {
  if (kind === 'dsa-linear') {
    const input = preset?.kind === 'dsa-linear' ? preset.input : undefined;
    return <DsaLinearWorkbench title={title} caption={caption} input={input} />;
  }

  if (kind === 'dsa-sort-heap') {
    const input = preset?.kind === 'dsa-sort-heap' ? preset.input : undefined;
    return <DsaSortHeapWorkbench title={title} caption={caption} input={input} />;
  }

  if (kind === 'dsa-tree-hash') {
    const input = preset?.kind === 'dsa-tree-hash' ? preset.input : undefined;
    return <DsaTreeHashWorkbench title={title} caption={caption} input={input} />;
  }

  if (kind === 'dsa-graph') {
    const input = preset?.kind === 'dsa-graph' ? preset.input : undefined;
    return <DsaGraphWorkbench title={title} caption={caption} input={input} />;
  }

  return null;
};
