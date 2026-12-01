import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  Lightbulb,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { getCriteriaForBlock } from '../../domain/essay/rubric';
import type {
  EssayBlock,
  EssayBlockRole,
  EssayGrade,
  EssayQuestion,
} from '../../domain/essay/types';
import {
  describeEssayError,
  requestEssayGrade,
} from '../../platform/essay/gradeEssayClient';
import {
  createInitialBlockDraft,
  type EssayBlockDraft,
  type EssayPracticeDraft,
  type EssayReadingMode,
  readPracticeDraft,
  writePracticeDraft,
} from '../../platform/essay/practiceDraft';
import { RichText } from '../common/RichText';
import { SplitStudyWorkspace } from '../layout/SplitStudyWorkspace';
import { EssayRubricFeedback } from './EssayRubricFeedback';
import { RichEssayEditor } from './RichEssayEditor';

export interface EssayRecallWorkspaceProps {
  question: EssayQuestion;
  isCompleted?: boolean;
  onComplete?: () => void;
}

interface RoleTheme {
  label: string;
  accentHex: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
}

const ROLE_THEME: Record<EssayBlockRole, RoleTheme> = {
  concept: {
    label: 'Khái niệm & mục tiêu',
    accentHex: '#2563EB',
    badgeBg: 'rgb(37 99 235 / 0.12)',
    badgeBorder: 'rgb(37 99 235 / 0.35)',
    badgeText: 'var(--accent-primary)',
  },
  characteristics: {
    label: 'Bản chất & đặc điểm',
    accentHex: '#0D9488',
    badgeBg: 'var(--success-bg)',
    badgeBorder: 'var(--success-border)',
    badgeText: 'var(--success-text)',
  },
  conditions: {
    label: 'Điều kiện & nguyên nhân',
    accentHex: '#D97706',
    badgeBg: 'var(--coach-bg)',
    badgeBorder: 'var(--coach-border)',
    badgeText: 'var(--coach-text)',
  },
  application: {
    label: 'Liên hệ & chính sách VN',
    accentHex: '#DC2626',
    badgeBg: 'var(--error-bg)',
    badgeBorder: 'var(--error-border)',
    badgeText: 'var(--error-text)',
  },
};

function renderHighlightedSegments(
  reading: string,
  highlights: readonly string[],
  accentHex: string,
): React.ReactNode[] {
  if (highlights.length === 0) return [reading];

  const uniqueSorted = Array.from(new Set(highlights.filter((h) => h.length > 0))).sort(
    (a, b) => b.length - a.length,
  );
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  let keyCounter = 0;

  while (cursor < reading.length) {
    let bestIndex = -1;
    let bestToken = '';

    for (const token of uniqueSorted) {
      const idx = reading.indexOf(token, cursor);
      if (
        idx !== -1 &&
        (bestIndex === -1 || idx < bestIndex || (idx === bestIndex && token.length > bestToken.length))
      ) {
        bestIndex = idx;
        bestToken = token;
      }
    }

    if (bestIndex === -1) {
      nodes.push(reading.slice(cursor));
      break;
    }

    if (bestIndex > cursor) {
      nodes.push(reading.slice(cursor, bestIndex));
    }

    nodes.push(
      <mark
        key={`hl-${keyCounter}`}
        className="rounded px-1 py-0.5 font-semibold"
        style={{
          backgroundColor: `${accentHex}22`,
          color: 'var(--text-primary)',
          borderBottom: `2px solid ${accentHex}`,
        }}
      >
        {bestToken}
      </mark>,
    );
    keyCounter += 1;
    cursor = bestIndex + bestToken.length;
  }

  return nodes;
}

function renderMnemonicImageBox(block: EssayBlock) {
  if (!block.mnemonicImage) return null;
  return (
    <div
      className="rounded-lg overflow-hidden border"
      style={{
        backgroundColor: '#FAF8F3',
        borderColor: 'var(--coach-border)',
      }}
    >
      <img
        src={block.mnemonicImage}
        alt={`Minh họa nhớ ảnh: ${block.mnemonic}`}
        loading="lazy"
        className="w-full max-h-56 object-contain mx-auto block"
      />
    </div>
  );
}

function getBlockDraft(draft: EssayPracticeDraft, blockId: string): EssayBlockDraft {
  return draft.blocks[blockId] ?? createInitialBlockDraft();
}

function isBlockGradeValid(
  blockDraft: EssayBlockDraft,
  rubricVersion: string,
): boolean {
  return Boolean(
    blockDraft.grade &&
      blockDraft.grade.source !== 'blank' &&
      blockDraft.grade.rubricVersion === rubricVersion &&
      blockDraft.gradedRevision === blockDraft.revision &&
      blockDraft.answerText.trim().length > 0,
  );
}

function getBlockMaxUnits(question: EssayQuestion, blockId: string): number {
  return getCriteriaForBlock(question, blockId).reduce((sum, c) => sum + c.metUnits, 0);
}

function formatPointsFromUnits(units: number): string {
  return ((units / 1000) * 10).toFixed(2);
}

export const EssayRecallWorkspace: React.FC<EssayRecallWorkspaceProps> = ({
  question,
  isCompleted = false,
  onComplete,
}) => {
  const blockIds = useMemo(() => question.blocks.map((b) => b.id), [question.blocks]);

  const [draftState, setDraftState] = useState<{
    questionId: string;
    draft: EssayPracticeDraft;
  }>(() => ({
    questionId: question.id,
    draft: readPracticeDraft(question.id, blockIds),
  }));

  const [mobileTab, setMobileTab] = useState<'story' | 'workbench'>('story');
  const [activeBlockId, setActiveBlockId] = useState<string>(
    () => question.blocks[0]?.id ?? '',
  );
  const [focusEditorBlockId, setFocusEditorBlockId] = useState<string | null>(null);
  const [peekBlockId, setPeekBlockId] = useState<string | null>(null);
  const [selfOpenBlocks, setSelfOpenBlocks] = useState<Record<string, boolean>>({});
  const [gradingBlockId, setGradingBlockId] = useState<string | null>(null);
  const [blockStatus, setBlockStatus] = useState<Record<string, string>>({});
  const [blockErrors, setBlockErrors] = useState<Record<string, string | null>>({});
  const [localCompleted, setLocalCompleted] = useState<boolean>(isCompleted);

  const peekBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const readingBlockRefs = useRef<Record<string, HTMLElement | null>>({});
  const peekTimerRef = useRef<number | null>(null);
  const abortControllersRef = useRef<Record<string, AbortController>>({});
  const inFlightMetaRef = useRef<
    Record<string, { questionId: string; revision: number }>
  >({});

  const draft = draftState.draft;
  const latestDraftRef = useRef<{
    questionId: string;
    blocks: Record<string, EssayBlockDraft>;
  }>({
    questionId: draftState.questionId,
    blocks: draft.blocks,
  });
  latestDraftRef.current = {
    questionId: draftState.questionId,
    blocks: draft.blocks,
  };

  const abortAllRequests = () => {
    for (const controller of Object.values(abortControllersRef.current)) {
      controller.abort();
    }
    abortControllersRef.current = {};
    inFlightMetaRef.current = {};
  };

  const clearPeekTimer = () => {
    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
  };

  useEffect(() => {
    setLocalCompleted(isCompleted);
  }, [isCompleted, question.id]);

  // Reset per-question state cleanly on question change
  useEffect(() => {
    abortAllRequests();
    clearPeekTimer();

    const loaded = readPracticeDraft(question.id, blockIds);
    setDraftState({ questionId: question.id, draft: loaded });
    setMobileTab('story');
    setActiveBlockId(question.blocks[0]?.id ?? '');
    setFocusEditorBlockId(null);
    setPeekBlockId(null);
    setSelfOpenBlocks({});
    setGradingBlockId(null);
    setBlockStatus({});
    setBlockErrors({});
  }, [question.id, question.blocks, blockIds]);

  // Persist current question draft only when state matches active question
  useEffect(() => {
    if (draftState.questionId === question.id) {
      writePracticeDraft(question.id, draftState.draft);
    }
  }, [question.id, draftState]);

  useEffect(() => {
    return () => {
      clearPeekTimer();
      abortAllRequests();
    };
  }, []);

  const updateBlockDraft = (
    blockId: string,
    updater: (prevBlock: EssayBlockDraft) => EssayBlockDraft,
  ) => {
    setDraftState((prev) => {
      if (prev.questionId !== question.id) return prev;
      const currentBlock = getBlockDraft(prev.draft, blockId);
      return {
        questionId: prev.questionId,
        draft: {
          ...prev.draft,
          blocks: {
            ...prev.draft.blocks,
            [blockId]: updater(currentBlock),
          },
        },
      };
    });
  };

  const handleSetReadingMode = (mode: EssayReadingMode) => {
    setDraftState((prev) => {
      if (prev.questionId !== question.id) return prev;
      return {
        questionId: prev.questionId,
        draft: {
          ...prev.draft,
          readingMode: mode,
        },
      };
    });
  };

  const handleOpenBlockEditor = (blockId: string) => {
    setActiveBlockId(blockId);
    setFocusEditorBlockId(blockId);
    setPeekBlockId((current) => (current === blockId ? null : current));
    updateBlockDraft(blockId, (prevBlock) => ({
      ...prevBlock,
      phase: prevBlock.grade ? 'feedback' : 'writing',
    }));
  };

  const handleReturnBlockToReading = (blockId: string) => {
    abortControllersRef.current[blockId]?.abort();
    delete abortControllersRef.current[blockId];
    delete inFlightMetaRef.current[blockId];
    if (gradingBlockId === blockId) {
      setGradingBlockId(null);
    }
    if (peekBlockId === blockId) {
      clearPeekTimer();
      setPeekBlockId(null);
    }
    setFocusEditorBlockId((curr) => (curr === blockId ? null : curr));
    setSelfOpenBlocks((prev) => ({ ...prev, [blockId]: false }));
    setBlockErrors((prev) => ({ ...prev, [blockId]: null }));
    setBlockStatus((prev) => ({ ...prev, [blockId]: '' }));
    updateBlockDraft(blockId, (prevBlock) => ({
      ...prevBlock,
      phase: 'reading',
    }));
  };

  const handleBlockAnswerChange = (
    blockId: string,
    nextHtml: string,
    nextText: string,
  ) => {
    abortControllersRef.current[blockId]?.abort();
    delete abortControllersRef.current[blockId];
    delete inFlightMetaRef.current[blockId];
    if (gradingBlockId === blockId) {
      setGradingBlockId(null);
    }
    setBlockErrors((prev) => ({ ...prev, [blockId]: null }));
    updateBlockDraft(blockId, (prevBlock) => ({
      ...prevBlock,
      answerHtml: nextHtml,
      answerText: nextText,
      revision: prevBlock.revision + 1,
    }));
  };

  const handleOpenPeek = (blockId: string) => {
    clearPeekTimer();
    setPeekBlockId(blockId);
    updateBlockDraft(blockId, (prevBlock) => ({
      ...prevBlock,
      peekCount: prevBlock.peekCount + 1,
    }));
    peekTimerRef.current = window.setTimeout(() => {
      setPeekBlockId(null);
      peekTimerRef.current = null;
      peekBtnRefs.current[blockId]?.focus();
    }, 3000);
  };

  const handleClosePeek = (blockId: string) => {
    clearPeekTimer();
    setPeekBlockId(null);
    peekBtnRefs.current[blockId]?.focus();
  };

  const handleGradeBlockWithGroq = async (block: EssayBlock) => {
    const blockDraft = getBlockDraft(draft, block.id);
    const trimmed = blockDraft.answerText.trim();
    if (!trimmed) {
      setBlockStatus((prev) => ({
        ...prev,
        [block.id]: 'Phần viết đang trống. Hãy viết từ các từ khóa trước khi chấm.',
      }));
      setBlockErrors((prev) => ({
        ...prev,
        [block.id]: 'Phần viết đang trống nên chưa gửi tới Groq (0 điểm).',
      }));
      return;
    }

    abortControllersRef.current[block.id]?.abort();
    const controller = new AbortController();
    abortControllersRef.current[block.id] = controller;

    const snapshotQuestionId = question.id;
    const snapshotRevision = blockDraft.revision;
    inFlightMetaRef.current[block.id] = {
      questionId: snapshotQuestionId,
      revision: snapshotRevision,
    };

    setGradingBlockId(block.id);
    setBlockErrors((prev) => ({ ...prev, [block.id]: null }));
    setBlockStatus((prev) => ({
      ...prev,
      [block.id]: 'Đang gửi phần viết tới Groq để chấm theo barem...',
    }));

    const response = await requestEssayGrade(
      {
        questionId: question.id,
        blockId: block.id,
        rubricVersion: question.rubricVersion,
        answer: blockDraft.answerText,
      },
      controller.signal,
    );

    const meta = inFlightMetaRef.current[block.id];
    const currentRevision =
      latestDraftRef.current.blocks[block.id]?.revision ?? -1;

    if (
      controller.signal.aborted ||
      !meta ||
      meta.questionId !== snapshotQuestionId ||
      meta.revision !== snapshotRevision ||
      latestDraftRef.current.questionId !== snapshotQuestionId ||
      currentRevision !== snapshotRevision
    ) {
      return;
    }

    setGradingBlockId((curr) => (curr === block.id ? null : curr));

    if (response.ok) {
      if (peekBlockId === block.id) {
        clearPeekTimer();
        setPeekBlockId(null);
      }
      setSelfOpenBlocks((prev) => ({ ...prev, [block.id]: false }));
      updateBlockDraft(block.id, (prevBlock) => {
        if (prevBlock.revision !== snapshotRevision) return prevBlock;
        return {
          ...prevBlock,
          phase: 'feedback',
          grade: response.grade,
          gradedRevision: snapshotRevision,
        };
      });
      const maxUnits = getBlockMaxUnits(question, block.id);
      setBlockStatus((prev) => ({
        ...prev,
        [block.id]: `Đã chấm xong phần này với Groq: ${response.grade.totalUnits}/${maxUnits} đơn vị barem.`,
      }));
    } else {
      const msg = describeEssayError(response.code, response.message);
      setBlockErrors((prev) => ({ ...prev, [block.id]: msg }));
      setBlockStatus((prev) => ({ ...prev, [block.id]: msg }));
    }
  };

  const handleConfirmBlockSelfGrade = (blockId: string, grade: EssayGrade) => {
    setSelfOpenBlocks((prev) => ({ ...prev, [blockId]: false }));
    setBlockErrors((prev) => ({ ...prev, [blockId]: null }));
    const blockDraft = getBlockDraft(draft, blockId);
    const maxUnits = getBlockMaxUnits(question, blockId);
    updateBlockDraft(blockId, (prevBlock) => ({
      ...prevBlock,
      phase: 'feedback',
      grade,
      gradedRevision: prevBlock.revision,
    }));
    setBlockStatus((prev) => ({
      ...prev,
      [blockId]:
        blockDraft.answerText.trim().length === 0
          ? 'Đã lưu bảng tự chấm (cần viết bài đầy đủ trước khi chốt hoàn thành câu).'
          : `Đã lưu điểm tự chấm: ${grade.totalUnits}/${maxUnits} đơn vị barem.`,
    }));
  };

  const blockSummaries = useMemo(
    () =>
      question.blocks.map((block) => {
        const bd = getBlockDraft(draft, block.id);
        const maxUnits = getBlockMaxUnits(question, block.id);
        const validGrade = isBlockGradeValid(bd, question.rubricVersion);
        const earnedUnits = validGrade && bd.grade ? bd.grade.totalUnits : 0;
        const hasAnyGrade = Boolean(bd.grade);
        const isStale = Boolean(
          bd.grade &&
            (bd.gradedRevision !== bd.revision ||
              bd.grade.rubricVersion !== question.rubricVersion),
        );
        return {
          block,
          bd,
          maxUnits,
          validGrade,
          earnedUnits,
          hasAnyGrade,
          isStale,
        };
      }),
    [question, draft],
  );

  const validGradedCount = blockSummaries.filter((s) => s.validGrade).length;
  const cumulativeUnits = blockSummaries.reduce((sum, s) => sum + s.earnedUnits, 0);
  const allBlocksCompleted =
    blockSummaries.length > 0 && validGradedCount === blockSummaries.length;

  const handleMarkLessonComplete = () => {
    if (!onComplete || !allBlocksCompleted || localCompleted) return;
    setLocalCompleted(true);
    onComplete();
  };

  const focusBlockFromSchematic = (blockId: string) => {
    setActiveBlockId(blockId);
    setMobileTab('story');
    const el = readingBlockRefs.current[blockId];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const storyPane = (
    <div className="space-y-4">
      {/* Header & Reading View Mode Toggle */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              Câu {question.sourceNumber} · Đọc &amp; Viết từng phần nhỏ
            </div>
            <h2 className="text-base sm:text-lg font-bold leading-snug mt-0.5">
              {question.prompt}
            </h2>
          </div>

          <span
            className="text-[11px] font-semibold px-2.5 py-1 rounded-full border shrink-0 tabular-nums"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {validGradedCount}/{question.blocks.length} phần đạt
          </span>
        </div>

        {/* 2-mode reading switcher */}
        <div
          role="group"
          aria-label="Chế độ xem tài liệu"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <button
            type="button"
            aria-pressed={draft.readingMode === 'full'}
            onClick={() => handleSetReadingMode('full')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
            style={{
              backgroundColor:
                draft.readingMode === 'full' ? 'var(--accent-primary)' : 'transparent',
              color:
                draft.readingMode === 'full' ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Bản gốc đầy đủ (LaTeX)</span>
          </button>

          <button
            type="button"
            aria-pressed={draft.readingMode === 'summary'}
            onClick={() => handleSetReadingMode('summary')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
            style={{
              backgroundColor:
                draft.readingMode === 'summary' ? 'var(--accent-primary)' : 'transparent',
              color:
                draft.readingMode === 'summary' ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Tóm tắt nhớ ảnh</span>
          </button>
        </div>
      </div>

      {/* Per-block Reading OR Popped-out Writing Box */}
      <div className="space-y-4">
        {blockSummaries.map(({ block, bd, maxUnits, validGrade, earnedUnits, isStale }) => {
          const theme = ROLE_THEME[block.role];
          const isActive = activeBlockId === block.id;
          const isReading = bd.phase === 'reading';
          const isPeeking = peekBlockId === block.id;
          const isGradingThis = gradingBlockId === block.id;
          const selfOpen = Boolean(selfOpenBlocks[block.id]);
          const errorMsg = blockErrors[block.id];
          const statusMsg = blockStatus[block.id] ?? '';
          const wordCount = bd.answerText.trim()
            ? bd.answerText.trim().split(/\s+/).length
            : 0;

          return (
            <article
              key={block.id}
              ref={(el) => {
                readingBlockRefs.current[block.id] = el;
              }}
              data-block-id={block.id}
              className="rounded-2xl border p-4 space-y-3 transition-colors motion-reduce:transition-none"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderTopColor: isActive ? theme.accentHex : 'var(--border-subtle)',
                borderRightColor: isActive ? theme.accentHex : 'var(--border-subtle)',
                borderBottomColor: isActive ? theme.accentHex : 'var(--border-subtle)',
                borderLeftWidth: '4px',
                borderLeftColor: theme.accentHex,
              }}
            >
              {/* Block header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold leading-snug">{block.label}</h3>
                <div className="flex flex-wrap items-center gap-1.5">
                  {validGrade && (
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-full border tabular-nums"
                      style={{
                        backgroundColor: 'var(--success-bg)',
                        borderColor: 'var(--success-border)',
                        color: 'var(--success-text)',
                      }}
                    >
                      {formatPointsFromUnits(earnedUnits)}/{formatPointsFromUnits(maxUnits)}đ
                    </span>
                  )}
                  <span
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: theme.badgeBg,
                      borderColor: theme.badgeBorder,
                      color: theme.badgeText,
                    }}
                  >
                    {theme.label}
                  </span>
                </div>
              </div>

              {isReading ? (
                <div
                  data-testid={`essay-reading-block-${block.id}`}
                  data-block-id={block.id}
                  className="space-y-3"
                >
                  {draft.readingMode === 'full' ? (
                    <div
                      data-testid={`essay-full-reading-${block.id}`}
                      className="text-sm leading-relaxed space-y-2"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <RichText content={block.fullReading ?? block.reading} />
                    </div>
                  ) : (
                    <div
                      data-testid={`essay-summary-reading-${block.id}`}
                      className="space-y-2.5"
                    >
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {renderHighlightedSegments(
                          block.reading,
                          block.highlights,
                          theme.accentHex,
                        )}
                      </p>

                      <div
                        className="rounded-xl p-2.5 border text-xs space-y-2.5"
                        style={{
                          backgroundColor: 'var(--coach-bg)',
                          borderColor: 'var(--coach-border)',
                          color: 'var(--coach-text)',
                        }}
                      >
                        {renderMnemonicImageBox(block)}
                        <div className="flex items-start gap-2">
                          <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>{block.mnemonic}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => handleOpenBlockEditor(block.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: '#FFFFFF',
                      }}
                    >
                      <span>Đã đọc xong · Mở box viết</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  data-testid={`essay-keyword-block-${block.id}`}
                  data-block-id={block.id}
                  className="space-y-3"
                >
                  {/* Keyword header controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: theme.accentHex }}
                      >
                        Từ khóa neo của phần này
                      </span>
                      <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        Xem nhanh: <strong className="tabular-nums">{bd.peekCount}</strong>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        ref={(el) => {
                          peekBtnRefs.current[block.id] = el;
                        }}
                        type="button"
                        onClick={() =>
                          isPeeking ? handleClosePeek(block.id) : handleOpenPeek(block.id)
                        }
                        aria-label={`Xem lại 3 giây (${block.label})`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer"
                        style={{
                          backgroundColor: isPeeking ? 'var(--coach-bg)' : 'var(--bg-canvas)',
                          borderColor: isPeeking
                            ? 'var(--coach-border)'
                            : 'var(--border-subtle)',
                          color: isPeeking ? 'var(--coach-text)' : 'var(--text-secondary)',
                        }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{isPeeking ? 'Đóng xem nhanh' : 'Xem lại 3 giây'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleReturnBlockToReading(block.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Mở lại bản đọc</span>
                      </button>
                    </div>
                  </div>

                  {/* Keywords list */}
                  <ul className="flex flex-wrap gap-1.5">
                    {block.keywords.map((kw) => (
                      <li
                        key={kw}
                        className="text-xs px-2.5 py-1 rounded-lg border font-medium"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {kw}
                      </li>
                    ))}
                  </ul>

                  {/* 3-second transient peek */}
                  {isPeeking && (
                    <div
                      className="rounded-xl p-3 border space-y-2 text-xs"
                      style={{
                        backgroundColor: 'var(--coach-bg)',
                        borderColor: 'var(--coach-border)',
                        color: 'var(--coach-text)',
                      }}
                    >
                      <div className="font-bold">Xem nhanh (tự ẩn sau 3 giây):</div>
                      <div style={{ color: 'var(--text-primary)' }}>
                        {draft.readingMode === 'full' && block.fullReading ? (
                          <RichText content={block.fullReading} />
                        ) : (
                          <p>{block.reading}</p>
                        )}
                      </div>
                      {renderMnemonicImageBox(block)}
                      <p className="italic">{block.mnemonic}</p>
                    </div>
                  )}

                  {/* Popped-out per-block RichEssayEditor */}
                  <div
                    data-testid={`essay-editor-block-${block.id}`}
                    className="rounded-xl border p-3 space-y-2.5"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span
                        className="font-semibold"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Nội dung phần này sẽ gửi tới Groq khi bạn bấm Chấm phần này.
                      </span>
                      <span
                        className="font-mono tabular-nums"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {wordCount} từ · {bd.answerText.length} ký tự
                      </span>
                    </div>

                    <RichEssayEditor
                      ariaLabel={`Bài viết phần ${block.label}`}
                      valueHtml={bd.answerHtml}
                      onChange={({ html, text }) =>
                        handleBlockAnswerChange(block.id, html, text)
                      }
                      autoFocus={focusEditorBlockId === block.id}
                      minHeightClassName="min-h-[140px]"
                      placeholder="Từ các từ khóa neo phía trên, viết lại đầy đủ luận điểm của phần này bằng văn phong học thuật của bạn..."
                    />

                    <div
                      role="status"
                      aria-live="polite"
                      className="text-xs min-h-4"
                      style={{
                        color: errorMsg ? 'var(--coach-text)' : 'var(--text-secondary)',
                      }}
                    >
                      {statusMsg}
                    </div>

                    {errorMsg && (
                      <div
                        className="rounded-xl p-2.5 border text-xs flex flex-wrap items-center justify-between gap-2"
                        style={{
                          backgroundColor: 'var(--coach-bg)',
                          borderColor: 'var(--coach-border)',
                          color: 'var(--coach-text)',
                        }}
                      >
                        <span className="flex-1 min-w-0">{errorMsg}</span>
                        <button
                          type="button"
                          onClick={() => handleGradeBlockWithGroq(block)}
                          disabled={isGradingThis}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--coach-border)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Thử lại</span>
                        </button>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleGradeBlockWithGroq(block)}
                        disabled={isGradingThis}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-60"
                        style={{
                          backgroundColor: 'var(--accent-primary)',
                          color: '#FFFFFF',
                        }}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>
                          {isGradingThis ? 'Đang chấm...' : 'Chấm phần này với Groq'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSelfOpenBlocks((prev) => ({
                            ...prev,
                            [block.id]: !prev[block.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Tự chấm phần này</span>
                      </button>
                    </div>
                  </div>

                  {(bd.phase === 'feedback' || selfOpen || Boolean(bd.grade)) && (
                    <EssayRubricFeedback
                      question={question}
                      blockId={block.id}
                      grade={bd.grade}
                      isStale={isStale}
                      forceSelfMode={selfOpen}
                      onConfirmSelfGrade={(grade) =>
                        handleConfirmBlockSelfGrade(block.id, grade)
                      }
                      onReviewBlock={() => handleOpenPeek(block.id)}
                    />
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );

  const workbenchPane = (
    <div className="space-y-4">
      {/* Cumulative Progress & Completion Card */}
      <div
        className="rounded-2xl border p-4 space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              Tiến độ từng phần · Tổng hợp câu
            </div>
            <div className="text-lg font-bold tabular-nums mt-0.5">
              Tổng điểm tích lũy: {formatPointsFromUnits(cumulativeUnits)} / 10.00
              <span
                className="ml-2 text-xs font-normal"
                style={{ color: 'var(--text-muted)' }}
              >
                ({cumulativeUnits}/1000 đơn vị)
              </span>
            </div>
          </div>

          {onComplete && (
            <button
              type="button"
              disabled={!allBlocksCompleted || localCompleted}
              onClick={handleMarkLessonComplete}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: localCompleted
                  ? 'var(--success-bg)'
                  : 'var(--accent-primary)',
                borderColor: localCompleted
                  ? 'var(--success-border)'
                  : 'var(--accent-primary)',
                color: localCompleted ? 'var(--success-text)' : '#FFFFFF',
              }}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{localCompleted ? 'Đã hoàn thành bài' : 'Hoàn thành bài'}</span>
            </button>
          )}
        </div>

        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Học đến khối ý nào, bấm <strong>Đã đọc xong · Mở box viết</strong> ngay bên dưới khối đó để soạn thảo và chấm điểm trực tiếp phần nhỏ vừa đọc.
        </p>
      </div>

      {/* SVG Image Memory Map & Interactive Block Navigator */}
      <div
        className="rounded-2xl border p-4 space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div>
          <div
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: 'var(--accent-primary)' }}
          >
            Bản đồ trí nhớ hình ảnh (Image Memory)
          </div>
          <h3 className="text-sm sm:text-base font-bold">
            Sơ đồ {question.blocks.length} khối ý · Bấm nút để nhảy tới từng phần
          </h3>
        </div>

        <svg
          role="img"
          aria-label={`Sơ đồ cấu trúc ý Câu ${question.sourceNumber}`}
          viewBox={`0 0 720 ${Math.max(180, question.blocks.length * 64 + 32)}`}
          className="w-full h-auto rounded-xl border"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <rect
            x="16"
            y="20"
            width="168"
            height="48"
            rx="12"
            fill="var(--accent-primary)"
          />
          <text
            x="100"
            y="49"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="700"
          >
            Câu {question.sourceNumber} · {question.blocks.length} khối ý
          </text>

          {question.blocks.map((block, index) => {
            const theme = ROLE_THEME[block.role];
            const y = 24 + index * 60;
            const x = block.parentId ? 248 : 216;
            const boxWidth = 700 - x;
            const maxChars = block.parentId ? 44 : 48;
            return (
              <g key={block.id}>
                <path
                  d={`M 184 44 C 200 44, 200 ${y + 22}, ${x} ${y + 22}`}
                  fill="none"
                  stroke={theme.accentHex}
                  strokeWidth="2"
                  strokeOpacity="0.6"
                />
                <rect
                  x={x}
                  y={y}
                  width={boxWidth}
                  height="44"
                  rx="10"
                  fill="var(--bg-surface)"
                  stroke={theme.accentHex}
                  strokeWidth="2"
                />
                <text
                  x={x + 14}
                  y={y + 27}
                  fill="var(--text-primary)"
                  fontSize="12.5"
                  fontWeight="600"
                >
                  {block.label.length > maxChars
                    ? `${block.label.slice(0, maxChars - 1)}…`
                    : block.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="space-y-2">
          {blockSummaries.map(({ block, bd, maxUnits, validGrade, earnedUnits }) => {
            const theme = ROLE_THEME[block.role];
            const isActive = activeBlockId === block.id;
            const statusText = validGrade
              ? `Đã chấm · ${formatPointsFromUnits(earnedUnits)}/${formatPointsFromUnits(maxUnits)}đ`
              : bd.phase === 'reading'
                ? 'Chưa mở viết'
                : 'Đang viết';
            return (
              <button
                key={block.id}
                type="button"
                data-testid={`essay-schematic-node-${block.id}`}
                data-block-id={block.id}
                onClick={() => focusBlockFromSchematic(block.id)}
                className="w-full text-left rounded-xl border p-3 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                  borderTopColor: isActive ? theme.accentHex : 'var(--border-subtle)',
                  borderRightColor: isActive ? theme.accentHex : 'var(--border-subtle)',
                  borderBottomColor: isActive ? theme.accentHex : 'var(--border-subtle)',
                  borderLeftWidth: '4px',
                  borderLeftColor: theme.accentHex,
                }}
              >
                <span className="text-xs sm:text-sm font-semibold min-w-0 flex-1">
                  {block.label}
                </span>
                <span
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-full border shrink-0 tabular-nums"
                  style={{
                    backgroundColor: validGrade ? 'var(--success-bg)' : theme.badgeBg,
                    borderColor: validGrade ? 'var(--success-border)' : theme.badgeBorder,
                    color: validGrade ? 'var(--success-text)' : theme.badgeText,
                  }}
                >
                  {statusText}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <SplitStudyWorkspace
      storyPane={storyPane}
      workbenchPane={workbenchPane}
      hasActiveChallenge={validGradedCount > 0}
      storyTabLabel="Đọc & Viết theo phần"
      workbenchTabLabel="Sơ đồ & Tổng điểm"
      activeMobileTab={mobileTab}
      onMobileTabChange={setMobileTab}
    />
  );
};
