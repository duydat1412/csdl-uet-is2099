import React, { useEffect, useState } from 'react';
import { MixIcon, ShuffleIcon } from '@radix-ui/react-icons';
import { Surface } from '@/components/common/Surface';
import { Button } from '@/components/ui/liqui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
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
import { SchemaMapperWorkbench } from '../../components/workbench/SchemaMapperWorkbench';
import { SQLWorkbench } from '../../components/workbench/SQLWorkbench';
import { DsaWorkbenchKind } from '../../domain/dsa/types';
import { CourseManifest } from '../types';

function isDsaEngineKind(kind: string): kind is DsaWorkbenchKind {
  return (
    kind === 'dsa-linear' ||
    kind === 'dsa-sort-heap' ||
    kind === 'dsa-tree-hash' ||
    kind === 'dsa-graph'
  );
}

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
        <Surface className="p-8 text-center space-y-3">
          <MixIcon
            className="w-8 h-8 mx-auto"
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden
          />
          <h1 className="text-xl font-bold">Môn học {course.code} chưa đăng ký Phòng Lab riêng</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Bạn có thể thực hành toàn bộ 5 Engine tương tác tại học phần <code>UET · IS2099</code> hoặc đọc phần bài giảng mẫu.
          </p>
          <Button variant="accent" size="md" onClick={onGoLearn} className="min-h-[44px] cursor-pointer">
            Quay về Bài giảng
          </Button>
        </Surface>
      </div>
    );
  }

  return (
    <div
      className="w-full min-w-0 mx-auto max-w-[1320px] px-3 sm:px-6 py-5 sm:py-7 space-y-5 pb-20"
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      <Surface className="p-4 sm:p-5 space-y-3.5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
          <div className="min-w-0 max-w-full">
            <div
              className="text-xs font-bold uppercase tracking-wider break-words"
              style={{ color: 'var(--accent-primary)' }}
            >
              Phòng Thí nghiệm Tương tác Tự do · {course.code}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight break-words">
              Thử nghiệm Tự do Không Ràng buộc Bài học
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
            <Select
              value={activeLab.id}
              onValueChange={(nextId) => {
                if (typeof nextId === 'string' && nextId) {
                  setSelectedLabId(nextId);
                }
              }}
            >
              <SelectTrigger
                aria-label="Chọn phòng Lab"
                data-testid="labs-select"
                glass={{ radius: 18, blur: 1, refraction: 44, bezel: 12 }}
                className="min-h-[44px] min-w-0 w-full sm:w-auto sm:min-w-[210px] max-w-full cursor-pointer"
              >
                <SelectValue>{activeLab.title}</SelectValue>
              </SelectTrigger>
              <SelectContent align="end" sideOffset={6} className="w-[min(340px,calc(100vw-24px))]">
                <SelectGroup>
                  <SelectGroupLabel>Phòng Lab · {course.shortTitle}</SelectGroupLabel>
                  {course.labs.map((lab) => (
                    <SelectItem
                      key={lab.id}
                      value={lab.id}
                      label={lab.title}
                      className="min-h-[40px] py-1.5 cursor-pointer"
                    >
                      <span className="flex flex-col min-w-0">
                        <span className="text-[13px] font-semibold truncate">{lab.title}</span>
                        <small className="text-[11px] opacity-75 truncate">{lab.badge}</small>
                      </span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <span
              className="font-mono text-xs px-2.5 py-1 rounded-full border"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              {activeLab.badge}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {course.labs.map((lab) => {
            const active = lab.id === activeLab.id;
            return (
              <Button
                key={lab.id}
                type="button"
                variant={active ? 'accent' : 'glass'}
                size="sm"
                glass={{ radius: 14 }}
                onClick={() => setSelectedLabId(lab.id)}
                className="min-h-[44px] sm:min-h-[36px] text-xs font-semibold cursor-pointer"
              >
                {lab.title}
              </Button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          {activeLab.subtitle}
        </p>
      </Surface>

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
            <Surface className="p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Chọn câu trong ngân hàng ({essayQuestions.length} câu · không cộng Study Streak)
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Select
                    value={activeEssayQuestion.id}
                    onValueChange={(nextId) => {
                      if (typeof nextId === 'string' && nextId) {
                        setSelectedEssayQuestionId(nextId);
                      }
                    }}
                  >
                    <SelectTrigger
                      aria-label="Chọn câu ôn trong ngân hàng"
                      data-testid="essay-lab-question-select"
                      glass={{ radius: 16, blur: 1, refraction: 44, bezel: 12 }}
                      className="min-h-[44px] sm:min-h-[36px] min-w-[170px] cursor-pointer"
                    >
                      <SelectValue>{`Câu ${activeEssayQuestion.sourceNumber}`}</SelectValue>
                    </SelectTrigger>
                    <SelectContent align="end" sideOffset={6} className="w-[min(320px,calc(100vw-24px))]">
                      <SelectGroup>
                        <SelectGroupLabel>Ngân hàng {essayQuestions.length} câu</SelectGroupLabel>
                        {essayQuestions.map((q) => (
                          <SelectItem
                            key={q.id}
                            value={q.id}
                            label={`Câu ${q.sourceNumber}`}
                            className="min-h-[40px] py-1.5 cursor-pointer"
                          >
                            <span className="truncate">
                              Câu {q.sourceNumber} · {q.prompt}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>

                  <Button
                    type="button"
                    variant="accent"
                    size="sm"
                    glass={{ radius: 14 }}
                    onClick={handleDrawRandomLabQuestion}
                    className="min-h-[44px] sm:min-h-[36px] text-xs font-bold cursor-pointer"
                  >
                    <ShuffleIcon className="w-3.5 h-3.5" aria-hidden />
                    <span>Bốc nhanh 1 câu</span>
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {essayQuestions.map((q) => {
                  const active = q.id === activeEssayQuestion.id;
                  return (
                    <Button
                      key={q.id}
                      type="button"
                      variant={active ? 'accent' : 'glass'}
                      size="sm"
                      glass={{ radius: 12 }}
                      onClick={() => setSelectedEssayQuestionId(q.id)}
                      className="min-h-[44px] sm:min-h-[34px] text-xs font-semibold cursor-pointer"
                    >
                      Câu {q.sourceNumber}
                    </Button>
                  );
                })}
              </div>
            </Surface>

            <Surface className="overflow-hidden">
              <EssayRecallWorkspace question={activeEssayQuestion} />
            </Surface>
          </div>
        )}
      </div>
    </div>
  );
};
