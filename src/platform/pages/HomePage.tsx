import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRightIcon,
  ArrowTopRightIcon,
  ClockIcon,
  CodeIcon,
  ExternalLinkIcon,
  MagnifyingGlassIcon,
  ReaderIcon,
} from '@radix-ui/react-icons';
import { Surface } from '@/components/common/Surface';
import { AuroraBackground } from '@/components/ui/glin/aurora-background';
import { BlurFade } from '@/components/ui/glin/blur-fade';
import { Button } from '@/components/ui/liqui/button';
import { MathFormula } from '../../components/common/MathFormula';
import { useHub } from '../store/hubStore';
import { CourseManifest, hasEssayExam } from '../types';
import { APP_REPOSITORY_URL, APP_VERSION } from '../version';

export interface HomePageProps {
  courses: CourseManifest[];
  activeCourse: CourseManifest;
  isDark: boolean;
  onOpenChangelog: () => void;
  onOpenCommandPalette: () => void;
}

const SHOWCASE_MODES = [
  {
    id: 'algebra',
    label: 'Đại số Quan hệ',
    tex: '\\pi_{\\text{MANV},\\text{TENNV}}\\Big((\\pi_{\\text{MANV},\\text{MADA}}(\\text{NV\\_DEAN}) \\div \\text{DA\\_NC}) * \\text{NHANVIEN}\\Big)',
    note: 'Tự động khử trùng lặp tập hợp và giải phẫu Phép chia 4 bước T1, S × T1, T2, T1 − T2.',
  },
  {
    id: 'fd',
    label: 'Chuẩn hóa BCNF',
    tex: '\\{\\text{GiaoVien}\\}^+ = \\{\\text{GiaoVien},\\; \\text{MonHoc}\\} \\implies R_1(\\underline{\\text{GV}}, \\text{MH}),\\; R_2(\\underline{\\text{MaSV}}, \\underline{\\text{GV}})',
    note: 'Tách lược đồ bảo toàn thông tin (R1 ∩ R2 → R1) từ tập phụ thuộc hàm F.',
  },
  {
    id: 'sql',
    label: 'SQL Cuối kỳ',
    tex: '\\text{WHERE NOT EXISTS }(\\sigma_{\\text{MADV}=5}(\\text{DEAN}) \\;\\land\\; \\neg\\exists\\,\\text{NV\\_DEAN})',
    note: 'Biểu diễn lượng từ phổ dụng ∀ ("tất cả đề án") bằng truy vấn lồng tương quan 2 tầng.',
  },
] as const;

export const HomePage: React.FC<HomePageProps> = ({
  courses,
  activeCourse,
  isDark,
  onOpenChangelog,
  onOpenCommandPalette,
}) => {
  const { navigate, selectCourse } = useHub();
  const prefersReduced = useReducedMotion();
  const [showcaseMode, setShowcaseMode] =
    useState<(typeof SHOWCASE_MODES)[number]['id']>('algebra');

  const activeShowcase =
    SHOWCASE_MODES.find((m) => m.id === showcaseMode) ?? SHOWCASE_MODES[0];

  const handleLaunchCourse = (
    courseId: string,
    target: 'learn' | 'labs' | 'exams',
  ) => {
    selectCourse(courseId);
    navigate(target);
  };

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const headerEl = document.querySelector<HTMLElement>('.lq-shell__header');
    const headerHeight = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 0;
    const offset = headerHeight + 16;
    target.style.scrollMarginTop = `${offset}px`;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetTop = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
    window.scrollTo?.({ top: targetTop, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="w-full min-w-0 min-h-screen flex flex-col justify-between" style={{ fontVariantNumeric: 'tabular-nums' }}>
      <div className="w-full mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-4 pb-24 space-y-16 sm:space-y-20">
        {/* Quiet Announcement Banner Strip (Release Version & Change Logs) */}
        <div
          className="w-full rounded-2xl px-4 sm:px-5 py-3 flex items-center justify-between gap-3.5"
          style={{
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.045)' : 'rgba(15, 23, 42, 0.04)',
          }}
        >
          <span className="text-xs sm:text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Phiên bản hiện tại: <strong style={{ color: 'var(--text-primary)' }}>STUDYHUB · {APP_VERSION}</strong> — Không gian tự học &amp; ôn thi đại học chuẩn Toán học LaTeX đã sẵn sàng.
          </span>
          <Button
            variant="accent"
            size="sm"
            onClick={onOpenChangelog}
            aria-label="Mở nhật ký phiên bản"
            title="Xem nhật ký cập nhật"
            glass={{ radius: 999 }}
            className="!px-2.5 !py-1.5 min-w-[36px] min-h-[36px] shrink-0 rounded-full cursor-pointer"
          >
            <ArrowTopRightIcon className="w-4 h-4" aria-hidden />
          </Button>
        </div>

        {/* =====================================================================
         * 1. SERENE EDITORIAL HERO SECTION (with decorative GlinUI Aurora sibling)
         * =================================================================== */}
        <section className="relative overflow-hidden rounded-3xl px-2 sm:px-6 py-6 sm:py-10">
          <AuroraBackground
            data-testid="home-hero-aurora"
            className="home-hero-aurora"
            blobCount={2}
            duration={18}
            colors={['var(--lq-aurora-a)', 'var(--lq-aurora-b)']}
            intensity={isDark ? 0.24 : 0.28}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Nền tảng Học thuật Mở · ĐH Công nghệ, ĐHQGHN
              </div>

              {prefersReduced ? (
                <h1
                  className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.16]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Hiểu sâu bản chất từng công thức, thực hành trực tiếp trên trình duyệt.
                </h1>
              ) : (
                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.16]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Hiểu sâu bản chất từng công thức, thực hành trực tiếp trên trình duyệt.
                </motion.h1>
              )}

              <p
                className="text-sm sm:text-base leading-relaxed max-w-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                STUDYHUB biên soạn kiến thức đại học theo mạch tư duy từ trực giác
                đến định nghĩa hình thức, kết hợp bài giải mẫu tự luận LaTeX,
                phòng thí nghiệm mô phỏng dữ liệu và bộ đề ôn tập cuối kỳ cho từng môn học.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  variant="accent"
                  size="md"
                  glass={{ radius: 999 }}
                  data-testid="home-primary-cta"
                  onClick={() => handleLaunchCourse(activeCourse.id, 'learn')}
                  className="min-h-[44px] rounded-full px-6 text-sm font-semibold cursor-pointer gap-2"
                >
                  <span>Tham gia học ngay</span>
                  <ArrowRightIcon className="w-4 h-4" aria-hidden />
                </Button>

                <button
                  type="button"
                  onClick={() => scrollToSection('methodology')}
                  className="bg-transparent border-0 px-2 py-2 min-h-[44px] text-sm font-medium cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Phương pháp ↓
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('course-catalog')}
                  className="bg-transparent border-0 px-2 py-2 min-h-[44px] text-sm font-medium cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Học phần ↓
                </button>
              </div>
            </div>

            {/* Single Calm Mathematical Preview Panel (flat Surface + single BlurFade reveal) */}
            <div className="lg:col-span-6">
              <Surface className="p-6 sm:p-8 space-y-5 shadow-sm">
                <div
                  className="flex flex-wrap items-center gap-6 border-b pb-3 text-xs font-medium"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {SHOWCASE_MODES.map((m) => {
                    const active = showcaseMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setShowcaseMode(m.id)}
                        className="bg-transparent border-0 pb-3 -mb-[13px] cursor-pointer transition-colors"
                        style={{
                          color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                          borderBottom: active
                            ? '2px solid var(--accent-primary)'
                            : '2px solid transparent',
                        }}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>

                <BlurFade data-testid="home-showcase-blurfade" once duration={240} blur={2} yOffset={6}>
                  <div className="space-y-3">
                    <MathFormula tex={activeShowcase.tex} displayMode />
                    <p className="text-xs leading-relaxed pt-2" style={{ color: 'var(--text-secondary)' }}>
                      {activeShowcase.note}
                    </p>
                  </div>
                </BlurFade>
              </Surface>
            </div>
          </div>
        </section>

        {/* =====================================================================
         * 2. ARCHITECTURAL 3-COLUMN OVERVIEW (Borderless Canvas Typography)
         * =================================================================== */}
        <section
          id="methodology"
          className="pt-12 border-t space-y-8 scroll-mt-8"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Thiết kế tối ưu cho việc tự học và ôn thi học kỳ
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Giáo trình &amp; Bài giải mẫu LaTeX
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Trình bày từng bước biến đổi công thức, chỉ rõ các bẫy mất điểm
                thường gặp trong đề thi tự luận và trắc nghiệm cuối kỳ.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Phòng thí nghiệm chạy trực tiếp
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Thực thi tức thì biểu thức Đại số quan hệ, tìm bao đóng phụ thuộc hàm,
                kiểm tra dạng chuẩn <code>BCNF</code> và truy vấn <code>SQL</code> mà không cần cài máy chủ.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Cấu trúc Đa môn đồng nhất
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Tách biệt tầng hiển thị dùng chung và nội dung từng môn học qua khuôn mẫu{' '}
                <code className="font-mono">TEMPLATE-101</code>, giúp mở rộng sang các học phần tiếp theo gọn nhẹ.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================================
         * 3. QUIET, RESTRAINED MULTI-COURSE DIRECTORY
         * =================================================================== */}
        <section
          id="course-catalog"
          className="pt-12 border-t space-y-6 scroll-mt-8"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Danh mục Học phần
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              Chọn học phần để mở không gian bài giảng, phòng lab và đề ôn tập tương ứng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {courses.map((course) => {
              const totalLessons = course.modules.reduce((a, m) => a + m.lessons.length, 0);
              const statusLabel =
                course.status === 'active'
                  ? 'Đang mở'
                  : course.status === 'template-sample'
                    ? 'Khung mẫu'
                    : 'Sắp ra mắt';
              return (
                <div
                  key={course.id}
                  className="rounded-2xl border p-6 flex flex-col justify-between gap-5 transition-colors"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.55)',
                  }}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        {course.code} · {course.faculty}
                      </span>
                      <span style={{ color: 'var(--text-muted)' }}>{statusLabel}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {course.summary}
                    </p>

                    {course.modules.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        <span>{course.modules.length} Chặng</span>
                        <span>·</span>
                        <span>{totalLessons} Bài học</span>
                        <span>·</span>
                        <span>{course.labs.length} Phòng Lab</span>
                        <span>·</span>
                        <span>
                          {hasEssayExam(course)
                            ? `Đề bốc từ ${course.essayStudy!.questions.length} câu`
                            : `${course.exams.length} Đề mẫu`}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    {course.modules.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => handleLaunchCourse(course.id, 'learn')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline cursor-pointer w-fit bg-transparent border-0 p-0"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <span>Tham gia học phần</span>
                        <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden />
                      </button>
                    ) : (
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        Đang biên soạn theo khung mẫu <code className="font-mono">TEMPLATE-101</code>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* =====================================================================
       * 4. FULL-BLEED EDITORIAL FOOTER
       * =================================================================== */}
      <footer
        className="w-full border-t"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: isDark ? 'rgba(8, 12, 21, 0.86)' : 'rgba(241, 245, 249, 0.82)',
        }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-12 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <div className="text-xs font-medium mb-3" style={{ color: 'var(--text-muted)' }}>
                Ngôn ngữ &amp; Chuẩn ký hiệu
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Tiếng Việt
                </span>
                <span>LaTeX · KaTeX</span>
                <span>Chuẩn UET · ĐHQGHN</span>
                <span>UTF-8 Academic</span>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="text-xs font-medium mb-3" style={{ color: 'var(--text-muted)' }}>
                Liên kết nhanh
              </div>
              <div className="flex items-center gap-4" style={{ color: 'var(--text-secondary)' }}>
                <a
                  href={APP_REPOSITORY_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Mã nguồn GitHub STUDYHUB"
                  title="GitHub Repository"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  <CodeIcon className="w-4 h-4" aria-hidden />
                </a>
                <button
                  type="button"
                  onClick={onOpenChangelog}
                  aria-label="Nhật ký cập nhật phiên bản"
                  title="Change Logs"
                  className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <ClockIcon className="w-4 h-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  aria-label="Tìm kiếm nhanh Ctrl+K"
                  title="Tìm kiếm (Ctrl+K)"
                  className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <MagnifyingGlassIcon className="w-4 h-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => handleLaunchCourse(activeCourse.id, 'learn')}
                  aria-label="Vào không gian học tập"
                  title="Tham gia học ngay"
                  className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <ReaderIcon className="w-4 h-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>

          <div className="my-9 border-t" style={{ borderColor: 'var(--border-subtle)' }} />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-8">
            <div>
              <div className="text-xs font-medium mb-3.5" style={{ color: 'var(--text-muted)' }}>
                Không gian học tập
              </div>
              <ul className="space-y-2.5 text-[13px]" style={{ color: 'var(--text-primary)' }}>
                <li>
                  <button
                    type="button"
                    onClick={() => handleLaunchCourse(activeCourse.id, 'learn')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Tham gia học
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('dashboard')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Dashboard &amp; Streak
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('labs')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Phòng thí nghiệm (Labs)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('exams')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Luyện đề Cuối kỳ (Beta)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCommandPalette}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Tìm kiếm toàn Hub
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium mb-3.5" style={{ color: 'var(--text-muted)' }}>
                Kệ môn học
              </div>
              <ul className="space-y-2.5 text-[13px]" style={{ color: 'var(--text-primary)' }}>
                <li>
                  <button
                    type="button"
                    onClick={() => handleLaunchCourse('is2099', 'learn')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    IS2099 · Cơ sở dữ liệu
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleLaunchCourse('mat1052', 'learn')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    MAT1052 · Xác suất Thống kê
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('course-catalog')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    INT2210 · CTDL &amp; Giải thuật
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleLaunchCourse('course-template', 'learn')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    TEMPLATE-101 · Khung mẫu
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium mb-3.5" style={{ color: 'var(--text-muted)' }}>
                Phòng Lab Tương tác
              </div>
              <ul className="space-y-2.5 text-[13px]" style={{ color: 'var(--text-primary)' }}>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('labs')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Đại số Quan hệ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('labs')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Phụ thuộc hàm &amp; BCNF
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('labs')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    SQL Thực chiến Cuối kỳ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('labs')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Sơ đồ ER / EER &amp; Ánh xạ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('labs')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Mô phỏng Dị thường Bảng
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium mb-3.5" style={{ color: 'var(--text-muted)' }}>
                Phím tắt &amp; Tra cứu
              </div>
              <ul className="space-y-2.5 text-[13px]" style={{ color: 'var(--text-primary)' }}>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCommandPalette}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Bảng lệnh nhanh (Ctrl + K)
                  </button>
                </li>
                <li className="opacity-85">Chuyển phân khu (Alt + 1..5)</li>
                <li className="opacity-85">Thực thi truy vấn (Ctrl + Enter)</li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('exams')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Đề thi mẫu UET 90 phút
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium mb-3.5" style={{ color: 'var(--text-muted)' }}>
                Phiên bản &amp; Dự án
              </div>
              <ul className="space-y-2.5 text-[13px]" style={{ color: 'var(--text-primary)' }}>
                <li>
                  <button
                    type="button"
                    onClick={onOpenChangelog}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Xem Change Logs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenChangelog}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Phiên bản {APP_VERSION}
                  </button>
                </li>
                <li>
                  <a
                    href={APP_REPOSITORY_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 opacity-85 hover:opacity-100 hover:underline transition-opacity"
                  >
                    <span>Mã nguồn GitHub</span>
                    <ExternalLinkIcon className="w-3 h-3 opacity-70" aria-hidden />
                  </a>
                </li>
                <li className="opacity-85">Khoa CNTT — ĐHQGHN</li>
                <li className="opacity-85">Giáo trình Elmasri &amp; Navathe</li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenChangelog}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Giấy phép MIT License
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-12 pt-2 flex flex-wrap items-center justify-between gap-4 text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>
              Copyright © 2026 STUDYHUB · {APP_VERSION} · Phát hành theo giấy phép MIT License.
            </span>
            <span>
              Biên soạn phục vụ học tập &amp; ôn thi học kỳ — ĐH Công nghệ, ĐHQGHN.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
