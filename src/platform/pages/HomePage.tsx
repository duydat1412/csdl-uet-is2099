import React, { useRef } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { useInView } from 'motion/react';
import { BookOpen, ClipboardCheck, FlaskConical } from 'lucide-react';
import {
  ArrowRightIcon,
  ArrowTopRightIcon,
  ClockIcon,
  CodeIcon,
  ExternalLinkIcon,
  MagnifyingGlassIcon,
  ReaderIcon,
} from '@radix-ui/react-icons';
import { Button } from '@/components/ui/liqui/button';
import { useHub } from '../store/hubStore';
import { CourseManifest, hasEssayExam } from '../types';
import { APP_REPOSITORY_URL, APP_VERSION } from '../version';
import '../../styles/home-landing.css';

export interface HomePageProps {
  courses: CourseManifest[];
  isDark: boolean;
  onOpenChangelog: () => void;
  onOpenCommandPalette: () => void;
}

const STUDY_MODES = [
  {
    id: 'learn',
    label: 'Học bài',
    icon: BookOpen,
    title: 'Nắm kiến thức từng bước',
    description: 'Đi từ ví dụ trực quan đến khái niệm, rồi tự kiểm tra bằng câu hỏi ngắn ngay trong bài.',
  },
  {
    id: 'labs',
    label: 'Thực hành',
    icon: FlaskConical,
    title: 'Thử nghiệm ngay trên trình duyệt',
    description: 'Thay đổi dữ liệu mô phỏng, theo dõi từng bước thuật toán hoặc tự gợi nhớ kiến thức tùy theo môn học.',
  },
  {
    id: 'exams',
    label: 'Ôn thi',
    icon: ClipboardCheck,
    title: 'Làm quen với dạng đề của từng môn',
    description: 'Làm bài có bấm giờ, đối chiếu đáp án hoặc tiêu chí chấm và xem lại kết quả trong mục Tiến độ.',
  },
] as const;

export const HomePage: React.FC<HomePageProps> = ({
  courses,
  isDark,
  onOpenChangelog,
  onOpenCommandPalette,
}) => {
  const { navigate, selectCourse } = useHub();
  const ambientRef = useRef<HTMLDivElement>(null);
  const workspaceCardsRef = useRef<HTMLDivElement>(null);
  const ambientInView = useInView(ambientRef);
  const workspaceCardsInView = useInView(workspaceCardsRef, { once: true, amount: 0.22 });
  const canObserveVisibility = typeof IntersectionObserver === 'function';
  const openCourses = courses.filter((course) => course.status === 'active');

  const openCourse = (courseId: string) => {
    selectCourse(courseId);
    navigate('learn');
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
    target.querySelector('h2')?.focus({ preventScroll: true });
    window.scrollTo?.({ top: targetTop, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="w-full min-w-0 min-h-screen flex flex-col justify-between" style={{ fontVariantNumeric: 'tabular-nums' }}>
      <section className="home-landing" aria-labelledby="home-landing-title">
        <div
          ref={canObserveVisibility ? ambientRef : undefined}
          className="home-landing__ambient"
          data-testid="home-hero-ambient"
          data-in-view={ambientInView ? '' : undefined}
          aria-hidden="true"
        >
          <span className="home-landing__glow home-landing__glow--violet" />
          <span className="home-landing__glow home-landing__glow--blue" />
        </div>
        <div className="home-landing__hero">
          <button
            type="button"
            onClick={onOpenChangelog}
            className="home-landing__release"
            aria-label={`Nhật ký cập nhật ${APP_VERSION}`}
          >
            <span className="home-landing__release-dot" aria-hidden="true" />
            <span>{APP_VERSION}</span>
            <span className="home-landing__release-label">Không gian học tập của bạn</span>
            <ArrowTopRightIcon aria-hidden="true" />
          </button>

          <h1 id="home-landing-title">
            Hiểu sâu bản chất.
            <span>Tự tin làm chủ kiến thức.</span>
          </h1>
          <p className="home-landing__intro">
            Từ trực giác đến công thức. Từ lý thuyết đến thực hành.
            <br />{' '}
            Một không gian tự học &amp; ôn thi đại học, theo mạch tư duy của bạn.
          </p>

          <div className="home-landing__actions">
            <Button
              type="button"
              variant="accent"
              glass={{ radius: 999 }}
              data-testid="home-primary-cta"
              className="home-landing__primary"
              onClick={() => scrollToSection('course-catalog')}
            >
              Chọn học phần <ArrowRightIcon aria-hidden="true" />
            </Button>
            <button
              type="button"
              onClick={() => scrollToSection('methodology')}
              className="home-landing__secondary"
            >
              Phương pháp ↓
            </button>
          </div>

          <p className="home-landing__affiliation">Nền tảng Học thuật Mở · ĐH Công nghệ, ĐHQGHN</p>
        </div>

        <section className="home-workspace" aria-labelledby="home-workspace-title" data-testid="home-workspace-preview">
          <div className="home-workspace__bar">
            <span className="home-workspace__dots" aria-hidden="true"><i /><i /><i /></span>
            <span>studyhub / không gian học tập</span>
            <span className="home-workspace__course-count">{openCourses.length} học phần</span>
          </div>

          <div className="home-workspace__layout">
            <nav className="home-workspace__sidebar" aria-label="Lối vào không gian học">
              <div className="home-workspace__brand">
                <img src="/branding/studyhub-favicon.png" width="24" height="24" alt="" />
                <span>STUDYHUB</span>
              </div>
              <button type="button" className="home-workspace__overview" onClick={() => scrollToSection('course-catalog')}>Danh mục học phần</button>
              <button type="button" onClick={() => scrollToSection('methodology')}>Phương pháp học</button>
              <button type="button" onClick={() => navigate('dashboard')}>Tiến độ của bạn</button>
            </nav>

            <div className="home-workspace__body">
              <div className="home-workspace__intro">
                <h2 id="home-workspace-title">Khám phá không gian học STUDYHUB</h2>
                <button
                  type="button"
                  onClick={() => scrollToSection('course-catalog')}
                  className="home-workspace__catalog"
                >
                  Học phần ↓
                </button>
              </div>

              <div
                ref={canObserveVisibility ? workspaceCardsRef : undefined}
                className="home-workspace__cards"
                data-in-view={workspaceCardsInView ? '' : undefined}
              >
                <article className="home-workspace__card">
                  <h3 id="home-workspace-courses">Học phần đang mở</h3>
                  <ul className="home-workspace__courses" aria-labelledby="home-workspace-courses">
                    {openCourses.map((course) => (
                      <li key={course.id}>
                        <button type="button" onClick={() => openCourse(course.id)}>
                          <span className="home-workspace__course-code">{course.code.replace(/^UET · /, '')}</span>
                          <span>{course.title}</span>
                          <ArrowRightIcon aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="home-workspace__card">
                  <h3 id="home-workspace-study">Cách học trên STUDYHUB</h3>
                  <Tabs.Root defaultValue="learn" className="home-showcase">
                    <Tabs.List className="home-showcase__tabs" aria-labelledby="home-workspace-study" activateOnFocus>
                      {STUDY_MODES.map(({ id, label }) => (
                        <Tabs.Tab key={id} value={id} className="home-showcase__tab">{label}</Tabs.Tab>
                      ))}
                      <Tabs.Indicator className="home-showcase__indicator" />
                    </Tabs.List>
                    {STUDY_MODES.map(({ id, icon: Icon, title, description }) => (
                      <Tabs.Panel key={id} value={id} keepMounted className="home-showcase__panel">
                        <Icon aria-hidden="true" />
                        <h4>{title}</h4>
                        <p>{description}</p>
                      </Tabs.Panel>
                    ))}
                  </Tabs.Root>
                </article>
              </div>
            </div>
          </div>
        </section>
      </section>

      <div className="w-full mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-4 pb-24 space-y-16 sm:space-y-20">
        {/* =====================================================================
         * 2. ARCHITECTURAL 3-COLUMN OVERVIEW (Borderless Canvas Typography)
         * =================================================================== */}
        <section
          id="methodology"
          className="pt-12 border-t space-y-8 scroll-mt-8"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <h2 tabIndex={-1} className="text-xl sm:text-2xl font-bold tracking-tight">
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
                Kiểm nghiệm kiến thức bằng mô phỏng, bài tập tương tác và công cụ thực hành riêng của từng học phần.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Ôn tập theo dạng đề của từng môn
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Luyện trắc nghiệm, bài tập tự luận hoặc câu hỏi nghị luận theo cấu trúc đề của học phần,
                rồi dùng đáp án và rubric để rà lại phần cần ôn.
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
            <h2 tabIndex={-1} className="text-xl sm:text-2xl font-bold tracking-tight">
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
                        onClick={() => openCourse(course.id)}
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
                  onClick={() => scrollToSection('course-catalog')}
                  aria-label="Xem danh mục học phần"
                  title="Xem danh mục học phần"
                  className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <ReaderIcon className="w-4 h-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>

          <div className="my-9 border-t" style={{ borderColor: 'var(--border-subtle)' }} />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-8">
            <div>
              <div className="text-xs font-medium mb-3.5" style={{ color: 'var(--text-muted)' }}>
                Không gian học tập
              </div>
              <ul className="space-y-2.5 text-[13px]" style={{ color: 'var(--text-primary)' }}>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('course-catalog')}
                    className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                  >
                    Danh mục học phần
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
                {openCourses.map((course) => (
                  <li key={course.id}>
                    <button
                      type="button"
                      onClick={() => openCourse(course.id)}
                      className="opacity-85 hover:opacity-100 hover:underline transition-opacity cursor-pointer text-left"
                    >
                      {course.title}
                    </button>
                  </li>
                ))}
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
