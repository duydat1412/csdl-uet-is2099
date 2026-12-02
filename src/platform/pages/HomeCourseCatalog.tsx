import type { CSSProperties } from 'react';
import {
  ArrowUpRight,
  Atom,
  BookOpen,
  BookOpenText,
  ChartNoAxesCombined,
  ClipboardList,
  Database,
  FlaskConical,
  Layers,
  Network,
} from 'lucide-react';
import { hasEssayExam, type CourseManifest } from '../types';
import '../../styles/home-catalog.css';

const coverIcons = {
  atom: Atom,
  'book-open-text': BookOpenText,
  'chart-no-axes-combined': ChartNoAxesCombined,
  database: Database,
  network: Network,
} as const;

interface HomeCourseCatalogProps {
  courses: CourseManifest[];
  onOpenCourse: (courseId: string) => void;
}

function CourseCoverCard({ course, onOpenCourse }: {
  course: CourseManifest;
  onOpenCourse: HomeCourseCatalogProps['onOpenCourse'];
}) {
  const [code, ...aliases] = course.code.replace(/^UET · /, '').split(' / ');
  const CoverIcon = course.catalog ? coverIcons[course.catalog.icon] : BookOpen;
  const lessons = course.modules.reduce((total, module) => total + module.lessons.length, 0);
  const examLabel = course.essayStudy && hasEssayExam(course)
    ? `Đề bốc từ ${course.essayStudy.questions.length} câu`
    : `${course.exams.length} đề mẫu`;
  const titleId = `catalog-${course.id}-title`;
  const style = {
    '--course-cover': course.catalog?.color ?? `color-mix(in srgb, ${course.accentHex} 35%, white)`,
  } as CSSProperties;

  return (
    <article className="course-cover-card" aria-labelledby={titleId} style={style}>
      <div className="course-cover-card__cover">
        <div className="course-cover-card__identity">
          <span className="course-cover-card__label">
            {course.status === 'coming-soon' ? 'Sắp ra mắt' : 'UET'}
          </span>
          <span className="course-cover-card__code">{code}</span>
          {aliases.length > 0 && (
            <span className="course-cover-card__alias">{aliases.join(' / ')}</span>
          )}
        </div>
        <div className="course-cover-card__mark" aria-hidden="true"><CoverIcon strokeWidth={1.45} /></div>
      </div>
      <div className="course-cover-card__body">
        <h3 id={titleId}>{course.title}</h3>
        <p>{course.catalog?.summary ?? course.summary}</p>
        {course.modules.length > 0 ? (
          <>
            <ul className="course-cover-card__metrics" aria-label="Nội dung học phần">
              <li><BookOpen aria-hidden="true" />{lessons} bài học</li>
              <li><FlaskConical aria-hidden="true" />{course.labs.length} lab</li>
              <li><ClipboardList aria-hidden="true" />{examLabel}</li>
            </ul>
            <button
              type="button"
              className="course-cover-card__action"
              aria-label={`Tham gia học phần ${course.title}`}
              onClick={() => onOpenCourse(course.id)}
            >
              Tham gia học phần <ArrowUpRight aria-hidden="true" />
            </button>
          </>
        ) : (
          <span className="course-cover-card__pending">Đang biên soạn nội dung</span>
        )}
      </div>
    </article>
  );
}

export function HomeCourseCatalog({ courses, onOpenCourse }: HomeCourseCatalogProps) {
  const listedCourses = courses.filter((course) => course.status !== 'template-sample');
  const templates = courses.filter((course) => course.status === 'template-sample');
  const activeCount = listedCourses.filter((course) => course.status === 'active').length;

  return (
    <section id="course-catalog" className="course-catalog" aria-labelledby="course-catalog-title">
      <div className="course-catalog__header">
        <div>
          <h2 id="course-catalog-title" tabIndex={-1}>Danh mục Học phần</h2>
          <p>Chọn một môn để vào bài học, thực hành và luyện đề.</p>
        </div>
        <div className="course-catalog__count">
          <strong>{String(activeCount).padStart(2, '0')}</strong>
          <span>học phần<br /> đang mở</span>
        </div>
      </div>

      <div className="course-catalog__grid">
        {listedCourses.map((course) => (
          <CourseCoverCard key={course.id} course={course} onOpenCourse={onOpenCourse} />
        ))}
      </div>

      {templates.map((template) => (
        <article className="course-catalog__template" aria-labelledby={`catalog-${template.id}-title`} key={template.id}>
          <Layers aria-hidden="true" strokeWidth={1.5} />
          <div>
            <span>{template.code} · Khung mẫu</span>
            <h3 id={`catalog-${template.id}-title`}>{template.title}</h3>
          </div>
          {template.modules.length > 0 && (
            <button type="button" onClick={() => onOpenCourse(template.id)}>
              Mở khung mẫu <ArrowUpRight aria-hidden="true" />
            </button>
          )}
        </article>
      ))}
    </section>
  );
}
