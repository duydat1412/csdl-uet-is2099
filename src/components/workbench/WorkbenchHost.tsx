import React, { useState } from 'react';
import { Database } from 'lucide-react';
import { UET_DATASETS } from '../../domain/datasets/uetDatasets';
import { UET_ER_DIAGRAMS } from '../../domain/datasets/uetERDiagrams';
import { MicroStepSpec } from '../../domain/types';
import { RichText } from '../common/RichText';
import { AlgebraPlayground } from './AlgebraPlayground';
import { AnomalyWorkbench } from './AnomalyWorkbench';
import { BayesExplorerWorkbench } from './BayesExplorerWorkbench';
import { DescriptiveStatsWorkbench } from './DescriptiveStatsWorkbench';
import { DistributionSimulatorWorkbench, DistFamily } from './DistributionSimulatorWorkbench';
import { ERDiagramCanvas } from './ERDiagramCanvas';
import { InferenceCIWorkbench, InferenceLabMode } from './InferenceCIWorkbench';
import { NormalizationWorkbench } from './NormalizationWorkbench';
import { RelationTableView } from './RelationTableView';
import { SQLWorkbench } from './SQLWorkbench';
import { SchemaMapperWorkbench } from './SchemaMapperWorkbench';
import { DsaTraceChallenger } from './DsaTraceChallenger';
import { DsaWorkbenchPanel } from './DsaWorkbenchPanel';
import { NumericStepChallenger } from './NumericStepChallenger';
import { isPhysicsWorkbenchKind, PhysicsWorkbenchPanel } from './PhysicsWorkbenchPanel';
import { DsaWorkbenchKind } from '../../domain/dsa/types';

function isDsaWorkbenchKind(kind: unknown): kind is DsaWorkbenchKind {
  return (
    kind === 'dsa-linear' ||
    kind === 'dsa-sort-heap' ||
    kind === 'dsa-tree-hash' ||
    kind === 'dsa-graph'
  );
}

export interface WorkbenchHostProps {
  step: MicroStepSpec;
  savedAnswer?: string;
  isCompleted?: boolean;
  predictionPicked?: boolean;
  onSaveAnswer: (val: string) => void;
  onSolved: () => void;
}

export const WorkbenchHost: React.FC<WorkbenchHostProps> = ({
  step,
  savedAnswer,
  isCompleted = false,
  predictionPicked = true,
  onSaveAnswer,
  onSolved,
}) => {
  const wb = step.workbench;
  const ch = step.challenge;

  const previewDatasetId = wb?.datasetId ?? 'CONGTY_PHG';
  const previewDb = UET_DATASETS[previewDatasetId] ?? UET_DATASETS.CONGTY_PHG;
  const previewRelNames = Object.keys(previewDb.relations);
  const [selectedPreviewRel, setSelectedPreviewRel] = useState<string>(previewRelNames[0] ?? '');

  if (wb?.revealAfterPrediction && step.predictionPrompt && !predictionPicked) {
    return (
      <div
        className="rounded-2xl p-6 border text-center space-y-2"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="text-sm font-bold" style={{ color: 'var(--accent-primary)' }}>
          Predict-Then-Reveal · Mở khóa Bàn thực hành
        </div>
        <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          Chọn dự đoán ở bài giảng để mở bàn thực hành.
        </p>
      </div>
    );
  }

  const numericChallenge = ch?.type === 'stats-numeric' ? ch : undefined;
  const numericSolved = Boolean(
    numericChallenge &&
      savedAnswer &&
      !Number.isNaN(Number(savedAnswer)) &&
      Math.abs(Number(savedAnswer) - numericChallenge.targetValue) <= numericChallenge.tolerance,
  );
  const traceChallenge = ch?.type === 'dsa-trace' ? ch : undefined;

  if (wb && isDsaWorkbenchKind(wb.kind)) {
    return (
      <div className="space-y-4">
        <DsaWorkbenchPanel
          kind={wb.kind}
          title={wb.title}
          caption={wb.caption}
          preset={wb.dsaPreset}
        />
        {numericChallenge && (
          <NumericStepChallenger
            challenge={numericChallenge}
            savedAnswer={savedAnswer}
            isCompleted={numericSolved}
            onSaveAnswer={onSaveAnswer}
            onSolved={onSolved}
          />
        )}
        {traceChallenge && (
          <DsaTraceChallenger
            challenge={traceChallenge}
            savedAnswer={savedAnswer}
            isCompleted={isCompleted}
            onSaveAnswer={onSaveAnswer}
            onSolved={onSolved}
          />
        )}
      </div>
    );
  }

  if (
    wb &&
    isPhysicsWorkbenchKind(wb.kind) &&
    wb.physicsPreset &&
    wb.physicsPreset.kind === wb.kind
  ) {
    return (
      <div className="space-y-4">
        <PhysicsWorkbenchPanel
          kind={wb.kind}
          title={wb.title}
          caption={wb.caption}
          preset={wb.physicsPreset}
        />
        {numericChallenge && (
          <NumericStepChallenger
            challenge={numericChallenge}
            savedAnswer={savedAnswer}
            isCompleted={numericSolved}
            onSaveAnswer={onSaveAnswer}
            onSolved={onSolved}
          />
        )}
      </div>
    );
  }

  // 1. Challenge-driven dispatch takes priority when challenge is a workbench challenge
  if (ch?.type === 'anomaly-sim') {
    return (
      <AnomalyWorkbench
        mode={ch.mode}
        datasetId={ch.datasetId}
        title={wb?.title ?? 'Mô phỏng Dị thường & Ràng buộc toàn vẹn'}
        caption={wb?.caption}
        challenge={ch}
        onSolved={onSolved}
      />
    );
  }

  if (
    ch?.type === 'cardinality-toggle' ||
    ch?.type === 'eer-validator' ||
    ch?.type === 'schema-mapper'
  ) {
    return (
      <SchemaMapperWorkbench
        diagramId={ch.diagramId}
        title={wb?.title ?? 'Bàn thực hành Thiết kế ER / EER & Ánh xạ Quan hệ'}
        caption={wb?.caption}
        challenge={ch}
        onSolved={onSolved}
      />
    );
  }

  if (ch?.type === 'algebra') {
    return (
      <AlgebraPlayground
        datasetId={ch.datasetId}
        title={wb?.title ?? 'Sân chơi Đại số Quan hệ UET'}
        caption={wb?.caption}
        savedExpression={savedAnswer}
        challenge={ch}
        onSaveExpression={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  if (ch?.type === 'fd-norm') {
    return (
      <NormalizationWorkbench
        title={wb?.title ?? 'Phòng thí nghiệm Phụ thuộc hàm & Chuẩn hóa 1NF–BCNF'}
        caption={wb?.caption}
        preset={{
          relationName: ch.relationName,
          attributes: ch.attributes,
          fds: ch.fds,
        }}
        challenge={ch}
        onSolved={onSolved}
      />
    );
  }

  if (ch?.type === 'sql') {
    return (
      <SQLWorkbench
        datasetId={ch.datasetId}
        title={wb?.title ?? 'Phòng thực hành SQL Cuối kỳ'}
        caption={wb?.caption}
        savedSql={savedAnswer}
        challenge={ch}
        onSaveSql={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  // 2. Exploratory Workbench panel config (when step has no challenge or has an inline quiz)
  if (wb?.kind === 'anomaly') {
    return (
      <AnomalyWorkbench
        mode="flat-anomaly"
        datasetId={wb.datasetId}
        title={wb.title}
        caption={wb.caption}
      />
    );
  }

  if (wb?.kind === 'three-schema') {
    return (
      <AnomalyWorkbench
        mode="three-schema"
        datasetId={wb.datasetId}
        title={wb.title}
        caption={wb.caption}
      />
    );
  }

  if (wb?.kind === 'er-diagram') {
    const diagram = UET_ER_DIAGRAMS[wb.diagramId ?? 'NV_PB_BASIC'] ?? UET_ER_DIAGRAMS.NV_PB_BASIC;
    return (
      <div className="space-y-3">
        <div
          className="rounded-xl p-3.5 border"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <h3 className="text-sm font-bold">{wb.title}</h3>
          {wb.caption && (
            <div className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              <RichText content={wb.caption} />
            </div>
          )}
        </div>
        <ERDiagramCanvas diagram={diagram} />
      </div>
    );
  }

  if (wb?.kind === 'schema-mapper') {
    return (
      <SchemaMapperWorkbench
        diagramId={wb.diagramId}
        title={wb.title}
        caption={wb.caption}
      />
    );
  }

  if (wb?.kind === 'algebra') {
    return (
      <AlgebraPlayground
        datasetId={wb.datasetId}
        title={wb.title}
        caption={wb.caption}
        initialExpression={wb.initialExpression}
      />
    );
  }

  if (wb?.kind === 'normalization') {
    return (
      <NormalizationWorkbench
        title={wb.title}
        caption={wb.caption}
        preset={wb.fdPreset}
      />
    );
  }

  if (wb?.kind === 'sql') {
    return (
      <SQLWorkbench
        datasetId={wb.datasetId}
        title={wb.title}
        caption={wb.caption}
        initialSql={wb.initialSql}
      />
    );
  }

  if (wb?.kind === 'stats-descriptive') {
    return (
      <DescriptiveStatsWorkbench
        title={wb.title}
        caption={wb.caption}
        presetMode={
          (wb.statsPreset?.mode as 'boxplot' | 'regression' | 'simpson' | undefined) ?? 'boxplot'
        }
        challenge={numericChallenge}
        savedAnswer={savedAnswer}
        isCompleted={numericSolved}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  if (wb?.kind === 'stats-bayes') {
    return (
      <BayesExplorerWorkbench
        title={wb.title}
        caption={wb.caption}
        initialPrior={typeof wb.statsPreset?.prior === 'number' ? wb.statsPreset.prior : undefined}
        initialSensitivity={
          typeof wb.statsPreset?.sensitivity === 'number' ? wb.statsPreset.sensitivity : undefined
        }
        initialFpr={typeof wb.statsPreset?.fpr === 'number' ? wb.statsPreset.fpr : undefined}
        challenge={numericChallenge}
        savedAnswer={savedAnswer}
        isCompleted={numericSolved}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  if (wb?.kind === 'stats-distribution') {
    return (
      <DistributionSimulatorWorkbench
        title={wb.title}
        caption={wb.caption}
        presetFamily={(wb.statsPreset?.family as DistFamily | undefined) ?? 'normal'}
        challenge={numericChallenge}
        savedAnswer={savedAnswer}
        isCompleted={numericSolved}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  if (ch?.type === 'dsa-trace') {
    return (
      <DsaTraceChallenger
        challenge={ch}
        savedAnswer={savedAnswer}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  if (wb?.kind === 'stats-inference') {
    return (
      <InferenceCIWorkbench
        title={wb?.title}
        caption={wb?.caption}
        presetMode={(wb?.statsPreset?.mode as InferenceLabMode | undefined) ?? 'hypothesis'}
        challenge={numericChallenge}
        savedAnswer={savedAnswer}
        isCompleted={numericSolved}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  if (numericChallenge) {
    return (
      <NumericStepChallenger
        challenge={numericChallenge}
        savedAnswer={savedAnswer}
        isCompleted={numericSolved}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  if (traceChallenge) {
    return (
      <DsaTraceChallenger
        challenge={traceChallenge}
        savedAnswer={savedAnswer}
        isCompleted={isCompleted}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />
    );
  }

  if (!wb?.datasetId && wb?.kind !== 'dataset-preview') {
    return (
      <div
        className="rounded-2xl p-5 border space-y-2.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
          {step.phaseLabel}
        </div>
        <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
          {wb?.title ?? step.title}
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {wb?.caption ?? 'Theo dõi phân tích từng bước và ví dụ mẫu ở cột bài giảng, sau đó kiểm tra nhanh kiến thức để mở khóa bước kế tiếp.'}
        </p>
      </div>
    );
  }

  // Multi-table Dataset Explorer (when explicitly attached via datasetId / dataset-preview)
  const activeTab = previewDb.relations[selectedPreviewRel]
    ? selectedPreviewRel
    : previewRelNames[0];

  return (
    <div className="space-y-3.5">
      <div
        className="rounded-xl p-4 border space-y-1.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
          <h3 className="text-sm font-bold">{wb?.title ?? previewDb.title}</h3>
        </div>
        <div className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          <RichText content={wb?.caption ?? previewDb.description} />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {previewRelNames.map((rName) => {
          const active = rName === activeTab;
          return (
            <button
              key={rName}
              type="button"
              onClick={() => setSelectedPreviewRel(rName)}
              className="font-mono text-xs font-semibold px-3 py-1.5 rounded-lg border cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                borderColor: active ? 'var(--accent-border)' : 'var(--border-subtle)',
              }}
            >
              {rName} ({previewDb.relations[rName].rows.length})
            </button>
          );
        })}
      </div>

      {activeTab && previewDb.relations[activeTab] && (
        <RelationTableView relation={previewDb.relations[activeTab]} />
      )}
    </div>
  );
};
