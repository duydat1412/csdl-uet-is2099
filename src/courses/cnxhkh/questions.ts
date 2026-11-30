import type { EssayQuestion } from '../../domain/essay/types';

export const CNXHKH_SOURCE_FILE = 'materials/CNXHKH/Copy of ÔN TẬP HỌC KÌ CNXHKH.docx';

const DEFAULT_SOURCE_NOTE =
  'Đề mục câu hỏi trích nguyên văn từ tài liệu ôn tập của lớp; bản đọc phân tầng, cụm tô sáng và ghi chú gợi nhớ do nhóm biên tập, barem 1000 đơn vị dùng cho luyện tập.';

export const CNXHKH_QUESTIONS: readonly EssayQuestion[] = [
  {
    id: 'cnxhkh-q01',
    topicId: 'workers',
    sourceNumber: 1,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Lý luận của chủ nghĩa Mác – Lênin về nội dung sứ mệnh lịch sử của giai cấp công nhân? Điều kiện khách quan và nhân tố chủ quan quy định sứ mệnh lịch sử của giai cấp công nhân?',
    rubricVersion: 'phi1002-q01-v1',
    blocks: [
      {
        id: 'q1-b1',
        role: 'concept',
        label: '1. Sứ mệnh tổng quát & Nội dung kinh tế',
        reading:
          'Sứ mệnh lịch sử tổng quát của giai cấp công nhân (GCCN) là thông qua chính đảng tiền phong lãnh đạo nhân dân lao động xóa bỏ chế độ người bóc lột người, xóa bỏ chủ nghĩa tư bản, giải phóng GCCN và nhân dân lao động để xây dựng xã hội cộng sản chủ nghĩa văn minh. Về kinh tế, GCCN đại biểu cho quan hệ sản xuất mới và lợi ích chung của xã hội (giai cấp duy nhất không có lợi ích tư hữu riêng); ở các nước XHCN thực hiện công nghiệp hóa và tổ chức lao động mới để tăng năng suất lao động và công bằng xã hội; ở các nước bỏ qua TBCN đóng vai trò nòng cốt giải phóng lực lượng sản xuất.',
        highlights: [
          'thông qua chính đảng tiền phong',
          'xóa bỏ chế độ người bóc lột người',
          'quan hệ sản xuất mới',
          'duy nhất không có lợi ích tư hữu riêng',
          'nòng cốt giải phóng lực lượng sản xuất',
        ],
        mnemonic:
          'Ảnh neo: Đòn bẩy Kinh tế — Không tư hữu riêng nên đẩy bánh răng Công nghiệp hóa + Lực lượng sản xuất tiến thẳng.',
        keywords: [
          'Tổng quát: xóa bóc lột, xây CSCN văn minh',
          'Đại biểu QHSX mới, không lợi ích tư hữu',
          'CNH & tổ chức lao động tăng NSLĐ',
          'Nòng cốt giải phóng LLSX (bỏ qua TBCN)',
        ],
      },
      {
        id: 'q1-b2',
        parentId: 'q1-b1',
        role: 'characteristics',
        label: '2. Nội dung chính trị - xã hội & Văn hóa, tư tưởng',
        reading:
          'Về chính trị - xã hội, GCCN cùng nhân dân lao động dưới sự lãnh đạo của Đảng Cộng sản tiến hành cách mạng chính trị lật đổ giai cấp thống trị, thiết lập nhà nước kiểu mới mang bản chất GCCN, xây dựng nền dân chủ XHCN và dùng nhà nước làm công cụ cải tạo xã hội cũ, tổ chức xã hội mới công bằng, bình đẳng. Về văn hóa, tư tưởng, GCCN tiến hành cách mạng văn hóa tư tưởng: cải tạo cái cũ lạc hậu, củng cố hệ tư tưởng Mác - Lênin, xây dựng con người mới, đạo đức và lối sống mới XHCN.',
        highlights: [
          'cách mạng chính trị lật đổ giai cấp thống trị',
          'nhà nước kiểu mới mang bản chất GCCN',
          'nền dân chủ XHCN',
          'hệ tư tưởng Mác - Lênin',
          'con người mới, đạo đức và lối sống mới',
        ],
        mnemonic:
          'Ảnh neo: Hai cánh song song — Cánh Chính trị dựng Nhà nước của dân; Cánh Văn hóa thắp đèn Mác - Lênin dựng con người mới.',
        keywords: [
          'Cách mạng chính trị, thiết lập Nhà nước kiểu mới',
          'Xây dựng nền dân chủ XHCN, công cụ cải tạo XH',
          'Cải tạo ý thức cũ, củng cố Mác - Lênin',
          'Con người mới & lối sống XHCN',
        ],
      },
      {
        id: 'q1-b3',
        role: 'conditions',
        label: '3. Điều kiện khách quan: Địa vị kinh tế & Địa vị chính trị - xã hội',
        reading:
          'Điều kiện khách quan quy định SMLS của GCCN bắt nguồn từ hai địa vị: Thứ nhất, địa vị kinh tế — GCCN là sản phẩm của nền đại công nghiệp có tính xã hội hóa cao, đại diện cho phương thức sản xuất tiên tiến và lực lượng sản xuất hiện đại, quyết định việc phá vỡ QHSX tư bản chủ nghĩa. Thứ hai, địa vị chính trị - xã hội — không sở hữu TLSX chủ yếu nên phải bán sức lao động và bị bóc lột nặng nề, khiến lợi ích cơ bản đối lập trực tiếp với GCTS nhưng thống nhất với đa số nhân dân lao động; đồng thời có tính tổ chức, kỷ luật, đoàn kết và lý luận tiên tiến.',
        highlights: [
          'sản phẩm của nền đại công nghiệp',
          'phương thức sản xuất tiên tiến',
          'không sở hữu TLSX chủ yếu',
          'đối lập trực tiếp với GCTS',
          'thống nhất với đa số nhân dân lao động',
          'tính tổ chức, kỷ luật, đoàn kết',
        ],
        mnemonic:
          'Ảnh neo: Hai cột Khách quan tự sinh từ nhà máy — Cột Kinh tế (con đẻ đại công nghiệp) + Cột Chính trị (vô sản bị bóc lột nhưng kỷ luật cao).',
        keywords: [
          'Địa vị kinh tế: con đẻ đại công nghiệp, đại diện LLSX hiện đại',
          'Không TLSX, bán sức lao động -> lợi ích đối lập GCTS',
          'Thống nhất lợi ích với đa số NDLĐ',
          'Phẩm chất: tổ chức, kỷ luật, tự giác, đoàn kết',
        ],
      },
      {
        id: 'q1-b4',
        parentId: 'q1-b3',
        role: 'conditions',
        label: '4. Nhân tố chủ quan: Bản thân GCCN, Đảng Cộng sản & Liên minh',
        reading:
          'Để thực hiện thắng lợi SMLS cần ba nhân tố chủ quan: (1) Sự phát triển của bản thân GCCN cả về số lượng (quy mô đại công nghiệp) và chất lượng (ý thức chính trị, làm chủ KH-CN, học vấn tay nghề) thông qua phát triển công nghiệp và sự trưởng thành của Đảng. (2) Đảng Cộng sản là nhân tố chủ quan quan trọng nhất — hình thành từ sự kết hợp chủ nghĩa Mác - Lênin với phong trào công nhân (ở VN thêm phong trào yêu nước). (3) Khối liên minh vững chắc giữa GCCN với giai cấp nông dân và các tầng lớp lao động khác do ĐCS lãnh đạo.',
        highlights: [
          'bản thân GCCN cả về số lượng',
          'nhân tố chủ quan quan trọng nhất',
          'kết hợp chủ nghĩa Mác - Lênin với phong trào công nhân',
          'liên minh vững chắc giữa GCCN với giai cấp nông dân',
        ],
        mnemonic:
          'Ảnh neo: Tam giác Chủ quan — Gốc là Số lượng & Chất lượng GCCN; Đỉnh chói là Đảng Cộng sản; Cạnh đáy là Liên minh Công - Nông.',
        keywords: [
          'Phát triển số lượng + chất lượng (chính trị, KH-CN)',
          'Đảng Cộng sản = nhân tố chủ quan quan trọng nhất',
          'Quy luật ĐCS: Mác-Lênin + PTCN (+ yêu nước ở VN)',
          'Liên minh GCCN - nông dân - tầng lớp lao động',
        ],
      },
    ],
    criteria: [
      {
        id: 'q1-c1-tong-quat-kinh-te',
        kind: 'content',
        description:
          'Nêu đúng SMLS tổng quát của GCCN và nội dung kinh tế (đại biểu QHSX mới, không lợi ích tư hữu, CNH/tăng NSLĐ, nòng cốt giải phóng LLSX)',
        blockIds: ['q1-b1'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q1-c2-chinh-tri-van-hoa',
        kind: 'content',
        description:
          'Trình bày đủ nội dung chính trị - xã hội (giành chính quyền, nhà nước kiểu mới, dân chủ XHCN) và văn hóa - tư tưởng (Mác - Lênin, con người mới)',
        blockIds: ['q1-b2'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q1-c3-dieu-kien-khach-quan',
        kind: 'content',
        description:
          'Phân tích hai điều kiện khách quan: địa vị kinh tế (con đẻ đại công nghiệp, đại diện PTSX tiên tiến) và địa vị chính trị - xã hội (không TLSX, đối lập GCTS, kỷ luật)',
        blockIds: ['q1-b3'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q1-c4-nhan-to-chu-quan',
        kind: 'content',
        description:
          'Nêu đủ nhân tố chủ quan: phát triển số lượng/chất lượng GCCN, Đảng Cộng sản là nhân tố quan trọng nhất (quy luật ra đời), và liên minh công - nông - lao động',
        blockIds: ['q1-b4'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q1-c5-dien-dat',
        kind: 'expression',
        description:
          'Phân tách rành mạch hai vế (Nội dung SMLS và Điều kiện quy định), phân biệt rõ khách quan với chủ quan, diễn đạt học thuật logic',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
  {
    id: 'cnxhkh-q02',
    topicId: 'workers',
    sourceNumber: 2,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Đặc điểm của giai cấp công nhân Việt Nam và nội dung sứ mệnh lịch sử của giai cấp công nhân Việt Nam?',
    rubricVersion: 'phi1002-q02-v1',
    blocks: [
      {
        id: 'q2-b1',
        role: 'characteristics',
        label: '1. Đặc điểm hình thành & Phẩm chất chính trị truyền thống',
        reading:
          'GCCN Việt Nam ra đời trước giai cấp tư sản vào đầu thế kỷ XX trong một nước thuộc địa nửa phong kiến nên phát triển chậm, nhưng trực tiếp đối kháng với tư bản thực dân Pháp. Trong đấu tranh chống thực dân, phong kiến, GCCN sớm tôi luyện, trưởng thành nhanh về ý thức chính trị, trung thành với chủ nghĩa Mác - Lênin và Đảng Cộng sản, trở thành lực lượng tiên phong giải phóng dân tộc. Lợi ích giai cấp gắn chặt với lợi ích dân tộc, tạo động lực đoàn kết giai cấp gắn với đoàn kết toàn dân tộc.',
        highlights: [
          'ra đời trước giai cấp tư sản',
          'nước thuộc địa nửa phong kiến',
          'trưởng thành nhanh về ý thức chính trị',
          'lực lượng tiên phong giải phóng dân tộc',
          'đoàn kết giai cấp gắn với đoàn kết toàn dân tộc',
        ],
        mnemonic:
          'Ảnh neo: Sinh ra SỚM hơn tư sản VN -> Bị áp bức kép nên sớm giác ngộ, gắn máu thịt với Dân tộc.',
        keywords: [
          'Ra đời trước GCTS (đầu TK XX, thuộc địa nửa PK)',
          'Đối kháng trực tiếp thực dân Pháp, phát triển chậm',
          'Tiên phong giải phóng dân tộc, trung thành Đảng',
          'Lợi ích giai cấp gắn chặt lợi ích dân tộc',
        ],
      },
      {
        id: 'q2-b2',
        parentId: 'q2-b1',
        role: 'characteristics',
        label: '2. Biến đổi của GCCN Việt Nam trong thời kỳ đổi mới hiện nay',
        reading:
          'Hiện nay GCCN Việt Nam có những biến đổi quan trọng: tăng nhanh cả về số lượng và chất lượng, đi đầu trong công nghiệp hóa, hiện đại hóa gắn với kinh tế tri thức và bảo vệ môi trường; cơ cấu nghề nghiệp đa dạng ở mọi thành phần kinh tế nhưng công nhân khu vực kinh tế nhà nước giữ vai trò nòng cốt, chủ đạo; công nhân tri thức và công nhân trẻ được đào tạo chuẩn nghề là lực lượng chủ đạo. Trước CMCN 4.0 có nhiều thời cơ lẫn thách thức, đòi hỏi đặc biệt coi trọng xây dựng, chỉnh đốn Đảng trong sạch, vững mạnh.',
        highlights: [
          'tăng nhanh cả về số lượng và chất lượng',
          'khu vực kinh tế nhà nước giữ vai trò nòng cốt',
          'công nhân tri thức và công nhân trẻ',
          'xây dựng, chỉnh đốn Đảng trong sạch, vững mạnh',
        ],
        mnemonic:
          'Ảnh neo: Công nhân 4.0 — Mũ bảo hộ gắn chip Tri thức, trụ cột ở Kinh tế Nhà nước, chìa khóa là Chỉnh đốn Đảng.',
        keywords: [
          'Tăng số lượng/chất lượng, đi đầu CNH-HĐH & KT tri thức',
          'Đa dạng nghề; khu vực nhà nước nòng cốt',
          'Công nhân tri thức & công nhân trẻ là chủ đạo',
          'Chỉnh đốn Đảng trong bối cảnh CMCN 4.0',
        ],
      },
      {
        id: 'q2-b3',
        role: 'application',
        label: '3. Nội dung SMLS hiện nay: Kinh tế & Chính trị - xã hội',
        reading:
          'Trong thời kỳ đổi mới, về kinh tế, GCCN Việt Nam là nguồn nhân lực chủ yếu phát triển kinh tế thị trường định hướng XHCN, lấy KH-CN làm động lực tăng năng suất; nổi bật nhất là lực lượng đi đầu CNH-HĐH đất nước gắn với liên minh công - nông - trí thức và hội nhập kinh tế quốc tế bền vững. Về chính trị - xã hội, nhiệm vụ nổi bật là giữ vững và tăng cường sự lãnh đạo của Đảng, giữ vững bản chất GCCN của Đảng, gương mẫu của đảng viên và đẩy mạnh chỉnh đốn Đảng, ngăn chặn suy thoái tư tưởng, đạo đức, "tự diễn biến", "tự chuyển hóa".',
        highlights: [
          'kinh tế thị trường định hướng XHCN',
          'lực lượng đi đầu CNH-HĐH đất nước',
          'liên minh công - nông - trí thức',
          'giữ vững bản chất GCCN của Đảng',
          'tự diễn biến", "tự chuyển hóa',
        ],
        mnemonic:
          'Ảnh neo: Tay phải cầm Cờ lê CNH-HĐH (Kinh tế); Tay trái giữ Khiên chống "tự diễn biến" bảo vệ Đảng (Chính trị).',
        keywords: [
          'Kinh tế: nhân lực KTTT ĐH XHCN, đi đầu CNH-HĐH',
          'Liên minh công - nông - trí thức, hội nhập bền vững',
          'Chính trị: giữ bản chất GCCN của Đảng, gương mẫu',
          'Chỉnh đốn Đảng, chống "tự diễn biến", "tự chuyển hóa"',
        ],
      },
      {
        id: 'q2-b4',
        parentId: 'q2-b3',
        role: 'application',
        label: '4. Nội dung SMLS hiện nay: Văn hóa, tư tưởng',
        reading:
          'Về văn hóa, tư tưởng, GCCN Việt Nam góp phần xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc với cốt lõi là xây dựng con người mới XHCN, đạo đức cách mạng, tác phong công nghiệp văn minh hiện đại. Đồng thời tham gia đấu tranh tư tưởng lý luận bảo vệ chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh, phản bác quan điểm sai trái, kiên định độc lập dân tộc gắn liền CNXH; giáo dục công nhân trẻ kết hợp sức mạnh dân tộc với sức mạnh thời đại.',
        highlights: [
          'nền văn hóa tiên tiến, đậm đà bản sắc dân tộc',
          'tác phong công nghiệp văn minh hiện đại',
          'bảo vệ chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh',
          'kết hợp sức mạnh dân tộc với sức mạnh thời đại',
        ],
        mnemonic:
          'Ảnh neo: Tác phong công nghiệp đúng giờ + Bảo vệ nền tảng Mác-Lênin, TTHCM + Nối sức mạnh dân tộc với thời đại.',
        keywords: [
          'Văn hóa tiên tiến, đậm đà bản sắc dân tộc',
          'Con người mới XHCN, tác phong công nghiệp',
          'Bảo vệ Mác-Lênin & TTHCM, bác bỏ sai trái',
          'Đoàn kết dân tộc + quốc tế (sức mạnh thời đại)',
        ],
      },
    ],
    criteria: [
      {
        id: 'q2-c1-dac-diem-lich-su',
        kind: 'content',
        description:
          'Nêu đúng đặc điểm truyền thống GCCN VN: ra đời trước GCTS ở nước thuộc địa nửa phong kiến, sớm giác ngộ tiên phong giải phóng dân tộc, gắn bó mật thiết với dân tộc',
        blockIds: ['q2-b1'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q2-c2-bien-doi-hien-nay',
        kind: 'content',
        description:
          'Phân tích những biến đổi hiện nay: tăng số lượng/chất lượng, đa dạng cơ cấu với khu vực nhà nước chủ đạo, công nhân tri thức và trẻ, yêu cầu chỉnh đốn Đảng',
        blockIds: ['q2-b2'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q2-c3-su-menh-kt-ct',
        kind: 'content',
        description:
          'Trình bày nội dung SMLS hiện nay về kinh tế (đi đầu CNH-HĐH, liên minh công-nông-trí) và chính trị - xã hội (giữ bản chất GCCN của Đảng, chống tự diễn biến, tự chuyển hóa)',
        blockIds: ['q2-b3'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q2-c4-su-menh-vh-tt',
        kind: 'content',
        description:
          'Nêu nội dung văn hóa - tư tưởng: xây dựng con người mới & tác phong công nghiệp, bảo vệ Mác - Lênin & tư tưởng Hồ Chí Minh, kết hợp sức mạnh dân tộc với thời đại',
        blockIds: ['q2-b4'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q2-c5-dien-dat',
        kind: 'expression',
        description:
          'Gắn kết logic giữa đặc điểm riêng của GCCN Việt Nam với nhiệm vụ hiện nay, trình bày rõ hai phần Đặc điểm và Nội dung SMLS',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
  {
    id: 'cnxhkh-q03',
    topicId: 'transition',
    sourceNumber: 3,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Lý luận của chủ nghĩa Mác – Lênin về tính tất yếu, đặc điểm của thời kỳ quá độ lên chủ nghĩa xã hội? Đặc điểm và thực chất của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam?',
    rubricVersion: 'phi1002-q03-v1',
    blocks: [
      {
        id: 'q3-b1',
        role: 'conditions',
        label: '1. Tính tất yếu & Hai loại hình quá độ lên CNXH',
        reading:
          'Theo học thuyết hình thái kinh tế - xã hội của Mác - Lênin, xã hội cộng sản chủ nghĩa khác về chất so với các hình thái trước (không còn giai cấp đối kháng) nên từ CNTB lên CNXH tất yếu phải qua thời kỳ quá độ chính trị để cải tạo xã hội cũ và xây dựng cơ sở cho xã hội mới. Có hai loại quá độ: (1) Quá độ trực tiếp ở những nước đã trải qua TBCN phát triển (trên thực tế chưa từng diễn ra); (2) Quá độ gián tiếp ở những nước chưa qua TBCN phát triển (như Việt Nam, Trung Quốc). Trong bối cảnh toàn cầu hóa và CMCN 4.0, các nước lạc hậu có thể rút ngắn quá trình phát triển và tiến lên CNXH bỏ qua chế độ TBCN.',
        highlights: [
          'khác về chất so với các hình thái trước',
          'thời kỳ quá độ chính trị',
          'Quá độ trực tiếp',
          'Quá độ gián tiếp',
          'rút ngắn quá trình phát triển',
        ],
        mnemonic:
          'Ảnh neo: Cây cầu 2 làn nối TBCN -> CSCN: Làn Trực tiếp (chưa ai đi) và Làn Gián tiếp (rút ngắn bỏ qua TBCN).',
        keywords: [
          '5 hình thái KT-XH; CSCN khác chất -> cần TKQĐ cải tạo XH cũ',
          'Quá độ trực tiếp (TBCN phát triển, chưa diễn ra)',
          'Quá độ gián tiếp (chưa qua TBCN)',
          'Nước lạc hậu có thể rút ngắn nhờ thời đại',
        ],
      },
      {
        id: 'q3-b2',
        parentId: 'q3-b1',
        role: 'characteristics',
        label: '2. Đặc điểm thời kỳ quá độ trên 4 lĩnh vực',
        reading:
          'Thời kỳ quá độ là quá trình cải tạo sâu sắc, lâu dài và gian khổ bắt đầu từ khi giành chính quyền đến khi xây dựng xong CNXH, mang 4 đặc điểm cơ bản: Kinh tế tất yếu tồn tại nền kinh tế nhiều thành phần kể cả thành phần đối lập (như Lênin nêu 5 thành phần ở Nga). Chính trị là thiết lập và tăng cường chuyên chính vô sản, thực hiện dân chủ với nhân dân nhưng chuyên chính với thế lực thù địch, tiếp tục đấu tranh giai cấp trong điều kiện cầm quyền với hình thức cơ bản là hòa bình tổ chức xây dựng. Tư tưởng - văn hóa tồn tại đan xen tư tưởng vô sản và tư sản, từng bước xây dựng văn hóa mới XHCN. Xã hội còn nhiều giai cấp, tầng lớp vừa hợp tác vừa đấu tranh, phân biệt nông thôn–thành thị, trí óc–chân tay, thiết lập công bằng theo nguyên tắc phân phối theo lao động.',
        highlights: [
          'nền kinh tế nhiều thành phần',
          'chuyên chính vô sản',
          'đấu tranh giai cấp trong điều kiện cầm quyền',
          'tồn tại đan xen tư tưởng vô sản và tư sản',
          'vừa hợp tác vừa đấu tranh',
          'phân phối theo lao động',
        ],
        mnemonic:
          'Ảnh neo: 4 mảnh ghép đan xen Cũ & Mới — KT (nhiều thành phần) · CT (chuyên chính VS, xây dựng hòa bình) · VH (vô sản vs tư sản) · XH (hợp tác & đấu tranh).',
        keywords: [
          'KT: nhiều thành phần kể cả đối lập (5 TP ở Nga)',
          'CT: chuyên chính vô sản; đấu tranh giai cấp kiểu mới',
          'VH-TT: đan xen tư tưởng vô sản & tư sản',
          'XH: nhiều tầng lớp hợp tác/đấu tranh; phân phối theo lao động',
        ],
      },
      {
        id: 'q3-b3',
        role: 'concept',
        label: '3. Bối cảnh xuất phát & Đặc điểm quá độ ở Việt Nam',
        reading:
          'Việt Nam quá độ lên CNXH bỏ qua chế độ TBCN trong điều kiện thuận lợi và khó khăn đan xen: Xuất phát điểm rất thấp từ xã hội thuộc địa, nửa phong kiến, hậu quả chiến tranh nặng nề và nhiều tàn dư; các thế lực thù địch thường xuyên chống phá. Đồng thời cuộc cách mạng KH-CN hiện đại và quốc tế hóa tạo cả thời cơ rút ngắn lẫn thách thức cạnh tranh gay gắt; thời đại ngày nay vẫn là thời đại quá độ từ CNTB lên CNXH nên lựa chọn con đường bỏ qua chế độ TBCN là tất yếu khoa học duy nhất đúng ở Việt Nam.',
        highlights: [
          'thuộc địa, nửa phong kiến',
          'hậu quả chiến tranh nặng nề',
          'cách mạng KH-CN hiện đại và quốc tế hóa',
          'lựa chọn con đường bỏ qua chế độ TBCN là tất yếu',
        ],
        mnemonic:
          'Ảnh neo: Điểm xuất phát thấp (hậu chiến, nửa PK) nhưng gặp Gió lớn KH-CN toàn cầu -> chỉ có 1 đường lên thẳng CNXH.',
        keywords: [
          'Xuất phát thấp: thuộc địa nửa PK, hậu quả chiến tranh',
          'Thế lực thù địch chống phá & tàn dư cũ',
          'Thời cơ & thách thức từ KH-CN, toàn cầu hóa',
          'Lựa chọn duy nhất đúng & tất yếu khách quan',
        ],
      },
      {
        id: 'q3-b4',
        parentId: 'q3-b3',
        role: 'application',
        label: '4. Thực chất "bỏ qua chế độ tư bản chủ nghĩa" (Đại hội IX)',
        reading:
          'Đại hội IX xác định thực chất con đường quá độ bỏ qua chế độ TBCN gồm 4 nội dung đầy đủ: Thứ nhất, đó là con đường cách mạng tất yếu khách quan ở nước ta. Thứ hai, "bỏ qua" tức là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa. Thứ ba, phải tiếp thu, kế thừa những thành tựu nhân loại đạt được dưới CNTB, đặc biệt về khoa học - công nghệ và quản lý để phát triển nhanh LLSX và xây dựng kinh tế hiện đại. Thứ tư, tạo sự biến đổi về chất trên mọi lĩnh vực, là sự nghiệp khó khăn lâu dài qua nhiều chặng đường, đòi hỏi quyết tâm chính trị cao.',
        highlights: [
          'bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa',
          'tiếp thu, kế thừa những thành tựu',
          'khoa học - công nghệ và quản lý',
          'biến đổi về chất trên mọi lĩnh vực',
        ],
        mnemonic:
          'Ảnh neo: Công thức 2 mặt của "Bỏ qua" — BỎ thống trị QHSX/KTTT TBCN, nhưng NHẶT lấy KH-CN & Quản lý để đổi chất LLSX.',
        keywords: [
          '1. Con đường tất yếu khách quan',
          '2. Bỏ qua vị trí thống trị QHSX & KTTT TBCN',
          '3. Kế thừa thành tựu KH-CN & quản lý từ CNTB',
          '4. Biến đổi về chất toàn diện, lâu dài, nhiều chặng',
        ],
      },
    ],
    criteria: [
      {
        id: 'q3-c1-tinh-tat-yeu',
        kind: 'content',
        description:
          'Giải thích đúng tính tất yếu của thời kỳ quá độ và phân biệt hai loại hình quá độ trực tiếp vs gián tiếp (nước lạc hậu có thể rút ngắn)',
        blockIds: ['q3-b1'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q3-c2-dac-diem-chung',
        kind: 'content',
        description:
          'Trình bày đủ đặc điểm của TKQĐ trên 4 lĩnh vực (kinh tế nhiều thành phần, chính trị chuyên chính vô sản, tư tưởng-văn hóa đan xen, xã hội nhiều giai tầng)',
        blockIds: ['q3-b2'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q3-c3-dac-diem-vn',
        kind: 'content',
        description:
          'Nêu đặc điểm xuất phát và bối cảnh quốc tế khi Việt Nam bước vào TKQĐ (thuộc địa nửa phong kiến, chiến tranh, KH-CN và toàn cầu hóa)',
        blockIds: ['q3-b3'],
        partialUnits: 75,
        metUnits: 150,
      },
      {
        id: 'q3-c4-thuc-chat-bo-qua',
        kind: 'content',
        description:
          'Làm rõ thực chất "bỏ qua chế độ TBCN" theo Đại hội IX: bỏ qua vị trí thống trị của QHSX và KTTT TBCN, nhưng kế thừa thành tựu KH-CN, quản lý để phát triển LLSX',
        blockIds: ['q3-b4'],
        partialUnits: 150,
        metUnits: 300,
      },
      {
        id: 'q3-c5-dien-dat',
        kind: 'expression',
        description:
          'Lập luận mạch lạc giữa lý luận chung và thực tiễn Việt Nam, không nhầm "bỏ qua chế độ TBCN" thành phủ nhận sạch trơn thành tựu nhân loại',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
  {
    id: 'cnxhkh-q04',
    topicId: 'transition',
    sourceNumber: 4,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Lý luận của chủ nghĩa Mác – Lênin về đặc trưng của chủ nghĩa xã hội? Quan điểm của đảng cộng sản Việt Nam về mô hình chủ nghĩa xã hội ở Việt Nam?',
    rubricVersion: 'phi1002-q04-v1',
    blocks: [
      {
        id: 'q4-b1',
        role: 'characteristics',
        label: '1. Sáu đặc trưng bản chất của CNXH theo Mác – Lênin',
        reading:
          'Chủ nghĩa Mác - Lênin khái quát 6 đặc trưng cơ bản của CNXH: (1) Giải phóng giai cấp, dân tộc, xã hội và con người, tạo điều kiện phát triển toàn diện. (2) Có nền kinh tế phát triển cao dựa trên LLSX hiện đại và chế độ công hữu về TLSX chủ yếu (phân phối chủ yếu theo lao động). (3) Là chế độ xã hội do nhân dân lao động làm chủ. (4) Có nhà nước kiểu mới mang bản chất giai cấp công nhân, đại biểu lợi ích và ý chí của nhân dân lao động. (5) Có nền văn hóa phát triển cao, kế thừa giá trị văn hóa dân tộc và tinh hoa nhân loại. (6) Bảo đảm bình đẳng, đoàn kết giữa các dân tộc và có quan hệ hữu nghị, hợp tác với nhân dân các nước trên thế giới.',
        highlights: [
          'Giải phóng giai cấp, dân tộc, xã hội và con người',
          'LLSX hiện đại và chế độ công hữu về TLSX chủ yếu',
          'do nhân dân lao động làm chủ',
          'nhà nước kiểu mới mang bản chất giai cấp công nhân',
          'nền văn hóa phát triển cao',
          'bình đẳng, đoàn kết giữa các dân tộc',
        ],
        mnemonic:
          'Ảnh neo 6 ngón tay Mác-Lênin: Giải phóng con người -> Kinh tế công hữu -> Dân làm chủ -> Nhà nước GCCN -> Văn hóa cao -> Đoàn kết quốc tế.',
        keywords: [
          '1. Giải phóng giai cấp, dân tộc, xã hội, con người',
          '2. Kinh tế cao: LLSX hiện đại + công hữu TLSX',
          '3. Do nhân dân lao động làm chủ',
          '4. Nhà nước kiểu mới bản chất GCCN',
          '5. Văn hóa cao (dân tộc + nhân loại) · 6. Bình đẳng, hữu nghị',
        ],
      },
      {
        id: 'q4-b2',
        role: 'concept',
        label: '2. Con đường quá độ & 8 đặc trưng mô hình CNXH Việt Nam (Cương lĩnh 2011)',
        reading:
          'Đảng Cộng sản Việt Nam xác định đi lên CNXH bỏ qua vị trí thống trị của QHSX và KTTT TBCN nhưng kế thừa thành tựu KH-CN, quản lý. Theo Cương lĩnh 2011, mô hình CNXH ở Việt Nam gồm 8 đặc trưng: (1) Dân giàu, nước mạnh, dân chủ, công bằng, văn minh; (2) Do nhân dân làm chủ; (3) Có nền kinh tế phát triển cao dựa trên LLSX hiện đại và QHSX tiến bộ phù hợp; (4) Có nền văn hóa tiên tiến, đậm đà bản sắc dân tộc; (5) Con người có cuộc sống ấm no, tự do, hạnh phúc, phát triển toàn diện; (6) Các dân tộc trong cộng đồng VN bình đẳng, đoàn kết, tôn trọng và giúp nhau cùng phát triển; (7) Có Nhà nước pháp quyền XHCN của dân, do dân, vì dân do Đảng Cộng sản lãnh đạo; (8) Có quan hệ hữu nghị và hợp tác với các nước trên thế giới.',
        highlights: [
          'Dân giàu, nước mạnh, dân chủ, công bằng, văn minh',
          'QHSX tiến bộ phù hợp',
          'tiên tiến, đậm đà bản sắc dân tộc',
          'ấm no, tự do, hạnh phúc',
          'Nhà nước pháp quyền XHCN',
        ],
        mnemonic:
          'Ảnh neo Ngôi nhà 8 cột VN (2011): Mái = Dân giàu nước mạnh... · Cột: Dân chủ · Kinh tế · Văn hóa · Con người · Dân tộc · NNPQ · Hữu nghị.',
        keywords: [
          'Mục tiêu tổng quát: Dân giàu, nước mạnh, dân chủ, công bằng, văn minh',
          'Nhân dân làm chủ · NNPQ XHCN do Đảng lãnh đạo',
          'Kinh tế: LLSX hiện đại + QHSX tiến bộ phù hợp',
          'Văn hóa bản sắc · Con người ấm no · Dân tộc bình đẳng · Hợp tác quốc tế',
        ],
      },
      {
        id: 'q4-b3',
        parentId: 'q4-b2',
        role: 'application',
        label: '3. Tám phương hướng xây dựng & Giải quyết các mối quan hệ lớn',
        reading:
          'Để hiện thực hóa mô hình CNXH, Đảng đề ra 8 phương hướng cơ bản: đẩy mạnh CNH-HĐH gắn kinh tế tri thức và bảo vệ môi trường; phát triển kinh tế thị trường định hướng XHCN; xây dựng văn hóa tiên tiến đậm đà bản sắc và tiến bộ công bằng xã hội; bảo đảm quốc phòng, an ninh; đối ngoại độc lập, tự chủ, hòa bình, hội nhập; xây dựng nền dân chủ XHCN và đại đoàn kết toàn dân tộc; xây dựng Nhà nước pháp quyền XHCN; xây dựng Đảng trong sạch, vững mạnh — đồng thời giải quyết tốt các mối quan hệ lớn (đổi mới–ổn định–phát triển; KTTT–định hướng XHCN; Đảng lãnh đạo–Nhà nước quản lý–Nhân dân làm chủ).',
        highlights: [
          'CNH-HĐH gắn kinh tế tri thức và bảo vệ môi trường',
          'kinh tế thị trường định hướng XHCN',
          'đối ngoại độc lập, tự chủ',
          'xây dựng Đảng trong sạch, vững mạnh',
          'các mối quan hệ lớn',
        ],
        mnemonic:
          'Ảnh neo 8 mũi tên hành động: KT (CNH + KTTT) · VH-XH · QP-AN & Đối ngoại · 3 trụ Hệ thống CT (Dân chủ - Nhà nước - Đảng).',
        keywords: [
          'CNH-HĐH gắn KT tri thức & môi trường; KTTT ĐH XHCN',
          'Văn hóa, công bằng XH; QP-AN; Đối ngoại độc lập hội nhập',
          'Dân chủ & đại đoàn kết; NNPQ XHCN; Đảng trong sạch vững mạnh',
          'Giải quyết tốt 8 mối quan hệ lớn',
        ],
      },
      {
        id: 'q4-b4',
        parentId: 'q4-b2',
        role: 'concept',
        label: '4. Mục tiêu chiến lược đến giữa thế kỷ XXI (Đại hội XIII)',
        reading:
          'Đại hội XIII của Đảng cụ thể hóa các cột mốc phát triển chiến lược: Đến năm 2025 là nước đang phát triển, có công nghiệp theo hướng hiện đại, vượt qua mức thu nhập trung bình thấp. Đến năm 2030 là nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao. Đến năm 2045 trở thành nước phát triển, thu nhập cao.',
        highlights: [
          'Đến năm 2025',
          'vượt qua mức thu nhập trung bình thấp',
          'Đến năm 2030',
          'thu nhập trung bình cao',
          'Đến năm 2045',
          'nước phát triển, thu nhập cao',
        ],
        mnemonic:
          'Ảnh neo 3 bậc thang thời gian: 2025 (Vượt TB thấp) -> 2030 (CN hiện đại, TB cao) -> 2045 (Phát triển, Thu nhập cao).',
        keywords: [
          '2025: đang phát triển, vượt thu nhập TB thấp',
          '2030: công nghiệp hiện đại, thu nhập TB cao',
          '2045: nước phát triển, thu nhập cao',
        ],
      },
    ],
    criteria: [
      {
        id: 'q4-c1-dac-trung-mln',
        kind: 'content',
        description:
          'Nêu đủ 6 đặc trưng bản chất của CNXH theo lý luận Mác – Lênin (giải phóng con người, công hữu & LLSX hiện đại, dân làm chủ, nhà nước GCCN, văn hóa cao, bình đẳng đoàn kết)',
        blockIds: ['q4-b1'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q4-c2-tam-dac-trung-vn',
        kind: 'content',
        description:
          'Trình bày đúng quan điểm về con đường quá độ bỏ qua chế độ TBCN và 8 đặc trưng mô hình CNXH Việt Nam theo Cương lĩnh 2011 (dân giàu nước mạnh..., QHSX tiến bộ phù hợp...)',
        blockIds: ['q4-b2'],
        partialUnits: 150,
        metUnits: 300,
      },
      {
        id: 'q4-c3-phuong-huong',
        kind: 'content',
        description:
          'Nêu 8 phương hướng cơ bản xây dựng CNXH ở Việt Nam và yêu cầu xử lý các mối quan hệ lớn',
        blockIds: ['q4-b3'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q4-c4-muc-tieu-2045',
        kind: 'content',
        description:
          'Nêu chính xác 3 cột mốc mục tiêu chiến lược Đại hội XIII (2025, 2030, 2045)',
        blockIds: ['q4-b4'],
        partialUnits: 75,
        metUnits: 150,
      },
      {
        id: 'q4-c5-dien-dat',
        kind: 'expression',
        description:
          'Trình bày hệ thống, đối chiếu hợp lý giữa đặc trưng lý luận Mác – Lênin và sự vận dụng sáng tạo trong mô hình CNXH Việt Nam',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
  {
    id: 'cnxhkh-q05',
    topicId: 'democracy',
    sourceNumber: 5,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Lý luận của chủ nghĩa Mác – Lênin về bản chất của nền dân chủ xã hội chủ nghĩa? Đặc điểm của nhà nước pháp quyền xã hội chủ nghĩa ở Việt Nam?',
    rubricVersion: 'phi1002-q05-v1',
    blocks: [
      {
        id: 'q5-b1',
        role: 'concept',
        label: '1. Bản chất chính trị · Nhất nguyên & Quyền lực nhân dân',
        reading:
          'Dưới sự lãnh đạo duy nhất của một Đảng của giai cấp công nhân (mang tính nhất nguyên về chính trị), trên mọi lĩnh vực xã hội đều thực hiện quyền lực của nhân dân. Đảng lãnh đạo toàn xã hội không phải chỉ cho riêng giai cấp công nhân mà chủ yếu để thực hiện quyền lực và lợi ích của toàn thể nhân dân, với thực chất là Nhà nước của nhân dân, do nhân dân và vì nhân dân. Dân chủ XHCN vừa mang bản chất giai cấp công nhân, vừa có tính nhân dân rộng rãi và tính dân tộc sâu sắc, khác về chất so với nền dân chủ tư sản (vốn đa nguyên, đa đảng và phục vụ giai cấp tư sản).',
        highlights: [
          'lãnh đạo duy nhất của một Đảng',
          'nhất nguyên về chính trị',
          'quyền lực của nhân dân',
          'bản chất giai cấp công nhân',
          'tính nhân dân rộng rãi',
          'khác về chất so với nền dân chủ tư sản',
        ],
        mnemonic:
          'Ảnh neo: 1 Ngọn cờ Đảng duy nhất soi chiếu xuống toàn thể nhân dân — không đa nguyên như tư sản.',
        keywords: [
          '1 Đảng duy nhất / nhất nguyên chính trị',
          'Quyền lực thuộc về nhân dân',
          'Bản chất GCCN + nhân dân rộng rãi + dân tộc',
          'Khác dân chủ tư sản',
        ],
      },
      {
        id: 'q5-b2',
        parentId: 'q5-b1',
        role: 'characteristics',
        label: '2. Bản chất kinh tế · Công hữu & Phân phối theo lao động',
        reading:
          'Nền dân chủ XHCN dựa trên chế độ sở hữu xã hội (công hữu) về những tư liệu sản xuất chủ yếu, đáp ứng sự phát triển của lực lượng sản xuất hiện đại gắn với khoa học - công nghệ nhằm thỏa mãn nhu cầu vật chất và tinh thần của nhân dân lao động. Người dân làm chủ trong sản xuất, quản lý và phân phối; lấy lợi ích kinh tế của người lao động làm động lực cơ bản nhất và thực hiện phân phối theo kết quả lao động là chủ yếu.',
        highlights: [
          'sở hữu xã hội (công hữu)',
          'những tư liệu sản xuất chủ yếu',
          'lợi ích kinh tế của người lao động',
          'động lực cơ bản nhất',
          'phân phối theo kết quả lao động là chủ yếu',
        ],
        mnemonic:
          'Ảnh neo: Nhà máy chung (công hữu TLSX) -> làm nhiều hưởng nhiều (phân phối theo lao động).',
        keywords: [
          'Công hữu TLSX chủ yếu',
          'Làm chủ sản xuất & quản lý',
          'Lợi ích kinh tế người lao động = động lực',
          'Phân phối theo kết quả lao động',
        ],
      },
      {
        id: 'q5-b3',
        parentId: 'q5-b1',
        role: 'conditions',
        label: '3. Bản chất tư tưởng – văn hóa – xã hội & Điều kiện tiên quyết',
        reading:
          'Nền dân chủ XHCN lấy hệ tư tưởng Mác - Lênin làm chủ đạo đối với mọi hình thái ý thức xã hội khác; đồng thời kế thừa tinh hoa văn hóa truyền thống dân tộc và tiếp thu giá trị tiến bộ của nhân loại để nhân dân làm chủ giá trị tinh thần và phát triển cá nhân. Dân chủ XHCN chủ yếu được thực hiện thông qua nhà nước pháp quyền XHCN và có điều kiện tiên quyết là bảo đảm vai trò lãnh đạo duy nhất của Đảng Cộng sản nhằm nâng cao giác ngộ chính trị và chống lợi dụng dân chủ.',
        highlights: [
          'hệ tư tưởng Mác - Lênin làm chủ đạo',
          'kế thừa tinh hoa văn hóa truyền thống dân tộc',
          'tiếp thu giá trị tiến bộ của nhân loại',
          'điều kiện tiên quyết',
          'vai trò lãnh đạo duy nhất của Đảng Cộng sản',
        ],
        mnemonic:
          'Ảnh neo: Kim chỉ nam Mác-Lênin + Gốc tre dân tộc + Cửa sổ thế giới; chốt khóa = Đảng lãnh đạo.',
        keywords: [
          'Hệ tư tưởng Mác - Lênin chủ đạo',
          'Kế thừa truyền thống + tiếp thu nhân loại',
          'Thực hiện qua Nhà nước pháp quyền XHCN',
          'Điều kiện tiên quyết: Đảng Cộng sản lãnh đạo',
        ],
      },
      {
        id: 'q5-b4',
        role: 'application',
        label: '4. Ba đặc điểm nền tảng của Nhà nước pháp quyền XHCN VN (1–3)',
        reading:
          'Từ thực tiễn đổi mới, Nhà nước pháp quyền XHCN Việt Nam trước hết mang ba đặc điểm nền tảng: Thứ nhất, xây dựng nhà nước do nhân dân lao động làm chủ — Nhà nước của dân, do dân, vì dân. Thứ hai, Nhà nước được tổ chức và hoạt động dựa trên cơ sở của Hiến pháp và pháp luật. Thứ ba, quyền lực nhà nước là thống nhất, có sự phân công rõ ràng, phối hợp nhịp nhàng và kiểm soát giữa các cơ quan lập pháp, hành pháp và tư pháp.',
        highlights: [
          'của dân, do dân, vì dân',
          'dựa trên cơ sở của Hiến pháp và pháp luật',
          'quyền lực nhà nước là thống nhất',
          'phân công rõ ràng, phối hợp nhịp nhàng và kiểm soát',
          'lập pháp, hành pháp và tư pháp',
        ],
        mnemonic:
          'Ảnh neo 3 trụ đầu: (1) Gốc là Dân · (2) Khung là Hiến pháp · (3) 3 Bánh răng Lập–Hành–Tư phối hợp & kiểm soát chung 1 trục thống nhất.',
        keywords: [
          'Thứ 1: Của dân, do dân, vì dân',
          'Thứ 2: Thượng tôn Hiến pháp & pháp luật',
          'Thứ 3: Quyền lực thống nhất; phân công–phối hợp–kiểm soát 3 nhánh',
        ],
      },
      {
        id: 'q5-b5',
        parentId: 'q5-b4',
        role: 'application',
        label: '5. Ba đặc điểm cốt lõi của Nhà nước pháp quyền XHCN VN (4–6)',
        reading:
          'Thứ tư, Nhà nước do Đảng Cộng sản Việt Nam lãnh đạo (phù hợp Điều 4 Hiến pháp năm 2013) và chịu sự giám sát của nhân dân theo phương châm "Dân biết, dân bàn, dân làm, dân kiểm tra". Thứ năm, Nhà nước tôn trọng quyền con người, coi con người là chủ thể và trung tâm của sự phát triển. Thứ sáu, bộ máy nhà nước tổ chức và hoạt động theo nguyên tắc tập trung dân chủ, có phân công, phân cấp nhưng bảo đảm quyền lực thống nhất và sự chỉ đạo thống nhất của Trung ương.',
        highlights: [
          'Điều 4 Hiến pháp năm 2013',
          'Dân biết, dân bàn, dân làm, dân kiểm tra',
          'tôn trọng quyền con người',
          'trung tâm của sự phát triển',
          'nguyên tắc tập trung dân chủ',
          'chỉ đạo thống nhất của Trung ương',
        ],
        mnemonic:
          'Ảnh neo 3 trụ sau: (4) Điều 4 + 4 chữ Dân · (5) Con người ở tâm vòng tròn · (6) Tập trung dân chủ hướng về Trung ương.',
        keywords: [
          'Thứ 4: Đảng lãnh đạo (Điều 4 HP 2013) + Dân giám sát (4 chữ)',
          'Thứ 5: Quyền con người, con người là trung tâm',
          'Thứ 6: Tập trung dân chủ, phân cấp nhưng Trung ương thống nhất',
        ],
      },
    ],
    criteria: [
      {
        id: 'q5-c1-chinh-tri',
        kind: 'content',
        description:
          'Phân tích bản chất chính trị của dân chủ XHCN: Đảng Cộng sản lãnh đạo duy nhất (nhất nguyên), quyền lực thuộc về nhân dân, khác biệt chất với dân chủ tư sản',
        blockIds: ['q5-b1'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q5-c2-kinh-te',
        kind: 'content',
        description:
          'Trình bày bản chất kinh tế: công hữu về TLSX chủ yếu, lợi ích kinh tế của người lao động là động lực, phân phối theo kết quả lao động là chủ yếu',
        blockIds: ['q5-b2'],
        partialUnits: 75,
        metUnits: 150,
      },
      {
        id: 'q5-c3-tu-tuong-van-hoa',
        kind: 'content',
        description:
          'Nêu bản chất tư tưởng – văn hóa – xã hội (Mác – Lênin chủ đạo, kế thừa truyền thống dân tộc & tinh hoa nhân loại) và điều kiện tiên quyết là Đảng lãnh đạo',
        blockIds: ['q5-b3'],
        partialUnits: 75,
        metUnits: 150,
      },
      {
        id: 'q5-c4-nn-nen-tang',
        kind: 'content',
        description:
          'Nêu 3 đặc điểm nền tảng của Nhà nước pháp quyền XHCN Việt Nam: của dân–do dân–vì dân; dựa trên Hiến pháp & pháp luật; quyền lực thống nhất có phân công, phối hợp và kiểm soát giữa lập pháp–hành pháp–tư pháp',
        blockIds: ['q5-b4'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q5-c5-nn-cot-loi',
        kind: 'content',
        description:
          'Nêu 3 đặc điểm cốt lõi tiếp theo ở Việt Nam: Đảng lãnh đạo (Điều 4 HP 2013) & dân giám sát ("Dân biết, dân bàn, dân làm, dân kiểm tra"); tôn trọng quyền con người làm trung tâm; nguyên tắc tập trung dân chủ và chỉ đạo thống nhất từ Trung ương',
        blockIds: ['q5-b5'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q5-c6-dien-dat',
        kind: 'expression',
        description:
          'Diễn đạt rõ ràng hai vế câu hỏi, phân tách rành mạch các luận điểm và làm rõ mối quan hệ dân chủ XHCN thực hiện thông qua Nhà nước pháp quyền XHCN',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
  {
    id: 'cnxhkh-q06',
    topicId: 'alliances',
    sourceNumber: 6,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Lý luận của chủ nghĩa Mác- Lênin về tính tất yếu của liên minh giai cấp, tầng lớp trong thời kỳ quá độ lên chủ nghĩa xã hội? Nội dung của liên minh giai cấp, tầng lớp trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam?',
    rubricVersion: 'phi1002-q06-v1',
    blocks: [
      {
        id: 'q6-b1',
        role: 'conditions',
        label: '1. Tính tất yếu: Nguồn gốc lý luận & Góc độ chính trị - xã hội',
        reading:
          'C. Mác, Ph. Ăngghen và sau đó V.I. Lênin khẳng định liên minh giữa GCCN với giai cấp nông dân và các tầng lớp lao động khác là vấn đề mang tính nguyên tắc bảo đảm thắng lợi của cách mạng XHCN cả khi giành chính quyền lẫn trong suốt quá trình xây dựng CNXH. Dưới góc độ chính trị - xã hội, theo quy luật tập hợp lực lượng trong đấu tranh giai cấp, GCCN phải liên minh để tạo sức mạnh tổng hợp dưới sự lãnh đạo của ĐCS, vừa bảo vệ thành quả cách mạng vừa củng cố vững chắc chế độ chính trị XHCN (nhất là liên minh công - nông - trí thức).',
        highlights: [
          'vấn đề mang tính nguyên tắc',
          'giành chính quyền lẫn trong suốt quá trình xây dựng CNXH',
          'quy luật tập hợp lực lượng',
          'tạo sức mạnh tổng hợp',
          'củng cố vững chắc chế độ chính trị',
        ],
        mnemonic:
          'Ảnh neo: Tam giác Công–Nông–Trí gắn lại thành Khối khiên Chính trị: không chỉ lúc khởi nghĩa mà suốt cả TKQĐ.',
        keywords: [
          'Mác-Ăngghen & Lênin: liên minh = nguyên tắc sống còn',
          'Tập hợp lực lượng, tạo sức mạnh tổng hợp',
          'Củng cố nền tảng chính trị - xã hội XHCN',
        ],
      },
      {
        id: 'q6-b2',
        parentId: 'q6-b1',
        role: 'conditions',
        label: '2. Tính tất yếu dưới góc độ kinh tế (Quyết định nhất)',
        reading:
          'Khi bước vào xây dựng xã hội mới, tính tất yếu kinh tế của liên minh nổi lên là nhân tố quyết định nhất cho thắng lợi hoàn toàn của CNXH. Liên minh xuất phát từ yêu cầu khách quan của công nghiệp hóa, hiện đại hóa và chuyển dịch cơ cấu từ nông nghiệp nhỏ sang sản xuất hàng hóa lớn, gắn kết công nghiệp, nông nghiệp, dịch vụ và KH-CN trong cơ cấu kinh tế quốc dân thống nhất; đồng thời xuất phát từ lợi ích kinh tế thiết thân giữa các chủ thể và yêu cầu giải quyết kịp thời mâu thuẫn lợi ích để tạo đồng thuận xã hội.',
        highlights: [
          'nhân tố quyết định nhất',
          'công nghiệp hóa, hiện đại hóa',
          'cơ cấu kinh tế quốc dân thống nhất',
          'lợi ích kinh tế thiết thân',
          'giải quyết kịp thời mâu thuẫn lợi ích',
        ],
        mnemonic:
          'Ảnh neo: Bốn bánh răng Công – Nông – Dịch vụ – KHCN khớp vào nhau vì Lợi ích kinh tế chung.',
        keywords: [
          'Nhân tố quyết định nhất khi xây dựng CNXH',
          'Chuyển dịch cơ cấu & gắn kết Công-Nông-Dịch vụ-KHCN',
          'Lợi ích kinh tế thiết thân & giải quyết mâu thuẫn lợi ích',
        ],
      },
      {
        id: 'q6-b3',
        role: 'application',
        label: '3. Nội dung kinh tế của liên minh ở Việt Nam',
        reading:
          'Ở Việt Nam, nội dung kinh tế là nội dung cơ bản quyết định nhất, tạo cơ sở vật chất - kỹ thuật cho liên minh, thỏa mãn nhu cầu và lợi ích kinh tế thiết thân của công nhân, nông dân, trí thức và các tầng lớp khác (mở rộng hợp tác với đội ngũ doanh nhân). Thực hiện qua việc xác định đúng tiềm lực, nhu cầu và cơ cấu kinh tế từng vùng/ngành tránh đầu tư lãng phí; tổ chức giao lưu, liên kết kinh tế Công nghiệp - Nông nghiệp - KH-CN - Dịch vụ và đẩy mạnh chuyển giao, ứng dụng công nghệ cao vào sản xuất.',
        highlights: [
          'nội dung cơ bản quyết định nhất',
          'cơ sở vật chất - kỹ thuật',
          'hợp tác với đội ngũ doanh nhân',
          'liên kết kinh tế Công nghiệp - Nông nghiệp - KH-CN - Dịch vụ',
          'chuyển giao, ứng dụng công nghệ cao',
        ],
        mnemonic:
          'Ảnh neo: Nhà nước + Công + Nông + Trí + Doanh nhân cùng đặt bản thiết kế đầu tư & chuyển giao công nghệ cao.',
        keywords: [
          'Nội dung cơ bản quyết định nhất (CSVC-KT)',
          'Công-Nông-Trí liên kết mở rộng với Doanh nhân',
          'Xác định đúng tiềm lực, cơ cấu kinh tế, tránh lãng phí',
          'Liên kết chuỗi & chuyển giao KH-CN cao',
        ],
      },
      {
        id: 'q6-b4',
        parentId: 'q6-b3',
        role: 'application',
        label: '4. Nội dung chính trị & Văn hóa - xã hội của liên minh ở VN',
        reading:
          'Về chính trị, khối liên minh tạo nền tảng vững chắc cho đại đoàn kết toàn dân: giữ vững lập trường chính trị - tư tưởng của GCCN và vai trò lãnh đạo của ĐCSVN; hoàn thiện dân chủ XHCN và NNPQ XHCN của dân, do dân, vì dân; xây dựng Đảng trong sạch vững mạnh và đấu tranh chống âm mưu "diễn biến hòa bình". Về văn hóa - xã hội, các lực lượng cùng xây dựng nền văn hóa tiên tiến đậm đà bản sắc dân tộc, gắn tăng trưởng kinh tế với phát triển con người (chân - thiện - mỹ), nâng cao dân trí và nguồn nhân lực, xóa đói giảm nghèo, chăm sóc sức khỏe và bảo đảm an sinh xã hội.',
        highlights: [
          'đại đoàn kết toàn dân',
          'vai trò lãnh đạo của ĐCSVN',
          'âm mưu "diễn biến hòa bình',
          'gắn tăng trưởng kinh tế với phát triển con người',
          'xóa đói giảm nghèo',
          'an sinh xã hội',
        ],
        mnemonic:
          'Ảnh neo: Trục Chính trị giữ vững Đảng + Dân chủ + Chống "diễn biến"; Trục VH-XH gắn Tăng trưởng với An sinh & Giảm nghèo.',
        keywords: [
          'Chính trị: giữ lập trường GCCN & lãnh đạo của Đảng',
          'Phát huy dân chủ, NNPQ, chống "diễn biến hòa bình"',
          'VH-XH: văn hóa bản sắc, con người chân-thiện-mỹ',
          'Gắn tăng trưởng KT với giảm nghèo & an sinh XH',
        ],
      },
    ],
    criteria: [
      {
        id: 'q6-c1-tat-yeu-ct-xh',
        kind: 'content',
        description:
          'Nêu đúng nguồn gốc lý luận Mác – Lênin và tính tất yếu chính trị - xã hội của liên minh (nguyên tắc thắng lợi từ giành chính quyền đến xây dựng CNXH, tập hợp lực lượng)',
        blockIds: ['q6-b1'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q6-c2-tat-yeu-kinh-te',
        kind: 'content',
        description:
          'Phân tích tính tất yếu kinh tế (nhân tố quyết định nhất khi xây dựng CNXH, yêu cầu chuyển dịch cơ cấu & gắn kết các lĩnh vực, lợi ích kinh tế thiết thân)',
        blockIds: ['q6-b2'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q6-c3-noi-dung-kinh-te-vn',
        kind: 'content',
        description:
          'Trình bày nội dung kinh tế của liên minh ở Việt Nam (hợp tác công–nông–trí mở rộng sang doanh nhân, xác định đúng cơ cấu kinh tế, liên kết ngành/vùng và chuyển giao KH-CN)',
        blockIds: ['q6-b3'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q6-c4-noi-dung-ct-vh-vn',
        kind: 'content',
        description:
          'Nêu đủ nội dung chính trị (vai trò Đảng, dân chủ/NNPQ, chống diễn biến hòa bình) và văn hóa - xã hội (văn hóa bản sắc, gắn tăng trưởng với công bằng/an sinh/giảm nghèo)',
        blockIds: ['q6-b4'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q6-c5-dien-dat',
        kind: 'expression',
        description:
          'Kết cấu chặt chẽ giữa Tính tất yếu (2 góc độ) và 3 nội dung ở Việt Nam, nhấn mạnh đúng vị trí quyết định của mặt kinh tế',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
  {
    id: 'cnxhkh-q07',
    topicId: 'ethnicity-religion',
    sourceNumber: 7,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Nội dung Cương lĩnh dân tộc của chủ nghĩa Mác-Lênin? Đặc điểm dân tộc Việt Nam và chính sách dân tộc của nhà nước Việt Nam hiện nay?',
    rubricVersion: 'phi1002-q07-v1',
    blocks: [
      {
        id: 'q7-b1',
        role: 'concept',
        label: '1. Cương lĩnh dân tộc (1–2): Bình đẳng & Quyền tự quyết',
        reading:
          'Cương lĩnh dân tộc của V.I. Lênin gồm ba nội dung lớn. Thứ nhất, các dân tộc hoàn toàn bình đẳng: không phân biệt lớn nhỏ hay trình độ, có quyền và nghĩa vụ ngang nhau trên mọi lĩnh vực cả về pháp lý và thực tế; phải thủ tiêu áp bức giai cấp để xóa áp bức dân tộc và chống phân biệt chủng tộc. Thứ hai, các dân tộc được quyền tự quyết: quyền tự quyết định vận mệnh, lựa chọn chế độ chính trị và con đường phát triển, gồm quyền tách ra lập quốc gia độc lập hoặc tự nguyện liên hiệp bình đẳng; nhưng phải đứng trên lập trường GCCN và không đồng nhất với chiêu bài kích động ly khai của tộc người thiểu số.',
        highlights: [
          'các dân tộc hoàn toàn bình đẳng',
          'thủ tiêu áp bức giai cấp để xóa áp bức dân tộc',
          'các dân tộc được quyền tự quyết',
          'lập trường GCCN',
          'kích động ly khai',
        ],
        mnemonic:
          'Ảnh neo: Cán cân Bình đẳng -> La bàn Tự quyết (tách hoặc liên hiệp, nhưng CẤM lợi dụng ly khai).',
        keywords: [
          '1. Hoàn toàn bình đẳng (pháp lý + thực tế; xóa áp bức giai cấp)',
          '2. Quyền tự quyết (vận mệnh, tách/liên hiệp trên lập trường GCCN)',
          'Chống lợi dụng "tự quyết" để kích động ly khai',
        ],
      },
      {
        id: 'q7-b2',
        parentId: 'q7-b1',
        role: 'conditions',
        label: '2. Cương lĩnh dân tộc (3): Liên hiệp công nhân tất cả các dân tộc',
        reading:
          'Thứ ba, liên hiệp công nhân tất cả các dân tộc lại: phản ánh sự thống nhất giữa giải phóng dân tộc với giải phóng giai cấp, gắn bó chủ nghĩa yêu nước với chủ nghĩa quốc tế chân chính. Đây là cơ sở vững chắc để đoàn kết nhân dân lao động các dân tộc chống chủ nghĩa đế quốc, vừa là nội dung chủ yếu vừa là giải pháp quan trọng liên kết cả ba nội dung Cương lĩnh thành một chỉnh thể.',
        highlights: [
          'liên hiệp công nhân tất cả các dân tộc',
          'giải phóng dân tộc với giải phóng giai cấp',
          'yêu nước với chủ nghĩa quốc tế chân chính',
          'giải pháp quan trọng liên kết cả ba nội dung',
        ],
        mnemonic:
          'Ảnh neo: Sợi dây xích Liên hiệp công nhân buộc chặt Bình đẳng + Tự quyết thành 1 khối thống nhất.',
        keywords: [
          '3. Liên hiệp công nhân tất cả các dân tộc',
          'Thống nhất giải phóng dân tộc & giải phóng giai cấp',
          'Nội dung chủ yếu + giải pháp liên kết chỉnh thể',
        ],
      },
      {
        id: 'q7-b3',
        role: 'characteristics',
        label: '3. Đặc điểm dân tộc Việt Nam (1–3: Dân số, Cư trú, Địa bàn)',
        reading:
          'Việt Nam là quốc gia đa tộc người (54 dân tộc) với 3 đặc điểm nhân khẩu - không gian đầu tiên: Thứ nhất, chênh lệch số dân rõ rệt (người Kinh chiếm đa số 85,3%; trong 53 dân tộc thiểu số, đông nhất là Tày ~1,85 triệu, ít nhất như Ơ Đu chỉ 428 người nên rất cần chính sách bảo tồn dân số và văn hóa). Thứ hai, các dân tộc cư trú xen kẽ, không có lãnh thổ tộc người riêng — vừa thuận lợi giao lưu, thống nhất trong đa dạng, vừa dễ bị lợi dụng gây xung đột. Thứ ba, dân tộc thiểu số chỉ chiếm ~14,3% dân số nhưng phân bố trên 3/4 diện tích ở địa bàn chiến lược trọng yếu về kinh tế, quốc phòng, an ninh (biên giới, hải đảo, miền núi) và có quan hệ dòng tộc xuyên biên giới.',
        highlights: [
          '54 dân tộc',
          'chênh lệch số dân rõ rệt',
          'cư trú xen kẽ, không có lãnh thổ tộc người riêng',
          'trên 3/4 diện tích ở địa bàn chiến lược trọng yếu',
        ],
        mnemonic:
          'Ảnh neo 3 con số: 54 chênh lệch (Kinh 85,3% vs Ơ Đu 428) · Xen kẽ không vùng riêng · 14,3% người giữ 3/4 đất biên giới.',
        keywords: [
          '1. Chênh lệch số dân (54 DT; Kinh đa số, ít người cần bảo tồn)',
          '2. Cư trú xen kẽ, không lãnh thổ riêng (2 mặt thuận/khó)',
          '3. DTTS cư trú ở địa bàn chiến lược trọng yếu (3/4 diện tích)',
        ],
      },
      {
        id: 'q7-b4',
        parentId: 'q7-b3',
        role: 'characteristics',
        label: '4. Đặc điểm dân tộc Việt Nam (4–6: Phát triển, Đoàn kết, Văn hóa)',
        reading:
          'Ba đặc điểm tiếp theo của dân tộc Việt Nam: Thứ tư, trình độ phát triển kinh tế, văn hóa, xã hội không đều giữa các dân tộc nên phải từng bước giảm và xóa bỏ khoảng cách phát triển. Thứ năm, các dân tộc có truyền thống đoàn kết, gắn bó lâu đời trong cộng đồng quốc gia thống nhất hình thành từ lịch sử chinh phục thiên nhiên và chống ngoại xâm. Thứ sáu, mỗi dân tộc có bản sắc văn hóa riêng góp phần làm nên nền văn hóa Việt Nam thống nhất trong đa dạng.',
        highlights: [
          'trình độ phát triển kinh tế, văn hóa, xã hội không đều',
          'giảm và xóa bỏ khoảng cách phát triển',
          'truyền thống đoàn kết, gắn bó lâu đời',
          'thống nhất trong đa dạng',
        ],
        mnemonic:
          'Ảnh neo 3 nét: (4) Bậc thang lệch trình độ cần kéo phẳng · (5) Bó đũa đoàn kết giữ nước · (6) Vườn hoa 54 sắc chung 1 gốc.',
        keywords: [
          '4. Trình độ KT-VH-XH không đều -> cần thu hẹp khoảng cách',
          '5. Truyền thống đoàn kết lâu đời chống ngoại xâm',
          '6. Bản sắc riêng -> Văn hóa VN thống nhất trong đa dạng',
        ],
      },
      {
        id: 'q7-b5',
        role: 'application',
        label: '5. Chính sách dân tộc của Đảng & Nhà nước Việt Nam (5 mặt)',
        reading:
          'Chính sách dân tộc hiện nay mang tính toàn diện trên 5 lĩnh vực: Về chính trị, thực hiện bình đẳng, đoàn kết, tôn trọng, giúp nhau cùng phát triển vì mục tiêu chung. Về kinh tế, ưu tiên phát triển miền núi, vùng sâu, vùng xa, biên giới để phát huy tiềm năng và thu hẹp chênh lệch. Về văn hóa, giữ gìn bản sắc, phát triển ngôn ngữ, nâng cao dân trí và chống "diễn biến hòa bình". Về xã hội, bảo đảm an sinh, xóa đói giảm nghèo, y tế, giáo dục phù hợp đặc thù từng vùng. Về an ninh - quốc phòng, giữ ổn định chính trị, tăng cường quan hệ quân dân và xây dựng thế trận quốc phòng toàn dân.',
        highlights: [
          'bình đẳng, đoàn kết, tôn trọng, giúp nhau cùng phát triển',
          'phát triển miền núi, vùng sâu, vùng xa, biên giới',
          'giữ gìn bản sắc, phát triển ngôn ngữ',
          'an sinh, xóa đói giảm nghèo, y tế, giáo dục',
          'thế trận quốc phòng toàn dân',
        ],
        mnemonic:
          'Ảnh neo Bàn tay 5 ngón Chính sách: Chính trị (Bình đẳng) · Kinh tế (Đầu tư vùng núi) · Văn hóa (Giữ tiếng/bản sắc) · Xã hội (An sinh) · AN-QP (Quân dân).',
        keywords: [
          'Chính trị: bình đẳng, đoàn kết, tôn trọng giúp nhau',
          'Kinh tế: đầu tư miền núi, biên giới, xóa khoảng cách',
          'Văn hóa: giữ bản sắc, ngôn ngữ, chống diễn biến',
          'Xã hội: an sinh, giảm nghèo, y tế/giáo dục · AN-QP: thế trận toàn dân',
        ],
      },
    ],
    criteria: [
      {
        id: 'q7-c1-cuong-linh',
        kind: 'content',
        description:
          'Nêu đủ 3 nội dung Cương lĩnh dân tộc của Mác – Lênin: bình đẳng dân tộc, quyền tự quyết (kèm giới hạn chống ly khai), và liên hiệp công nhân tất cả các dân tộc',
        blockIds: ['q7-b1', 'q7-b2'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q7-c2-dac-diem-1-3',
        kind: 'content',
        description:
          'Trình bày 3 đặc điểm đầu của dân tộc VN: chênh lệch dân số giữa 54 dân tộc, cư trú xen kẽ không lãnh thổ riêng, phân bố ở địa bàn chiến lược trọng yếu',
        blockIds: ['q7-b3'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q7-c3-dac-diem-4-6',
        kind: 'content',
        description:
          'Trình bày 3 đặc điểm tiếp theo: trình độ phát triển không đều, truyền thống đoàn kết lâu đời, và bản sắc văn hóa thống nhất trong đa dạng',
        blockIds: ['q7-b4'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q7-c4-chinh-sach',
        kind: 'content',
        description:
          'Phân tích đầy đủ chính sách dân tộc toàn diện của Nhà nước Việt Nam trên cả 5 lĩnh vực: chính trị, kinh tế, văn hóa, xã hội, an ninh - quốc phòng',
        blockIds: ['q7-b5'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q7-c5-dien-dat',
        kind: 'expression',
        description:
          'Bố cục rõ ràng 3 vế (Cương lĩnh · 6 Đặc điểm VN · Chính sách 5 mặt), dẫn số liệu hoặc ví dụ hợp lý, diễn đạt mạch lạc',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
  {
    id: 'cnxhkh-q08',
    topicId: 'ethnicity-religion',
    sourceNumber: 8,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Nguyên tắc giải quyết vấn đề tôn giáo của chủ nghĩa Mác - Lênin trong thời kỳ quá độ lên chủ nghĩa xã hội? Đặc điểm tôn giáo ở Việt Nam và chính sách tôn giáo của nhà nước Việt Nam hiện nay?',
    rubricVersion: 'phi1002-q08-v1',
    blocks: [
      {
        id: 'q8-b1',
        role: 'conditions',
        label: '1. Bốn nguyên tắc giải quyết vấn đề tôn giáo (Mác – Lênin)',
        reading:
          'Trong thời kỳ quá độ, giải quyết vấn đề tôn giáo phải bảo đảm 4 nguyên tắc: (1) Tôn trọng, bảo đảm quyền tự do tín ngưỡng và không tín ngưỡng — thuộc quyền tự do tư tưởng, không ai được ép buộc hay ngăn cấm việc theo, đổi hoặc bỏ đạo. (2) Khắc phục dần ảnh hưởng tiêu cực của tôn giáo phải gắn liền với cải tạo xã hội cũ, xây dựng xã hội mới không còn áp bức, nghèo đói, thất học (không dùng mệnh lệnh hành chính xóa bỏ niềm tin). (3) Phân biệt hai mặt chính trị (mâu thuẫn đối kháng khi thế lực phản động lợi dụng tôn giáo) và tư tưởng (khác biệt niềm tin không đối kháng) để tránh cực đoan. (4) Có quan điểm lịch sử - cụ thể khi đánh giá từng tôn giáo qua từng giai đoạn.',
        highlights: [
          'quyền tự do tín ngưỡng và không tín ngưỡng',
          'gắn liền với cải tạo xã hội cũ, xây dựng xã hội mới',
          'Phân biệt hai mặt chính trị',
          'quan điểm lịch sử - cụ thể',
        ],
        mnemonic:
          'Ảnh neo 4 nguyên tắc: (1) Tự do tin/không tin · (2) Sửa gốc XH mới hết tiêu cực · (3) Tách Chính trị vs Tư tưởng · (4) Đặt vào Lịch sử cụ thể.',
        keywords: [
          '1. Tôn trọng tự do tín ngưỡng & không tín ngưỡng',
          '2. Gắn khắc phục tiêu cực với cải tạo/xây dựng XH mới',
          '3. Phân biệt 2 mặt chính trị (đối kháng) & tư tưởng',
          '4. Quan điểm lịch sử - cụ thể với từng tôn giáo',
        ],
      },
      {
        id: 'q8-b2',
        role: 'characteristics',
        label: '2. Năm đặc điểm tôn giáo ở Việt Nam',
        reading:
          'Tôn giáo ở Việt Nam có 5 đặc điểm nổi bật: Thứ nhất, là quốc gia có nhiều tôn giáo (43 tổ chức thuộc 16 tôn giáo được công nhận, gồm cả tôn giáo du nhập như Phật giáo, Công giáo, Tin Lành, Hồi giáo và nội sinh như Cao Đài, Hòa Hảo). Thứ hai, các tôn giáo đa dạng, đan xen, chung sống hòa bình và chưa từng xảy ra xung đột, chiến tranh tôn giáo. Thứ ba, phần lớn tín đồ là nhân dân lao động, có lòng yêu nước và tinh thần dân tộc. Thứ tư, hàng ngũ chức sắc có vai trò, vị trí quan trọng và uy tín với tín đồ, xu hướng tiến bộ ngày càng tăng. Thứ năm, các tôn giáo ở Việt Nam đều có quan hệ với tổ chức, cá nhân ở nước ngoài nên cần kết hợp hợp tác quốc tế với bảo vệ độc lập, chủ quyền.',
        highlights: [
          'nhiều tôn giáo',
          'chung sống hòa bình',
          'tín đồ là nhân dân lao động, có lòng yêu nước',
          'hàng ngũ chức sắc có vai trò, vị trí quan trọng',
          'quan hệ với tổ chức, cá nhân ở nước ngoài',
        ],
        mnemonic:
          'Ảnh neo bàn tay 5 đặc điểm VN: Nhiều đạo (ngoại+nội) · Chung sống hòa bình · Tín đồ yêu nước · Chức sắc có uy tín · Quan hệ quốc tế.',
        keywords: [
          '1. Nhiều tôn giáo (16 TG công nhận; ngoại nhập + nội sinh)',
          '2. Đa dạng, đan xen, chung sống hòa bình không chiến tranh TG',
          '3. Tín đồ phần lớn là NDLĐ yêu nước',
          '4. Chức sắc uy tín · 5. Quan hệ với tổ chức nước ngoài',
        ],
      },
      {
        id: 'q8-b3',
        role: 'application',
        label: '3. Chính sách tôn giáo hiện nay (Phần 1: Nhu cầu, Đoàn kết, Dân vận)',
        reading:
          'Chính sách của Đảng và Nhà nước VN gồm: Thứ nhất, khẳng định tín ngưỡng, tôn giáo là nhu cầu tinh thần của một bộ phận nhân dân, đang và sẽ tồn tại lâu dài cùng dân tộc trong quá trình xây dựng CNXH (tránh cả khuynh hướng chủ quan dùng hành chính xóa bỏ lẫn duy tâm coi tôn giáo bất biến); các tôn giáo bình đẳng và hoạt động trong khuôn khổ pháp luật. Thứ hai, thực hiện nhất quán chính sách đại đoàn kết dân tộc giữa đồng bào có đạo và không có đạo, giữ gìn thờ cúng tổ tiên tích cực, nghiêm cấm chia rẽ và mê tín dị đoan. Thứ ba, nội dung cốt lõi của công tác tôn giáo là công tác vận động quần chúng thông qua phát triển kinh tế - xã hội, nâng cao đời sống đồng bào.',
        highlights: [
          'nhu cầu tinh thần',
          'tồn tại lâu dài cùng dân tộc',
          'đại đoàn kết dân tộc',
          'nghiêm cấm chia rẽ và mê tín dị đoan',
          'công tác vận động quần chúng',
        ],
        mnemonic:
          'Ảnh neo 3 định hướng đầu: Tồn tại lâu dài theo luật · Đại đoàn kết không phân biệt · Cốt lõi là Vận động quần chúng qua nâng cao đời sống.',
        keywords: [
          'Tồn tại lâu dài cùng dân tộc; bình đẳng trước pháp luật',
          'Đại đoàn kết có đạo & không đạo; cấm chia rẽ, mê tín',
          'Cốt lõi: công tác vận động quần chúng & phát triển KT-XH',
        ],
      },
      {
        id: 'q8-b4',
        parentId: 'q8-b3',
        role: 'application',
        label: '4. Chính sách tôn giáo hiện nay (Phần 2: Hệ thống CT & Theo/Truyền đạo)',
        reading:
          'Thứ tư, công tác tôn giáo là trách nhiệm của cả hệ thống chính trị (Đảng, chính quyền, Mặt trận Tổ quốc và đoàn thể), vừa tăng cường quản lý nhà nước vừa đấu tranh với âm mưu lợi dụng tôn giáo gây phương hại lợi ích dân tộc. Thứ năm, về theo đạo và truyền đạo: mọi tín đồ có quyền tự do hành đạo tại gia đình và cơ sở thờ tự hợp pháp; các tổ chức tôn giáo hợp pháp được pháp luật bảo hộ; mọi hoạt động theo đạo, truyền đạo phải tuân thủ Hiến pháp và pháp luật, nghiêm cấm truyền đạo trái phép, tuyên truyền tà đạo hoặc ép buộc theo đạo.',
        highlights: [
          'trách nhiệm của cả hệ thống chính trị',
          'lợi dụng tôn giáo gây phương hại lợi ích dân tộc',
          'tự do hành đạo tại gia đình và cơ sở thờ tự hợp pháp',
          'tuân thủ Hiến pháp và pháp luật',
          'nghiêm cấm truyền đạo trái phép',
        ],
        mnemonic:
          'Ảnh neo 2 chốt thực thi: Cả hệ thống chính trị cùng làm · Theo/truyền đạo hợp pháp được bảo hộ, truyền trái phép/ép buộc bị cấm.',
        keywords: [
          'Trách nhiệm của cả hệ thống chính trị',
          'Quản lý nhà nước + đấu tranh lợi dụng tôn giáo',
          'Hành đạo hợp pháp được bảo hộ; cấm truyền đạo trái phép, ép buộc',
        ],
      },
    ],
    criteria: [
      {
        id: 'q8-c1-nguyen-tac',
        kind: 'content',
        description:
          'Trình bày đủ 4 nguyên tắc Mác – Lênin giải quyết vấn đề tôn giáo (tự do tín ngưỡng, gắn cải tạo xã hội mới, phân biệt 2 mặt chính trị–tư tưởng, lịch sử cụ thể)',
        blockIds: ['q8-b1'],
        partialUnits: 150,
        metUnits: 300,
      },
      {
        id: 'q8-c2-dac-diem-vn',
        kind: 'content',
        description:
          'Nêu đủ 5 đặc điểm tôn giáo ở Việt Nam (nhiều tôn giáo nội–ngoại, chung sống hòa bình, tín đồ yêu nước, vai trò chức sắc, quan hệ nước ngoài)',
        blockIds: ['q8-b2'],
        partialUnits: 150,
        metUnits: 300,
      },
      {
        id: 'q8-c3-chinh-sach-vn',
        kind: 'content',
        description:
          'Trình bày đủ 5 điểm chính sách tôn giáo VN (tồn tại lâu dài & bình đẳng trước pháp luật, đại đoàn kết, vận động quần chúng là cốt lõi, trách nhiệm cả hệ thống chính trị, quy định theo đạo và truyền đạo hợp pháp)',
        blockIds: ['q8-b3', 'q8-b4'],
        partialUnits: 150,
        metUnits: 300,
      },
      {
        id: 'q8-c4-dien-dat',
        kind: 'expression',
        description:
          'Diễn đạt chuẩn xác, phân biệt đúng tôn giáo với mê tín dị đoan và làm rõ quan điểm không dùng hành chính cấm đoán tín ngưỡng hợp pháp',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
  {
    id: 'cnxhkh-q09',
    topicId: 'family',
    sourceNumber: 9,
    sourceFile: CNXHKH_SOURCE_FILE,
    sourceNote: DEFAULT_SOURCE_NOTE,
    rubricLabel: 'Barem luyện tập STUDYHUB',
    prompt:
      'Cơ sở xây dựng gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội? Sự biến đổi của gia đình Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội?',
    rubricVersion: 'phi1002-q09-v1',
    blocks: [
      {
        id: 'q9-b1',
        role: 'conditions',
        label: '1. Cơ sở kinh tế - xã hội xây dựng gia đình mới',
        reading:
          'Cơ sở kinh tế - xã hội là sự phát triển của lực lượng sản xuất và quan hệ sản xuất mới XHCN với cốt lõi là chế độ sở hữu xã hội chủ nghĩa về tư liệu sản xuất từng bước thay thế sở hữu tư nhân. Xóa bỏ tư hữu về TLSX là xóa nguồn gốc của sự thống trị nam giới, áp bức và bất bình đẳng giữa vợ và chồng trong gia đình; biến lao động tư nhân trong gia đình thành lao động xã hội trực tiếp để phụ nữ được giải phóng; đồng thời đặt cơ sở cho hôn nhân tự nguyện dựa trên tình yêu thay vì tính toán kinh tế hay địa vị.',
        highlights: [
          'sở hữu xã hội chủ nghĩa về tư liệu sản xuất',
          'thay thế sở hữu tư nhân',
          'bất bình đẳng giữa vợ và chồng',
          'lao động xã hội trực tiếp',
          'hôn nhân tự nguyện dựa trên tình yêu',
        ],
        mnemonic:
          'Ảnh neo Kinh tế gia đình: Bỏ tư hữu TLSX -> Phụ nữ giải phóng -> Hôn nhân dựa trên Tình yêu, không vì tiền/địa vị.',
        keywords: [
          'LLSX phát triển + QHSX mới (công hữu TLSX)',
          'Xóa tư hữu = xóa nguồn gốc bất bình đẳng nam - nữ',
          'Lao động gia đình thành lao động xã hội',
          'Hôn nhân trên cơ sở tình yêu, giải phóng phụ nữ',
        ],
      },
      {
        id: 'q9-b2',
        parentId: 'q9-b1',
        role: 'conditions',
        label: '2. Cơ sở chính trị - xã hội & Cơ sở văn hóa',
        reading:
          'Cơ sở chính trị - xã hội là thiết lập chính quyền nhà nước XHCN của giai cấp công nhân và nhân dân lao động, xóa bỏ luật lệ lạc hậu đè nặng lên phụ nữ. Nhà nước thể hiện vai trò rõ nhất qua hệ thống pháp luật (như Luật Hôn nhân và gia đình) và các chính sách xã hội về bình đẳng giới, dân số, việc làm, y tế, bảo hiểm. Cơ sở văn hóa là sự hình thành giá trị văn hóa mới dựa trên hệ tư tưởng GCCN loại bỏ tập tục lạc hậu, kết hợp phát triển giáo dục, đào tạo và KH-CN nâng cao dân trí, tạo chuẩn mực mới điều chỉnh quan hệ gia đình (nếu thiếu cơ sở văn hóa, việc xây dựng gia đình sẽ lệch lạc).',
        highlights: [
          'chính quyền nhà nước XHCN',
          'Luật Hôn nhân và gia đình',
          'chính sách xã hội về bình đẳng giới',
          'giá trị văn hóa mới',
          'nâng cao dân trí',
        ],
        mnemonic:
          'Ảnh neo 2 bệ đỡ: Chính trị (Luật Hôn nhân + Chính sách an sinh) + Văn hóa (Dân trí cao + Bỏ hủ tục, thiếu sẽ lệch lạc).',
        keywords: [
          'Chính trị: Nhà nước XHCN xóa luật lệ lạc hậu',
          'Hệ thống luật (Luật Hôn nhân & gia đình) + chính sách bình đẳng',
          'Văn hóa: chuẩn mực mới, bỏ hủ tục, nâng cao dân trí & KH-CN',
        ],
      },
      {
        id: 'q9-b3',
        role: 'application',
        label: '3. Biến đổi cấu trúc & Quy mô gia đình Việt Nam',
        reading:
          'Gia đình Việt Nam hiện nay là "gia đình quá độ" trong bước chuyển từ xã hội nông nghiệp cổ truyền sang xã hội công nghiệp hiện đại. Cấu trúc gia đình truyền thống nhiều thế hệ từng bước giải thể, nhường chỗ cho gia đình đơn (gia đình hạt nhân gồm 2 thế hệ cha mẹ – con cái) trở nên rất phổ biến ở cả đô thị lẫn nông thôn. Quy mô gia đình ngày càng thu nhỏ, số con ít đi, đồng thời xuất hiện một số gia đình đơn thân nhưng hạt nhân quy mô nhỏ vẫn là phổ biến nhất.',
        highlights: [
          'gia đình quá độ',
          'gia đình đơn (gia đình hạt nhân',
          '2 thế hệ cha mẹ – con cái',
          'Quy mô gia đình ngày càng thu nhỏ',
        ],
        mnemonic:
          'Ảnh neo: Ngôi nhà thu gọn từ 3–4 thế hệ xuống còn Nhà Hạt nhân 2 thế hệ (Cha mẹ + Ít con) ở cả phố lẫn quê.',
        keywords: [
          '"Gia đình quá độ" từ nông nghiệp -> công nghiệp hiện đại',
          'Gia đình đơn / hạt nhân (2 thế hệ) phổ biến đô thị & nông thôn',
          'Quy mô thu nhỏ, ít con; có thêm gia đình đơn thân',
        ],
      },
      {
        id: 'q9-b4',
        parentId: 'q9-b3',
        role: 'characteristics',
        label: '4. Tác động hai mặt: Chức năng tích cực & Phản chức năng',
        reading:
          'Sự biến đổi quy mô gia đình Việt Nam tạo ra tác động hai mặt. Về mặt tích cực, đáp ứng nhu cầu thời đại mới: bình đẳng nam - nữ được đề cao hơn, đời sống riêng tư được tôn trọng hơn, hạn chế mâu thuẫn thế hệ trong gia đình truyền thống, giúp gia đình và xã hội thích nghi linh hoạt hơn. Tuy nhiên cũng phát sinh phản chức năng: ngăn cách không gian giữa các thành viên, khó khăn gìn giữ tình cảm và văn hóa truyền thống; vòng xoáy công việc, thu nhập và vị thế xã hội khiến thời gian dành cho gia đình ít đi, các thành viên ít quan tâm, giao tiếp nên quan hệ gia đình dễ trở nên rời rạc, lỏng lẻo.',
        highlights: [
          'bình đẳng nam - nữ được đề cao',
          'đời sống riêng tư được tôn trọng',
          'phản chức năng',
          'ngăn cách không gian',
          'vòng xoáy công việc, thu nhập',
          'rời rạc, lỏng lẻo',
        ],
        mnemonic:
          'Ảnh neo Đồng xu 2 mặt: Mặt Sáng (Bình đẳng, Riêng tư, Giảm va chạm) vs Mặt Tối (Cuốn vào kiếm tiền -> Ngăn cách, Lỏng lẻo).',
        keywords: [
          'Tích cực: bình đẳng nam-nữ, tôn trọng riêng tư, giảm mâu thuẫn',
          'Phản chức năng: ngăn cách không gian, khó giữ truyền thống',
          'Cuốn vào thu nhập -> ít thời gian, giao tiếp lỏng lẻo',
        ],
      },
    ],
    criteria: [
      {
        id: 'q9-c1-co-so-kt-xh',
        kind: 'content',
        description:
          'Phân tích cơ sở kinh tế - xã hội xây dựng gia đình trong TKQĐ (công hữu TLSX thay tư hữu, xóa nguồn gốc bất bình đẳng giới, giải phóng phụ nữ, hôn nhân trên cơ sở tình yêu)',
        blockIds: ['q9-b1'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q9-c2-co-so-ct-vh',
        kind: 'content',
        description:
          'Trình bày đủ cơ sở chính trị - xã hội (Nhà nước XHCN, Luật Hôn nhân & gia đình, chính sách an sinh) và cơ sở văn hóa (chuẩn mực mới, bỏ hủ tục, nâng cao dân trí/KH-CN)',
        blockIds: ['q9-b2'],
        partialUnits: 125,
        metUnits: 250,
      },
      {
        id: 'q9-c3-bien-doi-cau-truc',
        kind: 'content',
        description:
          'Nêu đúng xu hướng biến đổi cấu trúc & quy mô gia đình VN: "gia đình quá độ", gia đình hạt nhân 2 thế hệ phổ biến ở cả đô thị/nông thôn, quy mô thu nhỏ',
        blockIds: ['q9-b3'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q9-c4-hai-mat-bien-doi',
        kind: 'content',
        description:
          'Phân tích hai mặt tích cực (bình đẳng, riêng tư, giảm mâu thuẫn) và phản chức năng (ngăn cách không gian, vòng xoáy công việc làm quan hệ gia đình lỏng lẻo, khó giữ truyền thống)',
        blockIds: ['q9-b4'],
        partialUnits: 100,
        metUnits: 200,
      },
      {
        id: 'q9-c5-dien-dat',
        kind: 'expression',
        description:
          'Trình bày mạch lạc đủ 3 cơ sở xây dựng gia đình và phân tích đa chiều sự biến đổi gia đình Việt Nam hiện đại',
        blockIds: [],
        partialUnits: 50,
        metUnits: 100,
      },
    ],
  },
];

export function findCnxhkhQuestionById(questionId: string): EssayQuestion | undefined {
  return CNXHKH_QUESTIONS.find((q) => q.id === questionId);
}
