import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  Lightbulb,
  PencilLine,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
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
  type EssayPracticeDraft,
  readPracticeDraft,
  writePracticeDraft,
} from '../../platform/essay/practiceDraft';
import { SplitStudyWorkspace } from '../layout/SplitStudyWorkspace';
import { EssayRubricFeedback } from './EssayRubricFeedback';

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
      if (idx !== -1 && (bestIndex === -1 || idx < bestIndex || (idx === bestIndex && token.length > bestToken.length))) {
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

export const EssayRecallWorkspace: React.FC<EssayRecallWorkspaceProps> = ({
  question,
  isCompleted = false,
  onComplete,
}) => {
  const [draft, setDraft] = useState<EssayPracticeDraft>(() =>
    readPracticeDraft(question.id),
  );
  const [mobileTab, setMobileTab] = useState<'story' | 'workbench'>(() =>
    readPracticeDraft(question.id).phase === 'reading' ? 'story' : 'workbench',
  );
  const [activeBlockId, setActiveBlockId] = useState<string>(
    () => question.blocks[0]?.id ?? '',
  );
  const [peekBlockId, setPeekBlockId] = useState<string | null>(null);
  const [reviewBlockId, setReviewBlockId] = useState<string | null>(null);
  const [selfGradingOpen, setSelfGradingOpen] = useState<boolean>(false);
  const [isGrading, setIsGrading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [localCompleted, setLocalCompleted] = useState<boolean>(isCompleted);

  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const peekBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const readingBlockRefs = useRef<Record<string, HTMLElement | null>>({});
  const peekTimerRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const inFlightMetaRef = useRef<{ questionId: string; revision: number } | null>(null);
  const latestDraftRef = useRef<{ questionId: string; revision: number }>({
    questionId: question.id,
    revision: draft.revision,
  });
  latestDraftRef.current = { questionId: question.id, revision: draft.revision };
  const shouldFocusEditorRef = useRef<boolean>(false);

  const clearPeekTimer = () => {
    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
  };

  useEffect(() => {
    setLocalCompleted(isCompleted);
  }, [isCompleted, question.id]);

  // Reset state cleanly when question changes
  useEffect(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    inFlightMetaRef.current = null;
    clearPeekTimer();

    const loaded = readPracticeDraft(question.id);
    setDraft(loaded);
    setMobileTab(loaded.phase === 'reading' ? 'story' : 'workbench');
    setActiveBlockId(question.blocks[0]?.id ?? '');
    setPeekBlockId(null);
    setReviewBlockId(null);
    setSelfGradingOpen(false);
    setIsGrading(false);
    setStatusMessage('');
    setErrorBanner(null);
  }, [question.id, question.blocks]);

  // Cleanup timers and pending requests on unmount
  useEffect(() => {
    return () => {
      clearPeekTimer();
      abortControllerRef.current?.abort();
    };
  }, []);

  // Persist draft cleanly
  useEffect(() => {
    writePracticeDraft(question.id, draft);
  }, [question.id, draft]);

  // Focus editor after entering writing phase
  useEffect(() => {
    if (draft.phase === 'writing' && shouldFocusEditorRef.current) {
      shouldFocusEditorRef.current = false;
      editorRef.current?.focus();
    }
  }, [draft.phase]);

  const wordCount = useMemo(() => {
    const trimmed = draft.answer.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [draft.answer]);

  const hasValidCurrentGrade = Boolean(
    draft.answer.trim().length > 0 &&
      draft.grade &&
      draft.grade.source !== 'blank' &&
      draft.grade.rubricVersion === question.rubricVersion &&
      draft.gradedRevision === draft.revision,
  );

  const isGradeStale = Boolean(
    draft.grade &&
      (draft.grade.rubricVersion !== question.rubricVersion ||
        draft.gradedRevision !== draft.revision),
  );

  const handleStartWriting = () => {
    clearPeekTimer();
    setPeekBlockId(null);
    setReviewBlockId(null);
    shouldFocusEditorRef.current = true;
    setMobileTab('workbench');
    setDraft((prev) => ({
      ...prev,
      phase: 'writing',
    }));
  };

  const handleBackToReading = () => {
    clearPeekTimer();
    setPeekBlockId(null);
    setReviewBlockId(null);
    setMobileTab('story');
    setDraft((prev) => ({
      ...prev,
      phase: 'reading',
    }));
  };

  const handleAnswerChange = (nextAnswer: string) => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    inFlightMetaRef.current = null;
    setIsGrading(false);
    setErrorBanner(null);
    setDraft((prev) => ({
      ...prev,
      answer: nextAnswer,
      revision: prev.revision + 1,
    }));
  };

  const handleOpenPeek = (blockId: string) => {
    clearPeekTimer();
    setPeekBlockId(blockId);
    setDraft((prev) => ({
      ...prev,
      peekCount: prev.peekCount + 1,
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

  const handleGradeWithGroq = async () => {
    const trimmed = draft.answer.trim();
    if (!trimmed) {
      setStatusMessage('Bài viết đang trống. Hãy tự viết lại từ các từ khóa trước khi chấm.');
      setErrorBanner('Bài viết đang trống nên chưa gửi tới Groq (0 điểm).');
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const snapshotQuestionId = question.id;
    const snapshotRevision = draft.revision;
    inFlightMetaRef.current = {
      questionId: snapshotQuestionId,
      revision: snapshotRevision,
    };

    setIsGrading(true);
    setErrorBanner(null);
    setStatusMessage('Đang gửi bài viết tới Groq để chấm theo barem...');

    const response = await requestEssayGrade(
      {
        questionId: question.id,
        rubricVersion: question.rubricVersion,
        answer: draft.answer,
      },
      controller.signal,
    );

    // Guard stale promise completion after question switch, edit, or abort
    if (
      controller.signal.aborted ||
      !inFlightMetaRef.current ||
      inFlightMetaRef.current.questionId !== snapshotQuestionId ||
      inFlightMetaRef.current.revision !== snapshotRevision ||
      latestDraftRef.current.questionId !== snapshotQuestionId ||
      latestDraftRef.current.revision !== snapshotRevision
    ) {
      return;
    }

    setIsGrading(false);

    if (response.ok) {
      clearPeekTimer();
      setPeekBlockId(null);
      setSelfGradingOpen(false);
      setDraft((prev) => {
        if (prev.revision !== snapshotRevision) return prev;
        return {
          ...prev,
          phase: 'feedback',
          grade: response.grade,
          gradedRevision: snapshotRevision,
        };
      });
      const scaledScore = (response.grade.totalUnits / 100).toFixed(2);
      setStatusMessage(`Đã chấm xong với Groq: đạt ${scaledScore} / 10.00 điểm.`);
    } else {
      const msg = describeEssayError(response.code, response.message);
      setErrorBanner(msg);
      setStatusMessage(msg);
      setSelfGradingOpen(true);
    }
  };

  const handleConfirmSelfGrade = (grade: EssayGrade) => {
    clearPeekTimer();
    setPeekBlockId(null);
    setErrorBanner(null);
    setSelfGradingOpen(false);
    setDraft((prev) => ({
      ...prev,
      phase: 'feedback',
      grade,
      gradedRevision: prev.revision,
    }));
    setStatusMessage(
      `Đã xác nhận tự chấm barem: ${(grade.totalUnits / 100).toFixed(2)} / 10.00 điểm.`,
    );
  };

  const handleEditAgain = () => {
    clearPeekTimer();
    setPeekBlockId(null);
    setReviewBlockId(null);
    shouldFocusEditorRef.current = true;
    setMobileTab('workbench');
    setDraft((prev) => ({
      ...prev,
      phase: 'writing',
    }));
  };

  const handleMarkLessonComplete = () => {
    if (!onComplete || !hasValidCurrentGrade || localCompleted) return;
    setLocalCompleted(true);
    onComplete();
  };

  const selectSchematicBlock = (blockId: string) => {
    setActiveBlockId(blockId);
    setMobileTab('story');
    const el = readingBlockRefs.current[blockId];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    }
  };

  const reviewBlock: EssayBlock | undefined = reviewBlockId
    ? question.blocks.find((b) => b.id === reviewBlockId)
    : undefined;

  const storyPane =
    draft.phase === 'reading' ? (
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent-primary)',
              }}
            >
              Câu {question.sourceNumber} · Đọc & Nhớ hình ảnh
            </span>
            <span
              className="text-xs font-medium"
              style={{ color: 'var(--text-muted)' }}
            >
              {question.rubricLabel}
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-bold leading-snug">
            {question.prompt}
          </h2>

          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {question.sourceNote}
          </p>
        </div>

        <div className="space-y-3.5">
          {question.blocks.map((block) => {
            const theme = ROLE_THEME[block.role];
            const isActive = activeBlockId === block.id;
            return (
              <article
                key={block.id}
                ref={(el) => {
                  readingBlockRefs.current[block.id] = el;
                }}
                data-testid={`essay-reading-block-${block.id}`}
                data-block-id={block.id}
                className="rounded-2xl border p-4 space-y-2.5 transition-colors motion-reduce:transition-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: isActive ? theme.accentHex : 'var(--border-subtle)',
                  borderLeftWidth: '4px',
                  borderLeftColor: theme.accentHex,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold leading-snug">{block.label}</h3>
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

                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {renderHighlightedSegments(block.reading, block.highlights, theme.accentHex)}
                </p>

                <div
                  className="rounded-xl p-2.5 border text-xs flex items-start gap-2"
                  style={{
                    backgroundColor: 'var(--coach-bg)',
                    borderColor: 'var(--coach-border)',
                    color: 'var(--coach-text)',
                  }}
                >
                  <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{block.mnemonic}</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleStartWriting}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
          >
            <span>Đã đọc, bắt đầu viết</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    ) : (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              Câu {question.sourceNumber} · Khung từ khóa theo ý
            </div>
            <h2 className="text-sm sm:text-base font-bold leading-snug mt-0.5">
              {question.prompt}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleBackToReading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Mở lại bản đọc</span>
          </button>
        </div>

        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Số lần xem nhanh trong lượt: <strong className="tabular-nums">{draft.peekCount}</strong>
        </div>

        <div className="space-y-3">
          {question.blocks.map((block) => {
            const theme = ROLE_THEME[block.role];
            const isPeeking = peekBlockId === block.id;

            return (
              <div
                key={block.id}
                data-testid={`essay-keyword-block-${block.id}`}
                data-block-id={block.id}
                className="rounded-2xl border p-3.5 space-y-2.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  borderLeftWidth: '4px',
                  borderLeftColor: theme.accentHex,
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="text-xs sm:text-sm font-bold">{block.label}</div>
                    <span
                      className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: theme.badgeBg,
                        borderColor: theme.badgeBorder,
                        color: theme.badgeText,
                      }}
                    >
                      {theme.label}
                    </span>
                  </div>

                  <button
                    ref={(el) => {
                      peekBtnRefs.current[block.id] = el;
                    }}
                    type="button"
                    onClick={() => (isPeeking ? handleClosePeek(block.id) : handleOpenPeek(block.id))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer shrink-0"
                    style={{
                      backgroundColor: isPeeking ? 'var(--coach-bg)' : 'var(--bg-subtle)',
                      borderColor: isPeeking ? 'var(--coach-border)' : 'var(--border-subtle)',
                      color: isPeeking ? 'var(--coach-text)' : 'var(--text-primary)',
                    }}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{isPeeking ? 'Đóng xem nhanh' : 'Xem lại 3 giây'}</span>
                  </button>
                </div>

                <ul className="flex flex-wrap gap-1.5" aria-label={`Từ khóa ${block.label}`}>
                  {block.keywords.map((kw) => (
                    <li
                      key={kw}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium border"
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

                {isPeeking && (
                  <div
                    className="rounded-xl p-3 border space-y-1.5 text-xs"
                    style={{
                      backgroundColor: 'var(--coach-bg)',
                      borderColor: 'var(--coach-border)',
                      color: 'var(--coach-text)',
                    }}
                  >
                    <div className="font-bold">Xem nhanh (tự ẩn sau 3 giây):</div>
                    <p style={{ color: 'var(--text-primary)' }}>{block.reading}</p>
                    <p className="italic">{block.mnemonic}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );

  const workbenchPane =
    draft.phase === 'reading' ? (
      <div className="space-y-4">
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
                Bản đồ trí nhớ hình ảnh (Image Memory)
              </div>
              <h3 className="text-sm sm:text-base font-bold">
                Chụp bố cục {question.blocks.length} khối ý trước khi ẩn văn bản
              </h3>
            </div>
            <button
              type="button"
              onClick={handleStartWriting}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
            >
              <span>Đã đọc, bắt đầu viết</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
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
                    strokeWidth="2.5"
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
                    x={x + 12}
                    y={y + 26}
                    fill="var(--text-primary)"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {block.label.slice(0, maxChars)}
                    {block.label.length > maxChars ? '…' : ''}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="space-y-1.5" role="list" aria-label="Danh sách nút sơ đồ tương tác">
            {question.blocks.map((block) => {
              const theme = ROLE_THEME[block.role];
              const isActive = activeBlockId === block.id;
              return (
                <button
                  key={block.id}
                  type="button"
                  data-testid={`essay-schematic-node-${block.id}`}
                  data-block-id={block.id}
                  onClick={() => selectSchematicBlock(block.id)}
                  className="w-full text-left rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                    borderColor: isActive ? theme.accentHex : 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span className="truncate">{block.label}</span>
                  <span
                    className="text-[11px] shrink-0 px-2 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: theme.badgeBg,
                      borderColor: theme.badgeBorder,
                      color: theme.badgeText,
                    }}
                  >
                    {theme.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    ) : (
      <div className="space-y-4">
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
                {draft.phase === 'feedback' ? 'Pha Phản hồi & Vá lỗ hổng' : 'Pha Viết lại từ Keyword'}
              </div>
              <h3 className="text-sm font-bold">
                Trình bày đầy đủ ý theo văn phong của bạn (không cần học vẹt từng chữ)
              </h3>
            </div>
            <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {wordCount} từ · {draft.answer.length} ký tự
            </span>
          </div>

          <p
            className="rounded-xl px-3 py-2 border text-xs"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            Bài viết và tiêu chí chấm sẽ được gửi tới Groq khi bạn bấm Chấm bằng Groq.
          </p>

          <textarea
            ref={editorRef}
            aria-label="Bài viết tự luận của bạn"
            rows={10}
            value={draft.answer}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Dựa vào khung từ khóa bên trái, hãy triển khai thành bài viết tự luận mạch lạc theo từng ý..."
            className="w-full rounded-xl p-3.5 text-sm leading-relaxed border resize-y"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          />

          <div
            role="status"
            aria-live="polite"
            className="text-xs min-h-4"
            style={{ color: errorBanner ? 'var(--coach-text)' : 'var(--text-secondary)' }}
          >
            {statusMessage}
          </div>

          {errorBanner && (
            <div
              className="rounded-xl p-3 border text-xs flex flex-wrap items-center justify-between gap-2"
              style={{
                backgroundColor: 'var(--coach-bg)',
                borderColor: 'var(--coach-border)',
                color: 'var(--coach-text)',
              }}
            >
              <span className="flex-1 min-w-0">{errorBanner}</span>
              <button
                type="button"
                onClick={handleGradeWithGroq}
                disabled={isGrading}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer"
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
              onClick={handleGradeWithGroq}
              disabled={isGrading}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-60"
              style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isGrading ? 'Đang chấm bằng Groq...' : 'Chấm bằng Groq'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSelfGradingOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tự chấm</span>
            </button>

            {draft.phase === 'feedback' && (
              <button
                type="button"
                onClick={handleEditAgain}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <PencilLine className="w-3.5 h-3.5" />
                <span>Sửa bài</span>
              </button>
            )}

            {onComplete && (
              <button
                type="button"
                disabled={!hasValidCurrentGrade || localCompleted}
                onClick={handleMarkLessonComplete}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
                style={{
                  backgroundColor: localCompleted ? 'var(--success-bg)' : 'var(--bg-surface)',
                  borderColor: localCompleted ? 'var(--success-border)' : 'var(--accent-border)',
                  color: localCompleted ? 'var(--success-text)' : 'var(--accent-primary)',
                }}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{localCompleted ? 'Đã hoàn thành bài' : 'Hoàn thành bài'}</span>
              </button>
            )}
          </div>
        </div>

        {reviewBlock && (
          <div
            className="rounded-2xl border p-4 space-y-2"
            style={{
              backgroundColor: 'var(--coach-bg)',
              borderColor: 'var(--coach-border)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold" style={{ color: 'var(--coach-text)' }}>
                Đọc lại khối: {reviewBlock.label}
              </div>
              <button
                type="button"
                onClick={() => setReviewBlockId(null)}
                className="text-xs font-semibold underline cursor-pointer"
                style={{ color: 'var(--coach-text)' }}
              >
                Đóng
              </button>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              {reviewBlock.reading}
            </p>
            <p className="text-xs italic" style={{ color: 'var(--coach-text)' }}>
              {reviewBlock.mnemonic}
            </p>
          </div>
        )}

        {(draft.phase === 'feedback' || selfGradingOpen || Boolean(draft.grade)) && (
          <EssayRubricFeedback
            question={question}
            grade={draft.grade}
            isStale={isGradeStale}
            forceSelfMode={selfGradingOpen}
            onConfirmSelfGrade={handleConfirmSelfGrade}
            onReviewBlock={(bid) => setReviewBlockId(bid)}
          />
        )}
      </div>
    );

  return (
    <SplitStudyWorkspace
      storyPane={storyPane}
      workbenchPane={workbenchPane}
      hasActiveChallenge={draft.phase !== 'reading'}
      storyTabLabel={draft.phase === 'reading' ? 'Đọc & Ghi chú' : 'Từ khóa theo ý'}
      workbenchTabLabel={draft.phase === 'reading' ? 'Sơ đồ nhớ ảnh' : 'Viết & Chấm barem'}
      activeMobileTab={mobileTab}
      onMobileTabChange={setMobileTab}
    />
  );
};
