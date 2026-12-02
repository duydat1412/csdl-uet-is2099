import type { EssayTopicId } from '../../domain/essay/types';
import type { ModuleSpec } from '../../domain/types';
import type { CourseManifest, FormulaSectionSpec } from '../../platform/types';
import { CNXHKH_QUESTIONS, CNXHKH_SOURCE_FILE } from './questions';

const TOPIC_METADATA: Array<{
  topicId: EssayTopicId;
  order: number;
  title: string;
  description: string;
}> = [
  {
    topicId: 'workers',
    order: 1,
    title: 'Chủ đề 1 · Giai cấp công nhân & Sứ mệnh lịch sử',
    description: 'Câu 1–2: Lý luận chung về SMLS của GCCN và đặc điểm, SMLS GCCN Việt Nam hiện nay.',
  },
  {
    topicId: 'transition',
    order: 2,
    title: 'Chủ đề 2 · Thời kỳ quá độ & Mô hình CNXH',
    description: 'Câu 3–4: Tính tất yếu, thực chất bỏ qua chế độ TBCN, đặc trưng và mục tiêu CNXH ở Việt Nam.',
  },
  {
    topicId: 'democracy',
    order: 3,
    title: 'Chủ đề 3 · Dân chủ XHCN & Nhà nước pháp quyền',
    description: 'Câu 5: Bản chất nền dân chủ XHCN và 6 đặc điểm Nhà nước pháp quyền XHCN Việt Nam.',
  },
  {
    topicId: 'alliances',
    order: 4,
    title: 'Chủ đề 4 · Liên minh giai cấp, tầng lớp',
    description: 'Câu 6: Tính tất yếu và 3 nội dung liên minh công – nông – trí thức ở Việt Nam.',
  },
  {
    topicId: 'ethnicity-religion',
    order: 5,
    title: 'Chủ đề 5 · Vấn đề Dân tộc & Tôn giáo',
    description: 'Câu 7–8: Cương lĩnh dân tộc, nguyên tắc tôn giáo, đặc điểm và chính sách tại Việt Nam.',
  },
  {
    topicId: 'family',
    order: 6,
    title: 'Chủ đề 6 · Vấn đề Gia đình trong thời kỳ quá độ',
    description: 'Câu 9: 3 cơ sở xây dựng gia đình mới và sự biến đổi hai mặt của gia đình Việt Nam.',
  },
];

const CNXHKH_MODULES: ModuleSpec[] = TOPIC_METADATA.map((topic) => {
  const topicQuestions = CNXHKH_QUESTIONS.filter((q) => q.topicId === topic.topicId);
  return {
    id: `cnxhkh-${topic.topicId}`,
    order: topic.order,
    title: topic.title,
    sourceFile: CNXHKH_SOURCE_FILE,
    description: topic.description,
    lessons: topicQuestions.map((q) => ({
      id: q.id,
      moduleId: `cnxhkh-${topic.topicId}`,
      orderLabel: `Câu ${q.sourceNumber}`,
      title: q.prompt,
      subtitle: `${q.blocks.length} khối ý nhớ ảnh · ${q.criteria.length} tiêu chí barem`,
      slideRange: `Câu ${q.sourceNumber}/9`,
      estimatedMinutes: 12,
      steps: [
        {
          id: `${q.id}-recall`,
          phaseLabel: 'Thực hành',
          title: `Đọc ảnh · Viết từ khóa · Chấm barem (Câu ${q.sourceNumber})`,
          narrative: q.prompt,
        },
      ],
    })),
  };
});

const CNXHKH_FORMULA_SECTIONS: FormulaSectionSpec[] = [
  {
    id: 'cnxhkh-ref-method',
    title: 'Đọc 2 chế độ, viết từng phần và chấm barem luyện tập STUDYHUB',
    markdownLatex: [
      '- **2 chế độ Đọc:** Chuyển đổi linh hoạt giữa **Bản gốc đầy đủ (LaTeX)** (nguyên văn hệ thống hóa công thức/mốc thời gian) và **Tóm tắt nhớ ảnh** (tóm gọn + highlight + Mnemonic).',
      '- **Viết & Chấm từng phần nhỏ:** Ngay dưới mỗi khối ý, bấm **Đã đọc xong · Mở box viết** để thu gọn đoạn mẫu thành từ khóa neo, mở trình soạn thảo phong phú và chấm ngay phần nhỏ đó mà không quá tải.',
      '- **Thang quy đổi 1000 đơn vị:** Mỗi câu chia `1000` đơn vị barem xuyên suốt từng khối ý (`missing = 0`, `partial`, `met`), quy đổi `10.00` điểm học và `5.00` điểm mỗi câu thi `2/9`.',
    ].join('\n'),
  },
  {
    id: 'cnxhkh-ref-bank-map',
    title: 'Cấu trúc Ngân hàng 9 Câu · Đề thi lớp 2/9 (60 phút)',
    markdownLatex: CNXHKH_QUESTIONS.map(
      (q) => `- **Câu ${q.sourceNumber}:** ${q.prompt} (${q.blocks.length} khối · ${q.criteria.length} tiêu chí)`,
    ).join('\n'),
  },
];

export const CNXHKH_COURSE: CourseManifest = {
  id: 'cnxhkh',
  code: 'UET · PHI1002',
  title: 'Chủ nghĩa xã hội khoa học',
  shortTitle: 'CNXHKH',
  faculty: 'ĐHQGHN · UET (Lý luận chính trị)',
  semesterTag: 'Ôn tập Cuối kỳ',
  accentHex: '#B91C1C',
  status: 'active',
  catalog: {
    color: '#FFC7B5',
    icon: 'book-open-text',
    summary: 'Gợi nhớ bằng từ khóa và sơ đồ. Luyện viết theo tiêu chí chấm.',
  },
  summary:
    'Ngân hàng 9 câu ôn thi cuối kỳ PHI1002 cho người học ADHD: đọc khối ý tô sáng & sơ đồ nhớ ảnh, viết lại từ keyword, chấm ngữ nghĩa theo barem với Groq và luyện đề bốc 2/9 câu trong 60 phút.',
  modules: CNXHKH_MODULES,
  labs: [
    {
      id: 'cnxhkh-free-recall',
      title: 'Luyện tự do 1/9 Câu CNXHKH',
      subtitle:
        'Chọn bất kỳ câu nào trong 9 câu hoặc bốc ngẫu nhiên để luyện nhớ ảnh, viết từ từ khóa và chấm barem (không cộng Study Streak).',
      badge: 'ADHD Recall · Groq',
      engineKind: 'essay-recall',
    },
  ],
  exams: [],
  formulaSections: CNXHKH_FORMULA_SECTIONS,
  formulaTabLabel: 'Sổ tay Nhớ ý & Barem',
  essayStudy: {
    questions: CNXHKH_QUESTIONS,
    exam: {
      id: 'cnxhkh-random',
      questionCount: 2,
      durationMinutes: 60,
      totalPoints: 10,
    },
  },
};
