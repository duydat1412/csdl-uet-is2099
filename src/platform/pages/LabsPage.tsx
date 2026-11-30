import React, { useEffect, useState } from 'react';
import { Dices, FlaskConical } from 'lucide-react';
import { AlgebraPlayground } from '../../components/workbench/AlgebraPlayground';
import { AnomalyWorkbench } from '../../components/workbench/AnomalyWorkbench';
import { BayesExplorerWorkbench } from '../../components/workbench/BayesExplorerWorkbench';
import { DescriptiveStatsWorkbench } from '../../components/workbench/DescriptiveStatsWorkbench';
import { DistributionSimulatorWorkbench } from '../../components/workbench/DistributionSimulatorWorkbench';
import { DsaWorkbenchPanel } from '../../components/workbench/DsaWorkbenchPanel';
import { EssayRecallWorkspace } from '../../components/workbench/EssayRecallWorkspace';
import { InferenceCIWorkbench } from '../../components/workbench/InferenceCIWorkbench';
import { NormalizationWorkbench } from '../../components/workbench/NormalizationWorkbench';
import {
  isPhysicsWorkbenchKind,
  PhysicsWorkbenchPanel,
} from '../../components/workbench/PhysicsWorkbenchPanel';
import { DsaWorkbenchKind } from '../../domain/dsa/types';

function isDsaEngineKind(kind: string): kind is DsaWorkbenchKind {
  return (
    kind === 'dsa-linear' ||
    kind === 'dsa-sort-heap' ||
    kind === 'dsa-tree-hash' ||
    kind === 'dsa-graph'
  );
}
import { SchemaMapperWorkbench } from '../../components/workbench/SchemaMapperWorkbench';
import { SQLWorkbench } from '../../components/workbench/SQLWorkbench';
import { CourseManifest } from '../types';
import { IosGlassSurface, ReadingGlassPanel } from '../ui/GlassPrimitives';

export interface LabsPageProps {
  course: CourseManifest;
  onGoLearn: () => void;
}

export const LabsPage: React.FC<LabsPageProps> = ({ course, onGoLearn }) => {
  const [selectedLabId, setSelectedLabId] = useState<string>(course.labs[0]?.id ?? '');
  const [selectedEssayQuestionId, setSelectedEssayQuestionId] = useState<string>(
    course.essayStudy?.questions[0]?.id ?? '',
  );

  useEffect(() => {
    setSelectedLabId(course.labs[0]?.id ?? '');
    setSelectedEssayQuestionId(course.essayStudy?.questions[0]?.id ?? '');
  }, [course.id, course.labs, course.essayStudy]);

  const activeLab =
    course.labs.find((l) => l.id === selectedLabId) ?? course.labs[0] ?? null;
  const essayQuestions = course.essayStudy?.questions ?? [];
  const activeEssayQuestion =
    essayQuestions.find((q) => q.id === selectedEssayQuestionId) ?? essayQuestions[0] ?? null;

  const handleDrawRandomLabQuestion = () => {
    if (essayQuestions.length === 0) return;
    if (essayQuestions.length === 1) {
      setSelectedEssayQuestionId(essayQuestions[0].id);
      return;
    }
    const pool = essayQuestions.filter((q) => q.id !== activeEssayQuestion?.id);
    const chosen = pool[Math.floor(Math.random() * pool.length)] ?? essayQuestions[0];
    setSelectedEssayQuestionId(chosen.id);
  };

  if (!activeLab) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <IosGlassSurface className="p-8 text-center space-y-3">
          <FlaskConical className="w-8 h-8 mx-auto" style={{ color: 'var(--accent-primary)' }} />
          <h1 className="text-xl font-bold">Môn học {course.code} chưa đăng ký Phòng Lab riêng</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Bạn có thể thực hành toàn bộ 5 Engine tương tác tại học phần <code>UET · IS2099</code> hoặc đọc phần bài giảng mẫu.
          </p>
          <button
            type="button"
            onClick={onGoLearn}
            className="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
          >
            Quay về Bài giảng
          </button>
        </IosGlassSurface>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1320px] px-3 sm:px-6 py-5 sm:py-7 space-y-5 pb-20">
      <ReadingGlassPanel className="p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
              Phòng Thí nghiệm Tương tác Tự do · {course.code}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              Thử nghiệm Tự do Không Ràng buộc Bài học
            </h1>
          </div>
          <span className="font-mono text-xs px-2.5 py-1 rounded-full border" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
            {activeLab.badge}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {course.labs.map((lab) => {
            const active = lab.id === activeLab.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => setSelectedLabId(lab.id)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  color: active ? '#FFFFFF' : 'var(--text-primary)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                {lab.title}
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          {activeLab.subtitle}
        </p>
      </ReadingGlassPanel>

      <div key={activeLab.id}>
        {activeLab.engineKind === 'algebra' && (
          <AlgebraPlayground
            datasetId={activeLab.defaultDatasetId ?? 'CONGTY_EX'}
            title={activeLab.title}
            caption={activeLab.subtitle}
            initialExpression="π_{HONV, TENNV}(σ_{LUONG >= 40000}(NHANVIEN))"
          />
        )}
        {activeLab.engineKind === 'normalization' && (
          <NormalizationWorkbench title={activeLab.title} caption={activeLab.subtitle} />
        )}
        {activeLab.engineKind === 'sql' && (
          <SQLWorkbench
            datasetId={activeLab.defaultDatasetId ?? 'DAOTAO'}
            title={activeLab.title}
            caption={activeLab.subtitle}
            initialSql="SELECT sv.Masv, sv.Ho, sv.Dem, sv.Ten FROM SINHVIEN sv"
          />
        )}
        {activeLab.engineKind === 'er-schema' && (
          <SchemaMapperWorkbench
            diagramId={activeLab.defaultDiagramId ?? 'CONGTY_ER'}
            title={activeLab.title}
            caption={activeLab.subtitle}
          />
        )}
        {activeLab.engineKind === 'anomaly' && (
          <AnomalyWorkbench
            mode="flat-anomaly"
            datasetId={activeLab.defaultDatasetId ?? 'DAOTAO_FLAT'}
            title={activeLab.title}
            caption={activeLab.subtitle}
          />
        )}
        {activeLab.engineKind === 'stats-descriptive' && (
          <DescriptiveStatsWorkbench title={activeLab.title} caption={activeLab.subtitle} />
        )}
        {activeLab.engineKind === 'stats-bayes' && (
          <BayesExplorerWorkbench title={activeLab.title} caption={activeLab.subtitle} />
        )}
        {activeLab.engineKind === 'stats-distribution' && (
          <DistributionSimulatorWorkbench title={activeLab.title} caption={activeLab.subtitle} />
        )}
        {activeLab.engineKind === 'stats-inference' && (
          <InferenceCIWorkbench title={activeLab.title} caption={activeLab.subtitle} />
        )}
        {isDsaEngineKind(activeLab.engineKind) && (
          <DsaWorkbenchPanel
            kind={activeLab.engineKind}
            title={activeLab.title}
            caption={activeLab.subtitle}
            preset={activeLab.dsaPreset}
          />
        )}
        {isPhysicsWorkbenchKind(activeLab.engineKind) && (
          <PhysicsWorkbenchPanel
            kind={activeLab.engineKind}
            title={activeLab.title}
            caption={activeLab.subtitle}
            preset={activeLab.physicsPreset}
          />
        )}
        {activeLab.engineKind === 'essay-recall' && activeEssayQuestion && (
          <div className="space-y-4">
            <ReadingGlassPanel className="p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                  Chọn câu trong ngân hàng ({essayQuestions.length} câu · không cộng Study Streak)
                </div>
                <button
                  type="button"
                  onClick={handleDrawRandomLabQuestion}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
                >
                  <Dices className="w-3.5 h-3.5" />
                  <span>Bốc nhanh 1 câu</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {essayQuestions.map((q) => {
                  const active = q.id === activeEssayQuestion.id;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedEssayQuestionId(q.id)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                        borderColor: active ? 'var(--accent-border)' : 'var(--border-subtle)',
                        color: active ? 'var(--accent-primary)' : 'var(--text-primary)',
                      }}
                    >
                      Câu {q.sourceNumber}
                    </button>
                  );
                })}
              </div>
            </ReadingGlassPanel>
            <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--border-subtle)' }}>
              <EssayRecallWorkspace question={activeEssayQuestion} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
