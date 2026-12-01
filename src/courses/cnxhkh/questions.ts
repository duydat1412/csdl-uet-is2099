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
    rubricVersion: 'phi1002-q01-v2',
    blocks: [
      {
        id: 'q1-b1',
        role: 'concept',
        label: '1. Sứ mệnh tổng quát & Nội dung kinh tế',
        reading:
          'Sứ mệnh lịch sử tổng quát của giai cấp công nhân (GCCN) là thông qua chính đảng tiền phong lãnh đạo nhân dân lao động xóa bỏ chế độ người bóc lột người, xóa bỏ chủ nghĩa tư bản, giải phóng GCCN và nhân dân lao động để xây dựng xã hội cộng sản chủ nghĩa văn minh. Về kinh tế, GCCN đại biểu cho quan hệ sản xuất mới và lợi ích chung của xã hội (giai cấp duy nhất không có lợi ích tư hữu riêng); ở các nước XHCN thực hiện công nghiệp hóa và tổ chức lao động mới để tăng năng suất lao động và công bằng xã hội; ở các nước bỏ qua TBCN đóng vai trò nòng cốt giải phóng lực lượng sản xuất.',
        fullReading: 'Theo chủ nghĩa Mác - Lênin, sứ mệnh lịch sử tổng quát của giai cấp công nhân là thông qua chính đảng tiền phong, giai cấp công nhân tổ chức, lãnh đạo nhân dân lao động đấu tranh xóa bỏ các chế độ người bóc lột người, xóa bỏ chủ nghĩa tư bản, giải phóng giai cấp công nhân, nhân dân lao động khỏi mọi sự áp bức, bóc lột, nghèo nàn, lạc hậu, xây dựng xã hội cộng sản chủ nghĩa văn minh.\n\nSứ mệnh lịch sử của giai cấp công nhân thể hiện trên ba nội dung cơ bản:\n\n- Nội dung kinh tế:\n\n  - GCCN đại biểu cho quan hệ sản xuất mới, sản xuất ra của cải vật chất ngày càng nhiều đáp ứng nhu cầu ngày càng tăng của con người, xã hội và tạo tiền đề vật chất - kỹ thuật cho sự ra đời của xã hội mới.\n\n  - Giai cấp công nhân đại biểu cho lợi ích chung của xã hội. Chỉ có giai cấp công nhân là giai cấp duy nhất không có lợi ích riêng với nghĩa là tư hữu.\n\n  - Ở các nước XHCN, GCCN thông qua quá trình công nghiệp hóa và thực hiện “một kiểu tổ chức xã hội mới về lao động” để tăng NSLĐ xã hội, thực hiện các nguyên tắc sở hữu, quản lý và phân phối phù hợp với nhu cầu phát triển sản xuất, thực hiện tiến bộ và công bằng xã hội.\n\n  - Ở các nước XHCN bỏ qua chế độ TBCN, giai cấp công nhân phải đóng vai trò nòng cốt trong quá trình giải phóng lực lượng sản xuất (vốn bị kìm hãm, lạc hậu, chậm phát triển trong quá khứ), thúc đẩy lực lượng sản xuất phát triển để tạo cơ sở cho quan hệ sản xuất mới, xã hội chủ nghĩa ra đời.',
        highlights: [
          'thông qua chính đảng tiền phong',
          'xóa bỏ chế độ người bóc lột người',
          'quan hệ sản xuất mới',
          'duy nhất không có lợi ích tư hữu riêng',
          'nòng cốt giải phóng lực lượng sản xuất',
        ],
        mnemonic:
          'Ảnh neo: Đòn bẩy Kinh tế — Không tư hữu riêng nên đẩy bánh răng Công nghiệp hóa + Lực lượng sản xuất tiến thẳng.',
        mnemonicImage: '/assets/cnxhkh/q1-b1.jpg',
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
        fullReading: '- Nội dung chính trị - xã hội:\n\n  - Giai cấp công nhân cùng với nhân dân lao động, dưới sự lãnh đạo của Đảng Cộng sản, tiến hành cách mạng chính trị để lật đổ quyền thống trị của giai cấp thống trị, xóa bỏ chế độ bóc lột, áp bức, giành quyền lực về tay giai cấp công nhân và nhân dân lao động. Thiết lập nhà nước kiểu mới, mang bản chất giai cấp công nhân, xây dựng nền dân chủ xã hội chủ nghĩa, thực hiện quyền lực của nhân dân, quyền dân chủ và làm chủ xã hội của tuyệt đại đa số nhân dân lao động.\n\n  - Giai cấp công nhân và nhân dân lao động sử dụng nhà nước của mình, do mình làm chủ như một công cụ có hiệu lực để cải tạo xã hội cũ và tổ chức xây dựng xã hội mới, phát triển kinh tế và văn hóa, xây dựng nền chính trị dân chủ - pháp quyền, quản lý kinh tế - xã hội và tổ chức đời sống xã hội phục vụ quyền và lợi ích của nhân dân lao động, thực hiện dân chủ, công bằng, bình đẳng và tiến bộ xã hội, theo lý tưởng và mục tiêu của chủ nghĩa xã hội.\n\n- Nội dung văn hóa, tư tưởng:\n\n  - Giai cấp công nhân thực hiện cuộc cách mạng về văn hóa, tư tưởng bao gồm cải tạo cái cũ lỗi thời, lạc hậu, xây dựng cái mới, tiến bộ trong lĩnh vực ý thức tư tưởng, trong tâm lý, lối sống và trong đời sống tinh thần xã hội.\n\n  - Xây dựng và củng cố ý thức hệ tiên tiến của giai cấp công nhân, đó là chủ nghĩa Mác - Lênin, đấu tranh để khắc phục ý thức hệ tư sản và các tàn dư còn sót lại của các hệ tư tưởng cũ.\n\n  - Phát triển văn hóa, xây dựng con người mới xã hội chủ nghĩa, đạo đức và lối sống mới xã hội chủ nghĩa',
        highlights: [
          'cách mạng chính trị lật đổ giai cấp thống trị',
          'nhà nước kiểu mới mang bản chất GCCN',
          'nền dân chủ XHCN',
          'hệ tư tưởng Mác - Lênin',
          'con người mới, đạo đức và lối sống mới',
        ],
        mnemonic:
          'Ảnh neo: Hai cánh song song — Cánh Chính trị dựng Nhà nước của dân; Cánh Văn hóa thắp đèn Mác - Lênin dựng con người mới.',
        mnemonicImage: '/assets/cnxhkh/q1-b2.jpg',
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
        fullReading: '#### Những điều kiện quy định và thực hiện sứ mệnh lịch sử của giai cấp công nhân\n\n**a,** Điều kiện khách quan quy định sứ mệnh lịch sử của giai cấp công nhân\n\nĐiều kiện khách quan quy định sứ mệnh lịch sử của GCCN bao gồm:\n\n- Do địa vị kinh tế của GCCN\n\nGCCN là con đẻ, là sản phẩm của nền đại công nghiệp, có tính xã hội hóa ngày càng cao, là chủ thể của quá trình sản xuất vật chất hiện đại. Vì thế, GCCN đại diện cho PTSX tiên tiến và LLSX hiện đại. GCCN là người sản xuất ra của cải vật chất chủ yếu cho xã hội, làm giàu cho xã hội, có vai trò quyết định sự phát triển của xã hội hiện đại.\n\nĐiều kiện khách quan này là nhân tố kinh tế quy định giai cấp công nhân là lực lượng phá vỡ quan hệ sản xuất tư bản chủ nghĩa và giành chính quyền về tay mình; là lực lượng duy nhất có đủ điều kiện để tổ chức và lãnh đạo xã hội, xây dựng, phát triển lực lượng sản xuất và quan hệ sản xuất xã hội chủ nghĩa. Đó là nền tảng vững chắc để xây dựng chủ nghĩa xã hội.\n\n- Do địa vị chính trị - xã hội của GCCN\n\nTrong CNTB, GCCN không sở hữu TLSX chủ yếu nên phải bán sức lao động và bị bóc lột nặng nề, do đó lợi ích cơ bản của họ đối lập trực tiếp với lợi ích cơ bản của GCTS và thống nhất với lợi ích cơ bản của đa số nhân dân lao động.\n\nGiai cấp công nhân có những phẩm chất của một giai cấp tiên tiến, giai cấp cách mạng: tính tổ chức, tự giác, kỷ luật, đoàn kết và được trang bị lý luận tiên tiến là chủ nghĩa Mác – Lênin, có đội tiền phong là ĐCS dẫn dắt.',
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
        mnemonicImage: '/assets/cnxhkh/q1-b3.jpg',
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
        fullReading: '**b,** Điều kiện chủ quan để GCCN thực hiện sứ mệnh lịch sử\n\n- Sự phát triển của bản thân GCCN cả về số lượng và chất lượng\n\n  - Sự phát triển về mặt số lượng thể hiện sự lớn mạnh của GCCN cùng quy mô phát triển của nền SXVC hiện đại trên nền tảng của công nghiệp, kỹ thuật và công nghệ.\n\n  - Chất lượng GCCN phải thể hiện ở trình độ trưởng thành về ý thức chính trị; năng lực và trình độ làm chủ khoa học công nghệ; trình độ học vấn, tay nghề, chuyên môn, nghiệp vụ.\n\n  - Để phát triển GCCN về số lượng và chất lượng phải đặc biệt chú ý đến 2 biện pháp cơ bản: phát triển công nghiệp và sự trưởng thành của Đảng Cộng sản - hạt nhân chính trị quan trọng của GCCN.\n\n- Đảng Cộng sản là nhân tố chủ quan quan trọng nhất để GCCN thực hiện thắng lợi SMLS của mình\n\n  - Sự ra đời của Đảng là dấu hiệu về sự trưởng thành vượt bậc của GCCN với tư cách là GC cách mạng.\n\n  - Quy luật ra đời của Đảng Cộng sản là sự kết hợp giữa chủ nghĩa Mác-Lênin với phong trào công nhân. Ở Việt Nam, ĐCSVN ra đời là sự kết hợp giữa chủ nghĩa Mác-Lênin với phong trào công nhân và phong trào yêu nước của dân tộc.\n\n- Phải có sự liên minh giữa giai cấp công nhân với giai cấp nông dân và các tầng lớp lao động khác do giai cấp công nhân lãnh đạo thông qua Đảng Cộng sản lãnh đạo..',
        highlights: [
          'bản thân GCCN cả về số lượng',
          'nhân tố chủ quan quan trọng nhất',
          'kết hợp chủ nghĩa Mác - Lênin với phong trào công nhân',
          'liên minh vững chắc giữa GCCN với giai cấp nông dân',
        ],
        mnemonic:
          'Ảnh neo: Tam giác Chủ quan — Gốc là Số lượng & Chất lượng GCCN; Đỉnh chói là Đảng Cộng sản; Cạnh đáy là Liên minh Công - Nông.',
        mnemonicImage: '/assets/cnxhkh/q1-b4.jpg',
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
        id: 'q1-b1-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt rõ ràng phần tổng quát & kinh tế SMLS của GCCN, đúng thuật ngữ và mạch logic',
        blockIds: ['q1-b1'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q1-b2-dien-dat',
        kind: 'expression',
        description: 'Trình bày rành mạch phần chính trị - xã hội và văn hóa - tư tưởng, không lẫn các mặt SMLS',
        blockIds: ['q1-b2'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q1-b3-dien-dat',
        kind: 'expression',
        description: 'Phân tách chuẩn xác hai điều kiện khách quan (kinh tế vs chính trị - xã hội), diễn đạt học thuật',
        blockIds: ['q1-b3'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q1-b4-dien-dat',
        kind: 'expression',
        description: 'Trình bày mạch lạc các nhân tố chủ quan, nêu rõ vai trò quyết định của Đảng Cộng sản',
        blockIds: ['q1-b4'],
        partialUnits: 12,
        metUnits: 25,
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
    rubricVersion: 'phi1002-q02-v2',
    blocks: [
      {
        id: 'q2-b1',
        role: 'characteristics',
        label: '1. Đặc điểm hình thành & Phẩm chất chính trị truyền thống',
        reading:
          'GCCN Việt Nam ra đời trước giai cấp tư sản vào đầu thế kỷ XX trong một nước thuộc địa nửa phong kiến nên phát triển chậm, nhưng trực tiếp đối kháng với tư bản thực dân Pháp. Trong đấu tranh chống thực dân, phong kiến, GCCN sớm tôi luyện, trưởng thành nhanh về ý thức chính trị, trung thành với chủ nghĩa Mác - Lênin và Đảng Cộng sản, trở thành lực lượng tiên phong giải phóng dân tộc. Lợi ích giai cấp gắn chặt với lợi ích dân tộc, tạo động lực đoàn kết giai cấp gắn với đoàn kết toàn dân tộc.',
        fullReading: '#### Đặc điểm của giai cấp công nhân Việt Nam\n\nGiai cấp công nhân Việt Nam mang những đặc điểm chủ yếu sau đây:\n\n- Ra đời trước giai cấp tư sản, vào đầu thế kỷ $\\text{XX}$, là giai cấp trực tiếp đối kháng với tư bản thực dân Pháp và bè lũ tay sai của chúng. Giai cấp công nhân Việt Nam phát triển chậm vì nó sinh ra và lớn lên ở một nước thuộc địa nửa phong kiến, dưới ách thống trị của thực dân Pháp.\n\n- Trong cuộc đấu tranh chống tư bản thực dân đế quốc và phong kiến để giành độc lập chủ quyền, xóa bỏ ách bóc lột và thống trị thực dân, giai cấp công nhân đã tự thể hiện mình là lực lượng chính trị tiên phong để lãnh đạo cuộc đấu tranh giải phóng dân tộc, giải quyết mâu thuẫn cơ bản giữa dân tộc Việt Nam với đế quốc thực dân và phong kiến thống trị, mở đường cho sự phát triển của dân tộc trong thời đại cách mạng vô sản.\n\n  - Giai cấp công nhân Việt Nam sớm được tôi luyện trong đấu tranh cách mạng chống thực dân, đế quốc nên đã trưởng thành nhanh chóng về ý thức chính trị giai cấp, sớm giác ngộ lý tưởng, mục tiêu cách mạng, nhất là từ khi Đảng ra đời.\n\n  - Giai cấp công nhân Việt Nam trung thành với chủ nghĩa Mác - Lênin, với Đảng Cộng sản, với lý tưởng, mục tiêu cách mạng độc lập dân tộc và chủ nghĩa xã hội.\n\n- Giai cấp công nhân Việt Nam gắn bó mật thiết với các tầng lớp nhân dân trong xã hội. Lợi ích của giai cấp công nhân và lợi ích dân tộc gắn chặt với nhau, tạo thành động lực thúc đẩy đoàn kết giai cấp gắn liền với đoàn kết dân tộc trong mọi thời kỳ đấu tranh cách mạng.',
        highlights: [
          'ra đời trước giai cấp tư sản',
          'nước thuộc địa nửa phong kiến',
          'trưởng thành nhanh về ý thức chính trị',
          'lực lượng tiên phong giải phóng dân tộc',
          'đoàn kết giai cấp gắn với đoàn kết toàn dân tộc',
        ],
        mnemonic:
          'Ảnh neo: Sinh ra SỚM hơn tư sản VN -> Bị áp bức kép nên sớm giác ngộ, gắn máu thịt với Dân tộc.',
        mnemonicImage: '/assets/cnxhkh/q2-b1.jpg',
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
        fullReading: 'Ngày nay, những đặc điểm đó của giai cấp công nhân đã có những biến đổi do tác động của tình hình kinh tế - xã hội trong nước và tình hình quốc tế. Những biến đổi đó thể hiện trên những nét chính sau đây:\n\n- Giai cấp công nhân Việt Nam hiện nay đã tăng nhanh về số lượng và chất lượng, là giai cấp đi đầu trong sự nghiệp đẩy mạnh công nghiệp hóa, hiện đại hóa, gắn với phát triển kinh tế tri thức, bảo vệ tài nguyên và môi trường.\n\n- Giai cấp công nhân Việt Nam hiện nay đa dạng về cơ cấu nghề nghiệp, có mặt trong mọi thành phần kinh tế nhưng đội ngũ công nhân trong khu vực kinh tế nhà nước là tiêu biểu, đóng vai trò nòng cốt, chủ đạo.\n\n- Công nhân tri thức nắm vững khoa học - công nghệ tiên tiến và công nhân trẻ được đào tạo nghề theo chuẩn nghề nghiệp, có học vấn, văn hóa, được rèn luyện trong thực tiễn sản xuất và thực tiễn xã hội là lực lượng chủ đạo trong cơ cấu giai cấp công nhân, trong lao động và phong trào công đoàn.\n\n- Trong môi trường kinh tế - xã hội đổi mới, trong đà phát triển mạnh mẽ của cuộc Cách mạng công nghiệp lần thứ tư, giai cấp công nhân Việt Nam đứng trước thời cơ phát triển và cả những thách thức nguy cơ trong phát triển.\n\n- Để thực hiện sứ mệnh lịch sử của giai cấp công nhân Việt Nam trong bối cảnh hiện nay, cùng với việc xây dựng, phát triển giai cấp công nhân lớn mạnh, hiện đại, phải đặc biệt coi trọng công tác xây dựng, chỉnh đốn Đảng, làm cho Đảng lãnh đạo, cầm quyền thực sự trong sạch, vững mạnh. Đó là điểm then chốt để thực hiện thành công sứ mệnh lịch sử của giai cấp công nhân Việt Nam.',
        highlights: [
          'tăng nhanh cả về số lượng và chất lượng',
          'khu vực kinh tế nhà nước giữ vai trò nòng cốt',
          'công nhân tri thức và công nhân trẻ',
          'xây dựng, chỉnh đốn Đảng trong sạch, vững mạnh',
        ],
        mnemonic:
          'Ảnh neo: Công nhân 4.0 — Mũ bảo hộ gắn chip Tri thức, trụ cột ở Kinh tế Nhà nước, chìa khóa là Chỉnh đốn Đảng.',
        mnemonicImage: '/assets/cnxhkh/q2-b2.jpg',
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
        fullReading: '#### Nội dung sứ mệnh lịch sử của giai cấp công nhân Việt Nam hiện nay\n\nTrong thời kỳ đổi mới, Đảng ta đã xác định: “Giai cấp công nhân nước ta có sứ mệnh lịch sử to lớn: Là giai cấp lãnh đạo cách mạng thông qua đội tiền phong là Đảng Cộng sản Việt Nam; giai cấp đại diện cho phương thức sản xuất tiên tiến; giai cấp tiên phong trong sự nghiệp xây dựng chủ nghĩa xã hội, lực lượng đi đầu trong sự nghiệp công nghiệp hóa, hiện đại hóa đất nước vì mục tiêu dân giàu, nước mạnh, xã hội công bằng, dân chủ, văn minh; lực lượng nòng cốt trong liên minh giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức dưới sự lãnh đạo của Đảng”.\n\nThực hiện sứ mệnh lịch sử to lớn đó, giai cấp công nhân Việt Nam phát huy vai trò của một giai cấp tiên phong, phát huy sức mạnh đại đoàn kết toàn dân tộc dưới sự lãnh đạo đúng đắn, sáng suốt của Đảng để giải quyết các nhiệm vụ cụ thể thuộc nội dung sứ mệnh lịch sử của giai cấp công nhân.\n\n**a,** Nội dung kinh tế\n\nGiai cấp công nhân là nguồn nhân lực lao động chủ yếu tham gia phát triển nền kinh tế thị trường hiện đại, định hướng xã hội chủ nghĩa, lấy khoa học - công nghệ làm động lực quan trọng, quyết định tăng năng suất lao động, chất lượng và hiệu quả.\n\nGiai cấp công nhân phát huy vai trò và trách nhiệm của lực lượng đi đầu trong sự nghiệp đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước - đây là vấn đề nổi bật nhất đối với việc thực hiện sứ mệnh lịch sử của giai cấp công nhân Việt Nam hiện nay.\n\nThực hiện sứ mệnh lịch sử của giai cấp công nhân trên lĩnh vực kinh tế gắn liền với việc phát huy vai trò của giai cấp công nhân, của công nghiệp, thực hiện khối liên minh công - nông - trí thức để tạo ra những động lực phát triển nông nghiệp - nông thôn và nông dân ở nước ta theo hướng phát triển bền vững, hiện đại hóa, chủ động hội nhập quốc tế, nhất là hội nhập kinh tế quốc tế, bảo vệ tài nguyên và môi trường sinh thái.\n\n**b,** Nội dung chính trị - xã hội\n\nCùng với nhiệm vụ giữ vững và tăng cường sự lãnh đạo của Đảng thì nhiệm vụ “Giữ vững bản chất giai cấp công nhân của Đảng, vai trò tiên phong, gương mẫu của cán bộ, đảng viên” và “tăng cường xây dựng, chỉnh đốn Đảng, ngăn chặn, đẩy lùi sự suy thoái về tư tưởng chính trị, đạo đức, lối sống, “tự diễn biến”, “tự chuyển hóa” trong nội bộ là những nội dung chính yếu, nổi bật, thể hiện sứ mệnh lịch sử của giai cấp công nhân về phương diện chính trị - xã hội.',
        highlights: [
          'kinh tế thị trường định hướng XHCN',
          'lực lượng đi đầu CNH-HĐH đất nước',
          'liên minh công - nông - trí thức',
          'giữ vững bản chất GCCN của Đảng',
          'tự diễn biến", "tự chuyển hóa',
        ],
        mnemonic:
          'Ảnh neo: Tay phải cầm Cờ lê CNH-HĐH (Kinh tế); Tay trái giữ Khiên chống "tự diễn biến" bảo vệ Đảng (Chính trị).',
        mnemonicImage: '/assets/cnxhkh/q2-b3.jpg',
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
        fullReading: '**c,** Nội dung văn hóa, tư tưởng\n\nXây dựng và phát triển nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc có nội dung cốt lõi là xây dựng con người mới xã hội chủ nghĩa, giáo dục đạo đức cách mạng, rèn luyện lối sống, tác phong công nghiệp, văn minh, hiện đại, xây dựng hệ giá trị văn hóa và con người Việt Nam, hoàn thiện nhân cách - đó là nội dung trực tiếp về văn hóa tư tưởng thể hiện sứ mệnh lịch sử của giai cấp công nhân.\n\nGiai cấp công nhân còn tham gia vào cuộc đấu tranh trên lĩnh vực tư tưởng lý luận để bảo vệ sự trong sáng của chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh, chống lại những quan điểm sai trái, những sự xuyên tạc của các thế lực thù địch, kiên định lý tưởng, mục tiêu và con đường cách mạng độc lập dân tộc và chủ nghĩa xã hội.\n\nMuốn thực hiện được sứ mệnh lịch sử này, giai cấp công nhân Việt Nam phải thường xuyên giáo dục cho các thế hệ công nhân và lao động trẻ ở nước ta về ý thức giai cấp, bản lĩnh chính trị, chủ nghĩa yêu nước và chủ nghĩa quốc tế, củng cố mối liên hệ mật thiết giữa giai cấp công nhân với dân tộc, đoàn kết giai cấp gắn liền với đoàn kết dân tộc và đoàn kết quốc tế. Đó là sự kết hợp sức mạnh dân tộc với sức mạnh thời đại.',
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
        id: 'q2-b1-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt rõ nét đặc điểm lịch sử GCCN Việt Nam, lập luận mạch lạc bối cảnh thuộc địa nửa phong kiến',
        blockIds: ['q2-b1'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q2-b2-dien-dat',
        kind: 'expression',
        description: 'Phân tích mạch lạc biến đổi cơ cấu GCCN Việt Nam hiện nay, liên kết rõ yêu cầu xây dựng Đảng',
        blockIds: ['q2-b2'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q2-b3-dien-dat',
        kind: 'expression',
        description: 'Tách bạch hợp lý SMLS hiện nay về kinh tế và chính trị - xã hội, thuật ngữ chuẩn xác',
        blockIds: ['q2-b3'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q2-b4-dien-dat',
        kind: 'expression',
        description: 'Trình bày sâu sắc nhiệm vụ văn hóa - tư tưởng và bảo vệ nền tảng tư tưởng của Đảng',
        blockIds: ['q2-b4'],
        partialUnits: 12,
        metUnits: 25,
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
    rubricVersion: 'phi1002-q03-v2',
    blocks: [
      {
        id: 'q3-b1',
        role: 'conditions',
        label: '1. Tính tất yếu & Hai loại hình quá độ lên CNXH',
        reading:
          'Theo học thuyết hình thái kinh tế - xã hội của Mác - Lênin, xã hội cộng sản chủ nghĩa khác về chất so với các hình thái trước (không còn giai cấp đối kháng) nên từ CNTB lên CNXH tất yếu phải qua thời kỳ quá độ chính trị để cải tạo xã hội cũ và xây dựng cơ sở cho xã hội mới. Có hai loại quá độ: (1) Quá độ trực tiếp ở những nước đã trải qua TBCN phát triển (trên thực tế chưa từng diễn ra); (2) Quá độ gián tiếp ở những nước chưa qua TBCN phát triển (như Việt Nam, Trung Quốc). Trong bối cảnh toàn cầu hóa và CMCN 4.0, các nước lạc hậu có thể rút ngắn quá trình phát triển và tiến lên CNXH bỏ qua chế độ TBCN.',
        fullReading: '#### Tính tất yếu khách quan của thời kỳ quá độ lên chủ nghĩa xã hội\n\nHọc thuyết hình thái kinh tế - xã hội của chủ nghĩa Mác - Lênin đã chỉ rõ: lịch sử xã hội đã trải qua 5 hình thái kinh tế - xã hội: Cộng sản nguyên thủy, chiếm hữu nô lệ, phong kiến, tư bản chủ nghĩa và cộng sản chủ nghĩa. So với các hình thái kinh tế - xã hội đã xuất hiện trong lịch sử, hình thái kinh tế - xã hội cộng sản chủ nghĩa có sự khác biệt về chất, trong đó không có giai cấp đối kháng, con người từng bước trở thành người tự do... Theo quan điểm của chủ nghĩa Mác - Lênin, từ chủ nghĩa tư bản lên chủ nghĩa xã hội tất yếu phải trải qua thời kỳ quá độ chính trị.\n\nMong muốn có ngay một chế độ xã hội xã hội chủ nghĩa tốt đẹp để thay thế xã hội tư bản chủ nghĩa bất công, tàn ác, là khát vọng chính đáng; song theo các nhà kinh điển, giai cấp vô sản cần phải có thời gian để cải tạo xã hội cũ do giai cấp bóc lột dựng lên và xây dựng trên nền móng ấy lâu đài của chủ nghĩa xã hội.\n\nKhẳng định tính tất yếu của thời kỳ quá độ, đồng thời các nhà sáng lập chủ nghĩa xã hội khoa học cũng phân biệt có hai loại quá độ từ chủ nghĩa tư bản lên chủ nghĩa cộng sản: 1) Quá độ trực tiếp từ chủ nghĩa tư bản lên chủ nghĩa cộng sản đối với những nước đã trải qua chủ nghĩa tư bản phát triển. Cho đến nay thời kỳ quá độ trực tiếp lên chủ nghĩa cộng sản từ chủ nghĩa tư bản phát triển chưa từng diễn ra; 2) Quá độ gián tiếp từ chủ nghĩa tư bản lên chủ nghĩa cộng sản đối với những nước chưa trải qua chủ nghĩa tư bản phát triển. Trên thế giới một thế kỷ qua, kể cả Liên Xô và các nước xã hội chủ nghĩa Đông Âu trước đây, Trung Quốc, Việt Nam và một số nước xã hội chủ nghĩa khác ngày nay, theo đúng lý luận Mác - Lênin, đều đang trải qua thời kỳ quá độ gián tiếp với những trình độ phát triển khác nhau.\n\n- **Xuất phát từ quan điểm cho rằng:** chủ nghĩa cộng sản không phải là một trạng thái cần sáng tạo ra, không phải là một lý tưởng mà hiện thực phải tuân theo mà là kết quả của phong trào hiện thực, các nhà sáng lập chủ nghĩa xã hội khoa học cho rằng: Các nước lạc hậu với sự giúp đỡ của giai cấp vô sản đã chiến thắng có thể rút ngắn được quá trình phát triển.\n\nQuán triệt và vận dụng, phát triển sáng tạo những lý luận của chủ nghĩa Mác - Lênin, trong thời đại ngày nay, thời đại quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội trên phạm vi toàn thế giới, chúng ta có thể khẳng định: Với lợi thế của thời đại, trong bối cảnh toàn cầu hóa và Cách mạng công nghiệp lần thứ tư, các nước lạc hậu, sau khi giành được chính quyền, dưới sự lãnh đạo của Đảng Cộng sản có thể tiến thẳng lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa.',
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
        fullReading: '#### Đặc điểm của thời kỳ quá độ lên chủ nghĩa xã hội\n\nĐặc điểm cơ bản của thời kỳ quá độ lên chủ nghĩa xã hội là thời kỳ cải tạo cách mạng sâu sắc, triệt để xã hội tư bản chủ nghĩa trên tất cả các lĩnh vực, kinh tế, chính trị, văn hóa, xã hội, xây dựng từng bước cơ sở vật chất - kỹ thuật và đời sống tinh thần của chủ nghĩa xã hội. Đó là thời kỳ lâu dài, gian khổ bắt đầu từ khi giai cấp công nhân và nhân dân lao động giành được chính quyền đến khi xây dựng thành công chủ nghĩa xã hội. Có thể khái quát những đặc điểm cơ bản của thời kỳ quá độ lên chủ nghĩa xã hội như sau:\n\n**a)** Trên lĩnh vực kinh tế\n\nThời kỳ quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội, về phương diện kinh tế, tất yếu tồn tại nền kinh tế nhiều thành phần, trong đó có thành phần đối lập. Tương ứng với nước Nga, V.I. Lênin cho rằng thời kỳ quá độ tồn tại $5$ thành phần kinh tế: Kinh tế gia trưởng; kinh tế hàng hóa nhỏ; kinh tế tư bản; kinh tế tư bản nhà nước; kinh tế xã hội chủ nghĩa.\n\n**b)** Trên lĩnh vực chính trị\n\nThời kỳ quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội, về phương diện chính trị, là việc thiết lập, tăng cường chuyên chính vô sản mà thực chất của nó là việc giai cấp công nhân nắm và sử dụng quyền lực nhà nước trấn áp giai cấp tư sản, tiến hành xây dựng một xã hội không giai cấp. Đây là sự thống trị về chính trị của giai cấp công nhân với chức năng thực hiện dân chủ đối với nhân dân, tổ chức xây dựng và bảo vệ chế độ mới, chuyên chính với những phần tử thù địch, chống lại nhân dân; là tiếp tục cuộc đấu tranh giai cấp giữa giai cấp vô sản đã chiến thắng nhưng chưa phải đã toàn thắng với giai cấp tư sản đã thất bại nhưng chưa phải thất bại hoàn toàn. Cuộc đấu tranh diễn ra trong điều kiện mới - giai cấp công nhân đã trở thành giai cấp cầm quyền, với nội dung mới - xây dựng toàn diện xã hội mới, trọng tâm là xây dựng nhà nước có tính kinh tế, và hình thức mới - cơ bản là hòa bình tổ chức xây dựng.\n\n**c)** Trên lĩnh vực tư tưởng - văn hóa\n\nThời kỳ quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội còn tồn tại nhiều tư tưởng khác nhau, chủ yếu là tư tưởng vô sản và tư tưởng tư sản. Giai cấp công nhân thông qua đội tiền phong của mình là Đảng Cộng sản từng bước xây dựng văn hóa vô sản, nền văn hóa mới xã hội chủ nghĩa, tiếp thu giá trị văn hóa dân tộc và tinh hoa văn hóa nhân loại, bảo đảm đáp ứng nhu cầu văn hóa - tinh thần ngày càng tăng của nhân dân.\n\n**d)** Trên lĩnh vực xã hội\n\nDo kết cấu của nền kinh tế nhiều thành phần quy định nên trong thời kỳ quá độ còn tồn tại nhiều giai cấp, tầng lớp và sự khác biệt giữa các giai cấp tầng lớp xã hội, các giai cấp, tầng lớp vừa hợp tác, vừa đấu tranh với nhau.\n\nTrong xã hội của thời kỳ quá độ còn tồn tại sự khác biệt giữa nông thôn, thành thị, giữa lao động trí óc và lao động chân tay. Bởi vậy, thời kỳ quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội, về phương diện xã hội, là thời kỳ đấu tranh giai cấp chống áp bức, bất công, xóa bỏ tệ nạn xã hội và những tàn dư của xã hội cũ để lại, thiết lập công bằng xã hội trên cơ sở thực hiện nguyên tắc phân phối theo lao động là chủ đạo.',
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
        fullReading: '#### Đặc điểm quá độ lên chủ nghĩa xã hội ở Việt Nam là bỏ qua chế độ tư bản chủ nghĩa\n\nViệt Nam tiến lên chủ nghĩa xã hội trong điều kiện vừa thuận lợi vừa khó khăn đan xen, với những đặc trưng cơ bản:\n\nXuất phát từ một xã hội vốn là thuộc địa, nửa phong kiến, lực lượng sản xuất rất thấp. Đất nước trải qua chiến tranh ác liệt, kéo dài nhiều thập kỷ, hậu quả để lại còn nặng nề. Những tàn dư thực dân, phong kiến còn nhiều. Các thế lực thù địch thường xuyên tìm cách phá hoại chế độ xã hội chủ nghĩa và nền độc lập dân tộc của nhân dân ta.\n\nCuộc cách mạng khoa học và công nghệ hiện đại đang diễn ra mạnh mẽ, cuốn hút tất cả các nước ở mức độ khác nhau. Nền sản xuất vật chất và đời sống xã hội đang trong quá trình quốc tế hóa sâu sắc, ảnh hưởng lớn tới nhịp độ phát triển lịch sử và cuộc sống các dân tộc. Những xu thế đó vừa tạo thời cơ phát triển nhanh cho các nước, vừa đặt ra những thách thức gay gắt.\n\nThời đại ngày nay vẫn là thời đại quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội, cho dù chế độ xã hội chủ nghĩa ở Liên Xô và Đông Âu sụp đổ. Các nước với chế độ xã hội và trình độ phát triển khác nhau cùng tồn tại, vừa hợp tác vừa đấu tranh, cạnh tranh gay gắt vì lợi ích quốc gia, dân tộc.\n\nQuá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa là sự lựa chọn duy nhất đúng, khoa học, phản ánh đúng quy luật phát triển khách quan của cách mạng Việt Nam trong thời đại ngày nay. Đây là sự lựa chọn dứt khoát và đúng đắn của Đảng, đáp ứng nguyện vọng thiết tha của dân tộc, nhân dân, phản ánh xu thế phát triển của thời đại, phù hợp với quan điểm khoa học, cách mạng và sáng tạo của chủ nghĩa Mác - Lênin.',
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
        fullReading: 'Quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa, như **Đại hội IX** của Đảng xác định: Con đường đi lên của nước ta là sự phát triển quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa, tức là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa, nhưng tiếp thu, kế thừa những thành tựu mà nhân loại đã đạt được dưới chế độ tư bản chủ nghĩa, đặc biệt về khoa học và công nghệ, để phát triển nhanh lực lượng sản xuất, xây dựng nền kinh tế hiện đại.\n\nĐây là tư tưởng mới, phản ánh nhận thức mới, tư duy mới của Đảng ta về con đường đi lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa. Tư tưởng này cần được hiểu đầy đủ với những nội dung sau đây:\n\nThứ nhất, quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa là con đường cách mạng tất yếu khách quan, con đường xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội ở nước ta.\n\nThứ hai, quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa, tức là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa.\n\nThứ ba, quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa đòi hỏi phải tiếp thu, kế thừa những thành tựu mà nhân loại đã đạt được dưới chủ nghĩa tư bản, đặc biệt là những thành tựu về khoa học và công nghệ, thành tựu về quản lý phát triển xã hội, đặc biệt là xây dựng nền kinh tế hiện đại, phát triển nhanh lực lượng sản xuất.\n\nThứ tư, quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa là tạo ra sự biến đổi về chất của xã hội trên tất cả các lĩnh vực, là sự nghiệp rất khó khăn, phức tạp, lâu dài với nhiều chặng đường, nhiều hình thức tổ chức kinh tế, xã hội có tính chất quá độ đòi hỏi phải có quyết tâm chính trị cao và khát vọng lớn của toàn Đảng, toàn dân.',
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
        id: 'q3-b1-dien-dat',
        kind: 'expression',
        description: 'Lập luận logic tính tất yếu TKQĐ và phân biệt sáng rõ quá độ trực tiếp với gián tiếp',
        blockIds: ['q3-b1'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q3-b2-dien-dat',
        kind: 'expression',
        description: 'Trình bày cân đối 4 lĩnh vực đặc điểm TKQĐ, nêu rõ tính đan xen cũ - mới',
        blockIds: ['q3-b2'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q3-b3-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt rõ đặc điểm xuất phát thấp và bối cảnh quốc tế của Việt Nam khi bước vào TKQĐ',
        blockIds: ['q3-b3'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q3-b4-dien-dat',
        kind: 'expression',
        description: 'Không nhầm "bỏ qua TBCN" thành phủ nhận sạch trơn; lập luận chặt 4 điểm nhận thức Đại hội IX',
        blockIds: ['q3-b4'],
        partialUnits: 12,
        metUnits: 25,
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
    rubricVersion: 'phi1002-q04-v2',
    blocks: [
      {
        id: 'q4-b1',
        role: 'characteristics',
        label: '1. Sáu đặc trưng bản chất của CNXH theo Mác – Lênin',
        reading:
          'Chủ nghĩa Mác - Lênin khái quát 6 đặc trưng cơ bản của CNXH: (1) Giải phóng giai cấp, dân tộc, xã hội và con người, tạo điều kiện phát triển toàn diện. (2) Có nền kinh tế phát triển cao dựa trên LLSX hiện đại và chế độ công hữu về TLSX chủ yếu (phân phối chủ yếu theo lao động). (3) Là chế độ xã hội do nhân dân lao động làm chủ. (4) Có nhà nước kiểu mới mang bản chất giai cấp công nhân, đại biểu lợi ích và ý chí của nhân dân lao động. (5) Có nền văn hóa phát triển cao, kế thừa giá trị văn hóa dân tộc và tinh hoa nhân loại. (6) Bảo đảm bình đẳng, đoàn kết giữa các dân tộc và có quan hệ hữu nghị, hợp tác với nhân dân các nước trên thế giới.',
        fullReading: '#### Những đặc trưng bản chất của chủ nghĩa xã hội\n\nCăn cứ vào những dự báo của C. Mác và Ph. Ăngghen và những quan điểm của V.I. Lênin về chủ nghĩa xã hội ở nước Nga Xô viết, có thể khái quát những đặc trưng cơ bản của chủ nghĩa xã hội như sau:\n\n- Chủ nghĩa xã hội giải phóng giai cấp, giải phóng dân tộc, giải phóng xã hội, giải phóng con người, tạo điều kiện để con người phát triển toàn diện.\n\nĐây là sự khác biệt về chất giữa hình thái kinh tế - xã hội cộng sản chủ nghĩa so với các hình thái kinh tế - xã hội ra đời trước, thể hiện ở bản chất nhân văn, nhân đạo, vì sự nghiệp giải phóng giai cấp, giải phóng xã hội, giải phóng con người.\n\nĐể đạt được mục tiêu tổng quát đó, C. Mác và Ph. Ăngghen cho rằng, cách mạng xã hội chủ nghĩa phải tiến hành triệt để, trước hết là giải phóng giai cấp, xóa bỏ tình trạng giai cấp này bóc lột, áp bức giai cấp kia.\n\nV.I. Lênin, trong điều kiện mới của đời sống chính trị - xã hội thế giới đầu thế kỷ $\\text{XX}$, đồng thời từ thực tiễn của công cuộc xây dựng chủ nghĩa xã hội ở nước Nga Xôviết đã cho rằng, mục đích cao nhất, cuối cùng của những cải tạo xã hội chủ nghĩa là thực hiện nguyên tắc: làm theo năng lực, hưởng theo nhu cầu. V.I. Lênin cũng khẳng định mục đích cao cả của chủ nghĩa xã hội cần đạt đến là xóa bỏ sự phân chia xã hội thành giai cấp, biến tất cả thành viên trong xã hội thành người lao động, tiêu diệt cơ sở của mọi tình trạng người bóc lột người. V.I. Lênin còn chỉ rõ trong quá trình phấn đấu để đạt mục đích cao cả đó, giai cấp công nhân dưới sự lãnh đạo của Đảng Cộng sản phải hoàn thành nhiều nhiệm vụ của các giai đoạn khác nhau, trong đó có mục đích, nhiệm vụ cụ thể của thời kỳ xây dựng chủ nghĩa xã hội - tạo ra các điều kiện về cơ sở vật chất - kỹ thuật và đời sống tinh thần để thiết lập xã hội cộng sản.\n\n- Chủ nghĩa xã hội có nền kinh tế phát triển cao dựa trên lực lượng sản xuất hiện đại và chế độ công hữu về tư liệu sản xuất chủ yếu.\n\nĐây là đặc trưng về phương diện kinh tế của chủ nghĩa xã hội. Mục tiêu cao nhất của chủ nghĩa xã hội là giải phóng con người trên cơ sở điều kiện kinh tế - xã hội phát triển, mà xét đến cùng là trình độ phát triển cao của lực lượng sản xuất. Chủ nghĩa xã hội là chế độ xã hội có nền kinh tế phát triển cao, với lực lượng sản xuất hiện đại, quan hệ sản xuất dựa trên chế độ công hữu về tư liệu sản xuất, được tổ chức, quản lý có hiệu quả, năng suất lao động cao và phân phối chủ yếu theo lao động.\n\n- Chủ nghĩa xã hội là chế độ xã hội do nhân dân lao động làm chủ.\n\nĐây là đặc trưng thể hiện thuộc tính bản chất của chủ nghĩa xã hội, xã hội vì con người và do con người; nhân dân mà nòng cốt là nhân dân lao động là chủ thể của xã hội thực hiện quyền làm chủ ngày càng rộng rãi và đầy đủ trong quá trình cải tạo xã hội cũ, xây dựng xã hội mới. Chủ nghĩa xã hội là một chế độ chính trị dân chủ, nhà nước xã hội chủ nghĩa với hệ thống pháp luật và hệ thống tổ chức ngày càng hoàn thiện sẽ quản lý xã hội ngày càng hiệu quả.\n\n- Chủ nghĩa xã hội có nhà nước kiểu mới mang bản chất giai cấp công nhân, đại biểu cho lợi ích, quyền lực và ý chí của nhân dân lao động.\n\nCác nhà sáng lập chủ nghĩa xã hội khoa học đã khẳng định: trong chủ nghĩa xã hội phải thiết lập nhà nước chuyên chính vô sản, nhà nước kiểu mới mang bản chất của giai cấp công nhân, đại biểu cho lợi ích, quyền lực và ý chí của nhân dân lao động.\n\nNhà nước vô sản, theo V.I. Lênin phải là một công cụ, một phương tiện; đồng thời, là một biểu hiện tập trung trình độ dân chủ của nhân dân lao động, phản ánh trình độ nhân dân tham gia vào mọi công việc của nhà nước, quần chúng nhân dân thực sự tham gia vào từng bước của cuộc sống và đóng vai trò tích cực trong việc quản lý.\n\n- Chủ nghĩa xã hội có nền văn hóa phát triển cao, kế thừa và phát huy những giá trị của văn hóa dân tộc và tinh hoa văn hóa nhân loại.\n\nTính ưu việt, sự ổn định, và phát triển của chế độ xã hội chủ nghĩa không chỉ thể hiện ở lĩnh vực kinh tế, chính trị mà còn ở lĩnh vực văn hóa - tinh thần của xã hội. Trong chủ nghĩa xã hội, văn hóa là nền tảng tinh thần của xã hội, mục tiêu, động lực của phát triển xã hội, trọng tâm là phát triển kinh tế; văn hóa đã hun đúc nên tâm hồn, khí phách, bản lĩnh con người, biến con người thành con người chân, thiện, mỹ.\n\n- Chủ nghĩa xã hội bảo đảm bình đẳng, đoàn kết giữa các dân tộc và có quan hệ hữu nghị, hợp tác với nhân dân các nước trên thế giới.\n\nVấn đề giai cấp và dân tộc, xây dựng một cộng đồng dân tộc, giai cấp bình đẳng, đoàn kết, hợp tác, hữu nghị với nhân dân các nước trên thế giới luôn có vị trí đặc biệt quan trọng trong hoạch định và thực thi chiến lược phát triển của mỗi dân tộc và mỗi quốc gia.\n\nTheo quan điểm của các nhà sáng lập ra chủ nghĩa xã hội khoa học, vấn đề giai cấp và dân tộc có quan hệ biện chứng, bởi vậy, giải quyết vấn đề dân tộc, giai cấp trong chủ nghĩa xã hội có vị trí đặc biệt quan trọng và phải tuân thủ nguyên tắc: xóa bỏ tình trạng người bóc lột người thì tình trạng dân tộc này bóc lột dân tộc khác cũng sẽ bị xóa bỏ.\n\nGiải quyết vấn đề dân tộc theo Cương lĩnh của V.I. Lênin, trong chủ nghĩa xã hội, cộng đồng dân tộc, giai cấp bình đẳng, đoàn kết và hợp tác trên cơ sở chính trị - pháp lý, đặc biệt là cơ sở kinh tế - xã hội và văn hóa sẽ từng bước xây dựng, củng cố và phát triển. Đây là sự khác biệt căn bản về việc giải quyết vấn đề dân tộc theo quan điểm của chủ nghĩa Mác - Lênin và quan điểm của chủ nghĩa dân tộc cực đoan, hẹp hòi hoặc chủ nghĩa phân biệt chủng tộc.\n\nChủ nghĩa xã hội, với bản chất tốt đẹp do con người, vì con người luôn là bảo đảm cho các dân tộc bình đẳng, đoàn kết và hợp tác hữu nghị; đồng thời có quan hệ với nhân dân tất cả các nước trên thế giới.\n\nBảo đảm bình đẳng, đoàn kết giữa các dân tộc và có quan hệ hợp tác, hữu nghị với nhân dân tất cả các nước trên thế giới, chủ nghĩa xã hội mở rộng được ảnh hưởng và góp phần tích cực vào cuộc đấu tranh chung của nhân dân thế giới vì hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội.',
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
        fullReading: 'Theo quan điểm của Đảng Cộng sản Việt Nam, mô hình chủ nghĩa xã hội (CNXH) ở Việt Nam và con đường đi lên CNXH được xác định cụ thể qua các nội dung cốt lõi sau:\n\n**1.** Con đường quá độ: Bỏ qua chế độ tư bản chủ nghĩa\n\n- **Tất yếu khách quan và sáng tạo:** Quá độ lên CNXH bỏ qua chế độ tư bản chủ nghĩa là sự lựa chọn duy nhất đúng, khoa học, phản ánh đúng quy luật phát triển khách quan của cách mạng Việt Nam.\n\n- **Bản chất của việc "bỏ qua":** Là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa.\n\n- **Kế thừa thành tựu:** Đồng thời tiếp thu, kế thừa những thành tựu mà nhân loại đã đạt được dưới chế độ tư bản chủ nghĩa, đặc biệt là khoa học - công nghệ và quản lý, nhằm phát triển nhanh lực lượng sản xuất và xây dựng nền kinh tế hiện đại.\n\n**2.** Mô hình CNXH ở Việt Nam với $8$ đặc trưng cơ bản\n\nTheo Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội (bổ sung, phát triển năm $2011$), mô hình CNXH mà nhân dân ta xây dựng gồm $8$ đặc trưng:\n\nDân giàu, nước mạnh, dân chủ, công bằng, văn minh (đặc trưng về mục tiêu tổng quát).\n\nDo nhân dân làm chủ.\n\nCó nền kinh tế phát triển cao dựa trên lực lượng sản xuất hiện đại và quan hệ sản xuất tiến bộ phù hợp.\n\nCó nền văn hóa tiên tiến, đậm đà bản sắc dân tộc.\n\nCon người có cuộc sống ấm no, tự do, hạnh phúc, có điều kiện phát triển toàn diện.\n\nCác dân tộc trong cộng đồng Việt Nam bình đẳng, đoàn kết, tôn trọng và giúp nhau cùng phát triển.\n\nCó Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân do Đảng Cộng sản lãnh đạo.\n\nCó quan hệ hữu nghị và hợp tác với các nước trên thế giới.',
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
        fullReading: '**3.** Phương hướng xây dựng và mục tiêu phát triển\n\nĐảng xác định $8$ phương hướng cơ bản để hiện thực hóa mô hình CNXH:\n\nĐẩy mạnh công nghiệp hóa, hiện đại hóa gắn với kinh tế tri thức và bảo vệ môi trường.\n\nPhát triển nền kinh tế thị trường định hướng xã hội chủ nghĩa.\n\nXây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc; nâng cao đời sống nhân dân, thực hiện tiến bộ và công bằng xã hội.\n\nBảo đảm vững chắc quốc phòng, an ninh quốc gia.\n\nThực hiện đường lối đối ngoại độc lập, tự chủ, hòa bình, hợp tác và hội nhập quốc tế.\n\nXây dựng nền dân chủ xã hội chủ nghĩa, phát huy đại đoàn kết toàn dân tộc.\n\nXây dựng Nhà nước pháp quyền xã hội chủ nghĩa.\n\nXây dựng Đảng trong sạch, vững mạnh.\n\nBên cạnh đó, quá trình xây dựng CNXH đòi hỏi phải nắm vững và giải quyết tốt $8$ mối quan hệ lớn (như giữa đổi mới - ổn định - phát triển; giữa kinh tế thị trường - định hướng XHCN; giữa Đảng lãnh đạo - Nhà nước quản lý - Nhân dân làm chủ...).',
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
        fullReading: '**4.** Mục tiêu chiến lược đến giữa thế kỷ XXI\n\n**Đại hội XIII** của Đảng xác định các cột mốc phát triển cụ thể:\n\n- **Đến năm 2025:** Là nước đang phát triển, có công nghiệp theo hướng hiện đại, vượt qua mức thu nhập trung bình thấp.\n\n- **Đến năm 2030:** Là nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao.\n\n- **Đến năm 2045:** Trở thành nước phát triển, thu nhập cao',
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
        id: 'q4-b1-dien-dat',
        kind: 'expression',
        description: 'Hệ thống rõ 6 đặc trưng bản chất CNXH theo Mác - Lênin, đúng khái niệm học thuật',
        blockIds: ['q4-b1'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q4-b2-dien-dat',
        kind: 'expression',
        description: 'Trình bày đủ và chuẩn xác 8 đặc trưng mô hình CNXH Việt Nam (Cương lĩnh 2011)',
        blockIds: ['q4-b2'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q4-b3-dien-dat',
        kind: 'expression',
        description: 'Nêu mạch lạc 8 phương hướng xây dựng CNXH và liên kết hợp lý các mối quan hệ lớn',
        blockIds: ['q4-b3'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q4-b4-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt chính xác 3 cột mốc mục tiêu 2025 – 2030 – 2045 của Đại hội XIII',
        blockIds: ['q4-b4'],
        partialUnits: 12,
        metUnits: 25,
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
    rubricVersion: 'phi1002-q05-v2',
    blocks: [
      {
        id: 'q5-b1',
        role: 'concept',
        label: '1. Bản chất chính trị · Nhất nguyên & Quyền lực nhân dân',
        reading:
          'Dưới sự lãnh đạo duy nhất của một Đảng của giai cấp công nhân (mang tính nhất nguyên về chính trị), trên mọi lĩnh vực xã hội đều thực hiện quyền lực của nhân dân. Đảng lãnh đạo toàn xã hội không phải chỉ cho riêng giai cấp công nhân mà chủ yếu để thực hiện quyền lực và lợi ích của toàn thể nhân dân, với thực chất là Nhà nước của nhân dân, do nhân dân và vì nhân dân. Dân chủ XHCN vừa mang bản chất giai cấp công nhân, vừa có tính nhân dân rộng rãi và tính dân tộc sâu sắc, khác về chất so với nền dân chủ tư sản (vốn đa nguyên, đa đảng và phục vụ giai cấp tư sản).',
        fullReading: '#### Với tư cách là đỉnh cao trong toàn bộ lịch sử tiến hóa của dân chủ, dân chủ xã hội chủ nghĩa có bản chất cơ bản sau:\n\n- **Bản chất chính trị:** Dưới sự lãnh đạo duy nhất của một đảng của giai cấp công nhân mà trên mọi lĩnh vực xã hội đều thực hiện quyền lực của nhân dân, thể hiện qua các quyền dân chủ, làm chủ, quyền con người, thỏa mãn ngày càng cao hơn các nhu cầu và các lợi ích của nhân dân.\n\n- **Chủ nghĩa Mác - Lênin chỉ rõ:** Bản chất chính trị của nền dân chủ xã hội chủ nghĩa là sự lãnh đạo chính trị của giai cấp công nhân thông qua đảng của nó đối với toàn xã hội, nhưng không phải chỉ để thực hiện quyền lực và lợi ích riêng cho giai cấp công nhân, mà chủ yếu là để thực hiện quyền lực và lợi ích của toàn thể nhân dân, trong đó có giai cấp công nhân.\n\nNền dân chủ xã hội chủ nghĩa do Đảng Cộng sản lãnh đạo - yếu tố quan trọng để đảm bảo quyền lực thực sự thuộc về nhân dân, bởi vì, Đảng Cộng sản đại biểu cho trí tuệ, lợi ích của giai cấp công nhân, nhân dân lao động và toàn dân tộc. Với nghĩa này, dân chủ xã hội chủ nghĩa mang tính nhất nguyên về chính trị. Sự lãnh đạo của giai cấp công nhân thông qua Đảng Cộng sản đối với toàn xã hội về mọi mặt - V.I. Lênin gọi là sự thống trị chính trị.\n\nTrong nền dân chủ xã hội chủ nghĩa, nhân dân lao động là người làm chủ những quan hệ chính trị trong xã hội. Họ có quyền giới thiệu các đại biểu tham gia vào bộ máy chính quyền từ trung ương đến địa phương, tham gia đóng góp ý kiến xây dựng chính sách, pháp luật, xây dựng bộ máy và cán bộ, nhân viên nhà nước. Quyền được tham gia rộng rãi vào công việc quản lý nhà nước của nhân dân chính là nội dung dân chủ trên lĩnh vực chính trị.\n\nBàn về quyền làm chủ của nhân dân trên lĩnh vực chính trị, Hồ Chí Minh cũng đã chỉ rõ: Trong chế độ dân chủ xã hội chủ nghĩa thì bao nhiêu quyền lực đều là của dân, bao nhiêu sức mạnh đều ở nơi dân, bao nhiêu lợi ích đều là vì dân... Chế độ dân chủ xã hội chủ nghĩa, nhà nước xã hội chủ nghĩa do đó về thực chất là của nhân dân, do nhân dân và vì nhân dân.\n\nXét về bản chất chính trị, dân chủ xã hội chủ nghĩa vừa có bản chất giai cấp công nhân, vừa có tính nhân dân rộng rãi, tính dân tộc sâu sắc. Do vậy, nền dân chủ xã hội chủ nghĩa khác về chất so với nền dân chủ tư sản ở bản chất giai cấp (giai cấp công nhân và giai cấp tư sản); ở cơ chế nhất nguyên và cơ chế đa nguyên; một đảng hay nhiều đảng; ở bản chất nhà nước (nhà nước pháp quyền xã hội chủ nghĩa và nhà nước pháp quyền tư sản).',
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
        fullReading: '- **Bản chất kinh tế:** Nền dân chủ xã hội chủ nghĩa dựa trên chế độ sở hữu xã hội về những tư liệu sản xuất chủ yếu của toàn xã hội đáp ứng sự phát triển ngày càng cao của lực lượng sản xuất dựa trên cơ sở khoa học - công nghệ hiện đại nhằm thỏa mãn ngày càng cao những nhu cầu vật chất và tinh thần của toàn thể nhân dân lao động.\n\nBản chất kinh tế đó chỉ được bộc lộ đầy đủ qua một quá trình ổn định chính trị, phát triển sản xuất và nâng cao đời sống của toàn xã hội, dưới sự lãnh đạo của đảng Mác - Lênin và sự quản lý, hướng dẫn, giúp đỡ của nhà nước xã hội chủ nghĩa; đảm bảo quyền làm chủ của nhân dân về các tư liệu sản xuất chủ yếu; quyền làm chủ trong quá trình sản xuất kinh doanh, quản lý và phân phối, phải coi lợi ích kinh tế của người lao động là động lực cơ bản nhất có sức thúc đẩy kinh tế - xã hội phát triển.\n\nKhác với nền dân chủ tư sản, bản chất kinh tế của nền dân chủ xã hội chủ nghĩa là thực hiện chế độ công hữu về tư liệu sản xuất chủ yếu và thực hiện chế độ phân phối lợi ích theo kết quả lao động là chủ yếu.',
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
        fullReading: '- **Bản chất tư tưởng - văn hóa - xã hội:** Nền dân chủ xã hội chủ nghĩa lấy hệ tư tưởng Mác - Lênin - hệ tư tưởng của giai cấp công nhân, làm chủ đạo đối với mọi hình thái ý thức xã hội khác trong xã hội mới. Đồng thời nó kế thừa, phát huy những tinh hoa văn hóa truyền thống dân tộc; tiếp thu những giá trị tư tưởng - văn hóa, văn minh, tiến bộ xã hội... mà nhân loại đã tạo ra ở tất cả các quốc gia, dân tộc... Trong nền dân chủ xã hội chủ nghĩa, nhân dân được làm chủ những giá trị văn hóa tinh thần; được nâng cao trình độ văn hóa, có điều kiện để phát triển cá nhân. Dưới góc độ này, dân chủ là một thành tựu văn hóa, một quá trình sáng tạo văn hóa, thể hiện khát vọng tự do được sáng tạo và phát triển của con người.\n\nVới những bản chất nêu trên, dân chủ xã hội chủ nghĩa trước hết và chủ yếu được thực hiện bằng nhà nước pháp quyền xã hội chủ nghĩa, là kết quả hoạt động tự giác của quần chúng nhân dân dưới sự lãnh đạo của giai cấp công nhân, dân chủ xã hội chủ nghĩa chỉ có được với điều kiện tiên quyết là bảo đảm vai trò lãnh đạo duy nhất của Đảng Cộng sản. Bởi lẽ, nhờ nắm vững hệ tư tưởng cách mạng và khoa học của chủ nghĩa Mác - Lênin và đưa nó vào quần chúng, Đảng mang lại cho phong trào quần chúng tính tự giác cao trong quá trình xây dựng nền dân chủ xã hội chủ nghĩa; thông qua công tác tuyên truyền, giáo dục của mình, Đảng nâng cao trình độ giác ngộ chính trị, trình độ văn hóa dân chủ của nhân dân để họ có khả năng thực hiện hữu hiệu những yêu cầu dân chủ phản ánh đúng quy luật phát triển xã hội. Chỉ dưới sự lãnh đạo của Đảng Cộng sản, nhân dân mới đấu tranh có hiệu quả chống lại mọi mưu đồ lợi dụng dân chủ vì những động cơ đi ngược lại lợi ích của nhân dân.\n\nVới những ý nghĩa như vậy, dân chủ xã hội chủ nghĩa và nhất nguyên về chính trị, bảo đảm vai trò lãnh đạo duy nhất của Đảng Cộng sản không loại trừ nhau mà ngược lại, chính sự lãnh đạo của Đảng là điều kiện cho dân chủ xã hội chủ nghĩa ra đời, tồn tại và phát triển.',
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
        fullReading: '#### Đặc điểm của Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam\n\nTừ thực tiễn nhận thức và xây dựng Nhà nước pháp quyền xã hội chủ nghĩa ở Việt Nam trong thời kỳ đổi mới, có thể thấy Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam có một số đặc điểm cơ bản như sau:\n\nThứ nhất, xây dựng nhà nước do nhân dân lao động làm chủ, đó là Nhà nước của dân, do dân, vì dân.\n\nThứ hai, Nhà nước được tổ chức và hoạt động dựa trên cơ sở của Hiến pháp và pháp luật.\n\nThứ ba, quyền lực nhà nước là thống nhất, có sự phân công rõ ràng, có cơ chế phối hợp nhịp nhàng và kiểm soát giữa các cơ quan: lập pháp, hành pháp và tư pháp.',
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
        fullReading: 'Thứ tư, Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam phải do Đảng Cộng sản Việt Nam lãnh đạo, phù hợp với Điều 4 Hiến pháp năm $2013$. Hoạt động của Nhà nước được giám sát bởi nhân dân với phương châm: “Dân biết, dân bàn, dân làm, dân kiểm tra”.\n\nThứ năm, Nhà nước pháp quyền xã hội chủ nghĩa ở Việt Nam tôn trọng quyền con người, coi con người là chủ thể, là trung tâm của sự phát triển.\n\nThứ sáu, tổ chức và hoạt động của bộ máy nhà nước theo nguyên tắc tập trung dân chủ, có sự phân công, phân cấp, phối hợp và kiểm soát lẫn nhau, nhưng bảo đảm quyền lực là thống nhất và sự chỉ đạo thống nhất của Trung ương.\n\nNhư vậy, những đặc điểm của Nhà nước pháp quyền xã hội chủ nghĩa mà Việt Nam đang xây dựng đã thể hiện được các tinh thần cơ bản của một nhà nước pháp quyền nói chung. Bên cạnh đó, nó còn thể hiện sự khác biệt so với các nhà nước pháp quyền khác. Nhà nước pháp quyền xã hội chủ nghĩa ở Việt Nam mang bản chất giai cấp công nhân, phục vụ lợi ích cho nhân dân; nhà nước là công cụ chủ yếu để Đảng Cộng sản Việt Nam định hướng đi lên chủ nghĩa xã hội.',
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
        id: 'q5-b1-dien-dat',
        kind: 'expression',
        description: 'Làm rõ tính nhất nguyên và bản chất chính trị dân chủ XHCN, phân biệt với dân chủ tư sản',
        blockIds: ['q5-b1'],
        partialUnits: 10,
        metUnits: 20,
      },
      {
        id: 'q5-b2-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt chặt chẽ nền tảng công hữu và nguyên tắc phân phối theo lao động',
        blockIds: ['q5-b2'],
        partialUnits: 10,
        metUnits: 20,
      },
      {
        id: 'q5-b3-dien-dat',
        kind: 'expression',
        description: 'Trình bày mạch lạc bản chất tư tưởng - văn hóa - xã hội và vai trò lãnh đạo của Đảng',
        blockIds: ['q5-b3'],
        partialUnits: 10,
        metUnits: 20,
      },
      {
        id: 'q5-b4-dien-dat',
        kind: 'expression',
        description: 'Không nhầm "phân công, phối hợp, kiểm soát" thành tam quyền phân lập đối lập',
        blockIds: ['q5-b4'],
        partialUnits: 10,
        metUnits: 20,
      },
      {
        id: 'q5-b5-dien-dat',
        kind: 'expression',
        description: 'Trình bày rành mạch vai trò Đảng (Điều 4 HP 2013), quyền con người và tập trung dân chủ',
        blockIds: ['q5-b5'],
        partialUnits: 10,
        metUnits: 20,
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
    rubricVersion: 'phi1002-q06-v2',
    blocks: [
      {
        id: 'q6-b1',
        role: 'conditions',
        label: '1. Tính tất yếu: Nguồn gốc lý luận & Góc độ chính trị - xã hội',
        reading:
          'C. Mác, Ph. Ăngghen và sau đó V.I. Lênin khẳng định liên minh giữa GCCN với giai cấp nông dân và các tầng lớp lao động khác là vấn đề mang tính nguyên tắc bảo đảm thắng lợi của cách mạng XHCN cả khi giành chính quyền lẫn trong suốt quá trình xây dựng CNXH. Dưới góc độ chính trị - xã hội, theo quy luật tập hợp lực lượng trong đấu tranh giai cấp, GCCN phải liên minh để tạo sức mạnh tổng hợp dưới sự lãnh đạo của ĐCS, vừa bảo vệ thành quả cách mạng vừa củng cố vững chắc chế độ chính trị XHCN (nhất là liên minh công - nông - trí thức).',
        fullReading: 'Theo lý luận của chủ nghĩa Mác - Lênin, tính tất yếu của liên minh giai cấp, tầng lớp trong thời kỳ quá độ lên chủ nghĩa xã hội được khẳng định và giải thích trên các phương diện cốt lõi sau:\n\n**1.** Nguồn gốc lý luận và tính nguyên tắc của liên minh\n\nĐịnh hướng của C. Mác và Ph. Ăngghen: Qua nghiên cứu thực tiễn các phong trào đấu tranh của giai cấp công nhân ở châu Âu, C. Mác và Ph. Ăngghen đã khái quát lý luận về liên minh giữa giai cấp công nhân với giai cấp nông dân và các tầng lớp lao động khác thành vấn đề mang tính nguyên tắc để định hướng cuộc đấu tranh đi đến thắng lợi.\n\nSự phát triển của V.I. Lênin: V.I. Lênin tiếp tục khẳng định liên minh công - nông là vấn đề mang tính nguyên tắc bảo đảm thắng lợi của cách mạng xã hội chủ nghĩa. Ông xem đây là một hình thức liên minh đặc biệt không chỉ trong giai đoạn giành chính quyền mà phải được bảo đảm trong suốt quá trình xây dựng chủ nghĩa xã hội.\n\n**2.** Xét dưới góc độ chính trị - xã hội\n\n- **Quy luật tập hợp lực lượng:** Trong đấu tranh giai cấp, giai cấp đứng ở vị trí trung tâm tất yếu phải liên minh với các giai cấp, tầng lớp có lợi ích phù hợp để tập hợp lực lượng, tạo động lực phát triển xã hội.\n\n- **Tạo sức mạnh tổng hợp:** Trong cách mạng xã hội chủ nghĩa, dưới sự lãnh đạo của Đảng Cộng sản, giai cấp công nhân liên minh với giai cấp nông dân và các tầng lớp lao động nhằm tạo sức mạnh tổng hợp bảo đảm cho thắng lợi trong cả hai giai đoạn: giành chính quyền và xây dựng chế độ mới.\n\n- **Củng cố chế độ chính trị:** Giai cấp công nhân, nông dân và các tầng lớp lao động khác vừa là lực lượng sản xuất cơ bản vừa là lực lượng chính trị - xã hội to lớn. Thực hiện tốt khối liên minh (trước hết là với đội ngũ trí thức) sẽ củng cố vững chắc chế độ chính trị xã hội chủ nghĩa.',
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
        fullReading: '**3.** Xét dưới góc độ kinh tế\n\nNhân tố quyết định nhất cho sự thắng lợi của CNXH: Khi bước vào giai đoạn xây dựng xã hội mới, cùng với tất yếu chính trị - xã hội, tính tất yếu kinh tế của liên minh nổi lên với tư cách là nhân tố quyết định nhất cho sự thắng lợi hoàn toàn của chủ nghĩa xã hội.\n\nYêu cầu của phát triển sản xuất và chuyển dịch cơ cấu kinh tế: Liên minh xuất phát từ yêu cầu khách quan của quá trình đẩy mạnh công nghiệp hóa, hiện đại hóa và chuyển dịch cơ cấu kinh tế từ nền sản xuất nhỏ, nông nghiệp là chủ yếu sang sản xuất hàng hóa lớn, phát triển công nghiệp, dịch vụ và khoa học - công nghệ. Các lĩnh vực kinh tế chỉ có thể phát triển khi được gắn kết, hỗ trợ lẫn nhau trong một cơ cấu kinh tế quốc dân thống nhất.\n\n- **Xuất phát từ lợi ích kinh tế thiết thân:** Các chủ thể trong các lĩnh vực công nghiệp, nông nghiệp, dịch vụ, khoa học và công nghệ tất yếu phải gắn bó chặt chẽ để thực hiện nhu cầu và lợi ích kinh tế chung. Đồng thời, quá trình thực hiện liên minh đòi hỏi phải phát hiện và giải quyết kịp thời các mâu thuẫn lợi ích phát sinh nhằm tạo sự đồng thuận xã hội',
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
        fullReading: '#### Nội dung của liên minh giai cấp, tầng lớp trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam\n\nTrong thời kỳ quá độ lên chủ nghĩa xã hội, việc tổ chức khối liên minh vững mạnh có ý nghĩa đặc biệt quan trọng để thực hiện những nội dung cơ bản của liên minh.\n\n- Nội dung kinh tế của liên minh:\n\nĐây là nội dung cơ bản quyết định nhất, là cơ sở vật chất - kỹ thuật của liên minh trong thời kỳ quá độ lên chủ nghĩa xã hội. Khi bước vào thời kỳ quá độ lên chủ nghĩa xã hội, V.I. Lênin chỉ rõ nội dung cơ bản nhất của thời kỳ này là: chính trị đã chuyển trọng tâm sang chính trị trong lĩnh vực kinh tế, đấu tranh giai cấp mang những nội dung và hình thức mới. Nội dung này cần thực hiện nhằm thỏa mãn các nhu cầu, lợi ích kinh tế thiết thân của giai cấp công nhân, giai cấp nông dân, đội ngũ trí thức và các tầng lớp khác trong xã hội, nhằm tạo cơ sở vật chất - kỹ thuật cần thiết cho chủ nghĩa xã hội.\n\nNội dung kinh tế của liên minh giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức ở nước ta thực chất là sự hợp tác giữa họ, đồng thời mở rộng liên kết hợp tác với các lực lượng khác, đặc biệt là đội ngũ doanh nhân... để xây dựng nền kinh tế mới xã hội chủ nghĩa hiện đại.\n\nDưới góc độ kinh tế, xác định đúng tiềm lực kinh tế và nhu cầu kinh tế của công nhân, nông dân, trí thức và toàn xã hội, trên cơ sở đó xây dựng kế hoạch đầu tư và tổ chức triển khai các hoạt động kinh tế đúng trên tinh thần đảm bảo lợi ích của các bên và tránh sự đầu tư không hiệu quả, lãng phí. Xác định đúng cơ cấu kinh tế (của cả nước, của ngành, địa phương, cơ sở sản xuất, v.v.), từ đó, các địa phương, cơ sở vận dụng linh hoạt và phù hợp vào địa phương mình, ngành mình để xác định cơ cấu kinh tế cho đúng.\n\nTổ chức các hình thức giao lưu, hợp tác, liên kết kinh tế giữa công nghiệp - nông nghiệp - khoa học và công nghệ - dịch vụ...; giữa các ngành kinh tế; các thành phần kinh tế, các vùng kinh tế; giữa trong nước và quốc tế... để phát triển sản xuất kinh doanh, nâng cao đời sống cho công nhân, nông dân, trí thức và toàn xã hội. Chuyển giao và ứng dụng khoa học - kỹ thuật và công nghệ hiện đại, nhất là công nghệ cao vào quá trình sản xuất kinh doanh nông nghiệp và công nghiệp, dịch vụ nhằm gắn kết chặt chẽ các lĩnh vực kinh tế cơ bản của quốc gia, qua đó gắn bó chặt chẽ công nhân, nông dân, trí thức và các lực lượng khác trong xã hội làm cơ sở kinh tế - xã hội cho sự phát triển của quốc gia.',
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
        fullReading: '- Nội dung chính trị của liên minh:\n\nKhối liên minh giữa giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức cần thực hiện nhằm tạo cơ sở chính trị - xã hội vững chắc cho khối đại đoàn kết toàn dân, tạo thành sức mạnh tổng hợp vượt qua mọi khó khăn, thử thách và đập tan mọi âm mưu chống phá sự nghiệp xây dựng chủ nghĩa xã hội, đồng thời bảo vệ vững chắc Tổ quốc xã hội chủ nghĩa.\n\nỞ nước ta, nội dung chính trị của liên minh thể hiện ở việc giữ vững lập trường chính trị - tư tưởng của giai cấp công nhân, đồng thời giữ vững vai trò lãnh đạo của Đảng Cộng sản Việt Nam đối với khối liên minh và đối với toàn xã hội để xây dựng và bảo vệ vững chắc chế độ chính trị, giữ vững độc lập dân tộc và định hướng đi lên chủ nghĩa xã hội.\n\nTrong thời kỳ quá độ lên chủ nghĩa xã hội vẫn còn tồn tại những hệ tư tưởng cũ, những phong tục tập quán cũ, lạc hậu; các thế lực thù địch vẫn tìm mọi cách chống phá chính quyền cách mạng, chống phá chế độ mới, vì vậy trên lập trường tư tưởng - chính trị của giai cấp công nhân, để thực hiện liên minh giai cấp, tầng lớp, phải “hoàn thiện, phát huy dân chủ xã hội chủ nghĩa và quyền làm chủ của nhân dân; không ngừng củng cố, phát huy sức mạnh của khối đại đoàn kết toàn dân tộc; tăng cường sự đồng thuận xã hội”; “Xây dựng Đảng trong sạch, vững mạnh, nâng cao năng lực lãnh đạo, tăng cường bản chất giai cấp công nhân và tính tiên phong, sức chiến đấu, phát huy truyền thống đoàn kết, thống nhất của Đảng”.\n\nXây dựng Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân, đảm bảo các lợi ích chính trị, các quyền dân chủ, quyền công dân, quyền làm chủ, quyền con người của công nhân, nông dân, trí thức và của nhân dân lao động, từ đó, thực hiện quyền lực thuộc về nhân dân. Động viên các lực lượng trong khối liên minh gương mẫu chấp hành đường lối chính trị của Đảng; pháp luật và chính sách của Nhà nước; sẵn sàng tham gia chiến đấu bảo vệ những thành quả cách mạng, bảo vệ chế độ xã hội chủ nghĩa. Đồng thời, kiên quyết đấu tranh chống mọi biểu hiện tiêu cực và âm mưu “diễn biến hòa bình” của các thế lực thù địch và phản động.\n\n- Nội dung văn hóa - xã hội của liên minh:\n\nTổ chức liên minh để các lực lượng dưới sự lãnh đạo của Đảng cùng nhau xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc, đồng thời tiếp thu những tinh hoa, giá trị văn hóa của nhân loại và thời đại.\n\nNội dung văn hóa, xã hội của liên minh giai cấp, tầng lớp đòi hỏi phải đảm bảo “gắn tăng trưởng kinh tế với phát triển văn hóa, phát triển, xây dựng con người và thực hiện tiến bộ, công bằng xã hội”. Xây dựng nền văn hóa và con người Việt Nam phát triển toàn diện, hướng đến chân - thiện - mỹ, thấm nhuần tinh thần dân tộc, nhân văn, dân chủ và khoa học. Văn hóa thực sự trở thành nền tảng tinh thần vững chắc của xã hội, là sức mạnh nội sinh quan trọng bảo đảm sự phát triển bền vững và bảo vệ vững chắc Tổ quốc vì mục tiêu “dân giàu, nước mạnh, dân chủ, công bằng, văn minh”.\n\nNâng cao chất lượng nguồn nhân lực; xoá đói giảm nghèo; thực hiện tốt các chính sách xã hội đối với công nhân, nông dân, trí thức và các tầng lớp nhân dân; chăm sóc sức khoẻ và nâng cao chất lượng sống cho nhân dân; nâng cao dân trí, thực hiện tốt an sinh xã hội. Đây là nội dung cơ bản, lâu dài tạo điều kiện cho liên minh giai cấp, tầng lớp phát triển bền vững.',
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
        id: 'q6-b1-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt rõ tính tất yếu chính trị - xã hội và nguồn gốc nguyên lý Mác - Lênin',
        blockIds: ['q6-b1'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q6-b2-dien-dat',
        kind: 'expression',
        description: 'Nhấn mạnh hợp lý vị trí quyết định của tất yếu kinh tế trong thời kỳ xây dựng CNXH',
        blockIds: ['q6-b2'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q6-b3-dien-dat',
        kind: 'expression',
        description: 'Trình bày rành mạch nội dung kinh tế ở Việt Nam và vai trò mở rộng đội ngũ doanh nhân',
        blockIds: ['q6-b3'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q6-b4-dien-dat',
        kind: 'expression',
        description: 'Phân tách cân đối nội dung chính trị và văn hóa - xã hội của liên minh giai cấp',
        blockIds: ['q6-b4'],
        partialUnits: 12,
        metUnits: 25,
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
    rubricVersion: 'phi1002-q07-v2',
    blocks: [
      {
        id: 'q7-b1',
        role: 'concept',
        label: '1. Cương lĩnh dân tộc (1–2): Bình đẳng & Quyền tự quyết',
        reading:
          'Cương lĩnh dân tộc của V.I. Lênin gồm ba nội dung lớn. Thứ nhất, các dân tộc hoàn toàn bình đẳng: không phân biệt lớn nhỏ hay trình độ, có quyền và nghĩa vụ ngang nhau trên mọi lĩnh vực cả về pháp lý và thực tế; phải thủ tiêu áp bức giai cấp để xóa áp bức dân tộc và chống phân biệt chủng tộc. Thứ hai, các dân tộc được quyền tự quyết: quyền tự quyết định vận mệnh, lựa chọn chế độ chính trị và con đường phát triển, gồm quyền tách ra lập quốc gia độc lập hoặc tự nguyện liên hiệp bình đẳng; nhưng phải đứng trên lập trường GCCN và không đồng nhất với chiêu bài kích động ly khai của tộc người thiểu số.',
        fullReading: '#### Cương lĩnh dân tộc của chủ nghĩa Mác - Lênin\n\nDựa trên quan điểm của chủ nghĩa Mác về mối quan hệ giữa dân tộc với giai cấp; kết hợp phân tích hai xu hướng khách quan trong sự phát triển dân tộc; dựa vào kinh nghiệm của phong trào cách mạng thế giới và thực tiễn cách mạng Nga trong việc giải quyết vấn đề dân tộc những năm đầu thế kỷ $\\text{XX}$, Cương lĩnh dân tộc của V.I. Lênin đã khái quát: “Các dân tộc hoàn toàn bình đẳng, các dân tộc được quyền tự quyết, liên hiệp công nhân tất cả các dân tộc lại”.\n\nMột là, các dân tộc hoàn toàn bình đẳng. Đây là quyền thiêng liêng của các dân tộc, không phân biệt dân tộc lớn hay nhỏ, ở trình độ phát triển cao hay thấp. Các dân tộc đều có nghĩa vụ và quyền lợi ngang nhau trên tất cả các lĩnh vực của đời sống xã hội, không dân tộc nào được giữ đặc quyền, đặc lợi về kinh tế, chính trị, văn hóa.\n\nTrong quan hệ xã hội cũng như trong quan hệ quốc tế, không một dân tộc nào có quyền đi áp bức, bóc lột dân tộc khác. Trong một quốc gia có nhiều dân tộc, quyền bình đẳng dân tộc phải được thể hiện trên cơ sở pháp lý, nhưng quan trọng hơn là phải được thực hiện trên thực tế. Để thực hiện được quyền bình đẳng dân tộc, trước hết phải thủ tiêu tình trạng áp bức giai cấp, trên cơ sở đó xoá bỏ tình trạng áp bức dân tộc; phải đấu tranh chống chủ nghĩa phân biệt chủng tộc, chủ nghĩa dân tộc cực đoan.\n\nQuyền bình đẳng giữa các dân tộc là cơ sở để thực hiện quyền dân tộc tự quyết và xây dựng mối quan hệ hữu nghị, hợp tác giữa các dân tộc.\n\nHai là, các dân tộc được quyền tự quyết. Đó là quyền của các dân tộc tự quyết định lấy vận mệnh của dân tộc mình, quyền tự lựa chọn chế độ chính trị và con đường phát triển của dân tộc mình.\n\nQuyền tự quyết dân tộc bao gồm quyền tách ra thành lập một quốc gia dân tộc độc lập, đồng thời có quyền tự nguyện liên hiệp với dân tộc khác trên cơ sở bình đẳng. Tuy nhiên, việc thực hiện quyền dân tộc tự quyết phải xuất phát từ thực tiễn - cụ thể và phải đứng vững trên lập trường của giai cấp công nhân, đảm bảo sự thống nhất giữa lợi ích dân tộc và lợi ích của giai cấp công nhân.\n\nQuyền tự quyết dân tộc không đồng nhất với “quyền” của các tộc người thiểu số trong một quốc gia đa tộc người, nhất là việc phân lập thành quốc gia độc lập. Kiên quyết đấu tranh chống lại mọi âm mưu, thủ đoạn của các thế lực phản động, thù địch lợi dụng chiêu bài “dân tộc tự quyết” để can thiệp vào công việc nội bộ của các nước, hoặc kích động đòi ly khai dân tộc.',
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
        fullReading: 'Ba là, liên hiệp công nhân tất cả các dân tộc. Liên hiệp công nhân các dân tộc phản ánh sự thống nhất giữa giải phóng dân tộc và giải phóng giai cấp; phản ánh sự gắn bó chặt chẽ giữa tinh thần của chủ nghĩa yêu nước và chủ nghĩa quốc tế chân chính.\n\nĐoàn kết, liên hiệp công nhân các dân tộc là cơ sở vững chắc để đoàn kết các tầng lớp nhân dân lao động thuộc các dân tộc trong cuộc đấu tranh chống chủ nghĩa đế quốc vì độc lập dân tộc và tiến bộ xã hội. Vì vậy, nội dung này vừa là nội dung chủ yếu, vừa là giải pháp quan trọng để liên kết các nội dung của Cương lĩnh dân tộc thành một chỉnh thể.\n\nCương lĩnh dân tộc của chủ nghĩa Mác - Lênin là cơ sở lý luận quan trọng để các Đảng Cộng sản vận dụng thực hiện chính sách dân tộc trong quá trình đấu tranh giành độc lập dân tộc và xây dựng chủ nghĩa xã hội.',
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
        fullReading: '#### Đặc điểm dân tộc ở Việt Nam\n\nViệt Nam là một quốc gia đa tộc người có những đặc điểm nổi bật sau đây:\n\nThứ nhất, có sự chênh lệch về số dân giữa các tộc người.\n\nTheo các tài liệu chính thức, nước ta có $54$ dân tộc. Dân tộc Kinh (Việt) là dân tộc đa số. Dân số thuộc dân tộc Kinh là 82.085.826 người, chiếm $85{,}3\\%$. Trong $53$ dân tộc thiểu số, dân tộc Tày có dân số đông nhất với 1,85 triệu người, Ơ Đu là dân tộc có dân số thấp nhất với 428 người. Địa bàn sinh sống chủ yếu của người dân tộc thiểu số là vùng trung du và miền núi phía Bắc và Tây Nguyên. Thực tế cho thấy, nếu một dân tộc mà số dân ít sẽ gặp rất nhiều khó khăn trong việc tổ chức cuộc sống, bảo tồn tiếng nói và văn hóa dân tộc, duy trì và phát triển giống nòi. Do vậy, việc phát triển số dân hợp lý cho các dân tộc thiểu số, đặc biệt đối với những dân tộc thiểu số rất ít người đang được Đảng và Nhà nước Việt Nam có những chính sách quan tâm đặc biệt.\n\nThứ hai, các dân tộc cư trú xen kẽ nhau.\n\nViệt Nam vốn là nơi chuyển cư của nhiều dân tộc ở khu vực Đông Nam Á. Tính chất chuyển cư như vậy đã làm cho bản đồ cư trú của các dân tộc trở nên phân tán, xen kẽ và làm cho các dân tộc ở Việt Nam không có lãnh thổ tộc người riêng. Vì vậy, không có một dân tộc nào ở Việt Nam cư trú tập trung và duy nhất trên một địa bàn.\n\nĐặc điểm này một mặt tạo điều kiện thuận lợi để các dân tộc tăng cường hiểu biết, mở rộng giao lưu, giúp đỡ nhau cùng phát triển, tạo nên một nền văn hóa thống nhất trong đa dạng. Mặt khác, do có nhiều tộc người sống xen kẽ nên trong quá trình sinh sống cũng dễ nảy sinh mâu thuẫn, xung đột, tạo kẽ hở để các thế lực thù địch lợi dụng vấn đề dân tộc phá hoại an ninh chính trị và sự thống nhất của đất nước.\n\nThứ ba, các dân tộc thiểu số ở Việt Nam phân bố chủ yếu ở địa bàn có vị trí chiến lược quan trọng.\n\nMặc dù chỉ chiếm $14{,}3\\%$ dân số, nhưng $53$ dân tộc thiểu số Việt Nam lại cư trú trên $\\frac{3}{4}$ diện tích lãnh thổ và ở những địa bàn trọng yếu của quốc gia cả về kinh tế, an ninh, quốc phòng, môi trường sinh thái - đó là vùng biên giới, hải đảo, vùng sâu, vùng xa của đất nước. Một số dân tộc có quan hệ dòng tộc với các dân tộc ở các nước láng giềng và khu vực, ví dụ: dân tộc Thái, dân tộc Mông, dân tộc Khmer, dân tộc Hoa... do vậy, các thế lực phản động thường lợi dụng vấn đề dân tộc để chống phá cách mạng Việt Nam.',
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
        fullReading: 'Thứ tư, các dân tộc ở Việt Nam có trình độ phát triển không đều.\n\nCác dân tộc ở nước ta còn có sự chênh lệch khá lớn về trình độ phát triển kinh tế, văn hóa, xã hội. Về phương diện xã hội, trình độ tổ chức đời sống, quan hệ xã hội của các dân tộc thiểu số không giống nhau. Về phương diện kinh tế, có thể phân loại các dân tộc thiểu số Việt Nam ở những trình độ phát triển rất khác nhau: một số ít dân tộc còn duy trì kinh tế chiếm đoạt, dựa vào khai thác tự nhiên; tuy nhiên, đại bộ phận các dân tộc ở Việt Nam đã chuyển sang phương thức sản xuất tiến bộ, tiên hành công nghiệp hóa, hiện đại hóa đất nước. Về văn hóa, trình độ dân trí, trình độ chuyên môn kỹ thuật của nhiều dân tộc thiểu số còn thấp.\n\nMuốn thực hiện bình đẳng dân tộc thì phải từng bước giảm, tiến tới xoá bỏ khoảng cách phát triển giữa các dân tộc về kinh tế, văn hóa, xã hội. Đây là nội dung quan trọng trong đường lối, chính sách của Đảng và Nhà nước Việt Nam để các dân tộc thiểu số phát triển nhanh và bền vững.\n\nThứ năm, các dân tộc Việt Nam có truyền thống đoàn kết, gắn bó lâu đời trong cộng đồng dân tộc - quốc gia thống nhất.\n\nĐặc trưng này được hình thành do yêu cầu của quá trình cải biến tự nhiên và nhu cầu phải hợp sức, đoàn kết để cùng đấu tranh chống ngoại xâm nên dân tộc Việt Nam đã hình thành từ rất sớm và tạo ra sự gắn kết chặt chẽ giữa các dân tộc.\n\nĐoàn kết dân tộc trở thành truyền thống quý báu của các dân tộc ở Việt Nam, là một trong những nguyên nhân và động lực quyết định mọi thắng lợi của dân tộc trong các giai đoạn lịch sử; đánh thắng mọi kẻ thù xâm lược để giành độc lập, thống nhất Tổ quốc. Ngày nay, để thực hiện thắng lợi chiến lược xây dựng và bảo vệ vững chắc Tổ quốc Việt Nam, các dân tộc thiểu số cũng như đa số phải ra sức phát huy nội lực, giữ gìn và phát huy truyền thống đoàn kết dân tộc, nâng cao cảnh giác, kịp thời đập tan mọi âm mưu và hành động chia rẽ, phá hoại khối đại đoàn kết dân tộc.\n\nThứ sáu, mỗi dân tộc có bản sắc văn hóa riêng, góp phần tạo nên sự phong phú, đa dạng của nền văn hóa Việt Nam thống nhất.\n\nViệt Nam là một quốc gia đa dân tộc. Trong văn hóa của mỗi dân tộc đều có những sắc thái độc đáo riêng góp phần làm cho nền văn hóa Việt Nam thống nhất trong đa dạng. Sự thống nhất đó, suy cho cùng là do các dân tộc đều có chung một lịch sử dựng nước và giữ nước, đều sớm hình thành ý thức về một quốc gia độc lập, thống nhất.\n\nXuất phát từ đặc điểm cơ bản của dân tộc Việt Nam, Đảng và Nhà nước ta luôn luôn quan tâm đến chính sách dân tộc, xem đó là vấn đề chính trị - xã hội rộng lớn và toàn diện gắn liền với các mục tiêu trong thời kỳ quá độ lên chủ nghĩa xã hội ở nước ta.',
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
        fullReading: '#### Chính sách dân tộc của Đảng, Nhà nước Việt Nam:\n\n- **Về chính trị:** Thực hiện bình đẳng, đoàn kết, tôn trọng, giúp nhau cùng phát triển giữa các dân tộc. Chính sách dân tộc góp phần nâng cao tính tích cực chính trị của công dân; nâng cao nhận thức của đồng bào các dân tộc thiểu số về tầm quan trọng của vấn đề dân tộc, đoàn kết các dân tộc, thống nhất mục tiêu chung là độc lập dân tộc và chủ nghĩa xã hội, dân giàu, nước mạnh, dân chủ, công bằng, văn minh.\n\n- **Về kinh tế:** Nội dung, nhiệm vụ kinh tế trong chính sách dân tộc là các chủ trương, chính sách phát triển kinh tế - xã hội miền núi, vùng đồng bào các dân tộc thiểu số nhằm phát huy tiềm năng phát triển, từng bước khắc phục khoảng cách chênh lệch giữa các vùng, giữa các dân tộc. Thực hiện các nội dung kinh tế thông qua các chương trình, dự án phát triển kinh tế ở các vùng dân tộc thiểu số thúc đẩy quá trình phát triển kinh tế thị trường định hướng xã hội chủ nghĩa. Thực hiện tốt chiến lược phát triển kinh tế - xã hội ở miền núi, vùng sâu, vùng xa, vùng biên giới, vùng căn cứ địa cách mạng.\n\n- **Về văn hóa:** Xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc. Giữ gìn và phát huy giá trị văn hóa truyền thống của các tộc người, phát triển ngôn ngữ, xây dựng đời sống văn hóa ở cơ sở, nâng cao trình độ văn hóa cho nhân dân các dân tộc. Đào tạo cán bộ văn hóa, xây dựng môi trường, thiết chế văn hóa phù hợp với điều kiện của các tộc người trong quốc gia đa dân tộc. Đồng thời, mở rộng giao lưu văn hóa với các quốc gia, các khu vực và trên thế giới. Đấu tranh chống tệ nạn xã hội, chống “diễn biến hòa bình” trên mặt trận tư tưởng - văn hóa ở nước ta hiện nay.\n\n- **Về xã hội:** Thực hiện chính sách xã hội, đảm bảo an sinh xã hội trong vùng đồng bào dân tộc thiểu số. Từng bước thực hiện bình đẳng xã hội, công bằng thông qua việc thực hiện chính sách phát triển kinh tế - xã hội, xóa đói giảm nghèo, dân số, y tế, giáo dục trên cơ sở chú ý đến tính đặc thù mỗi vùng, mỗi dân tộc. Phát huy vai trò của hệ thống chính trị cơ sở và các tổ chức chính trị - xã hội ở miền núi, vùng dân tộc thiểu số.\n\n- **Về an ninh - quốc phòng:** Tăng cường sức mạnh bảo vệ Tổ quốc trên cơ sở đảm bảo ổn định chính trị, thực hiện tốt an ninh chính trị, trật tự - an toàn xã hội. Phối hợp chặt chẽ các lực lượng trên từng địa bàn. Tăng cường quan hệ quân dân, tạo thế trận quốc phòng toàn dân trong vùng đồng bào dân tộc sinh sống.\n\nThực hiện đúng chính sách dân tộc hiện nay ở Việt Nam là phải phát triển toàn diện về chính trị, kinh tế, văn hóa, xã hội, an ninh - quốc phòng các địa bàn vùng dân tộc thiểu số, vùng biên giới, rừng núi, hải đảo của Tổ quốc.',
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
        id: 'q7-c1-binh-dang-tu-quyet',
        kind: 'content',
        description:
          'Nêu đúng hai nội dung đầu Cương lĩnh dân tộc Mác – Lênin: hoàn toàn bình đẳng dân tộc và quyền tự quyết (kèm giới hạn chống lợi dụng ly khai)',
        blockIds: ['q7-b1'],
        partialUnits: 75,
        metUnits: 150,
      },
      {
        id: 'q7-c1b-lien-hiep',
        kind: 'content',
        description:
          'Trình bày nội dung liên hiệp công nhân tất cả các dân tộc và vai trò gắn kết giải phóng dân tộc với giải phóng giai cấp',
        blockIds: ['q7-b2'],
        partialUnits: 50,
        metUnits: 100,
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
        id: 'q7-b1-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt chính xác bình đẳng dân tộc và giới hạn lập trường GCCN của quyền tự quyết',
        blockIds: ['q7-b1'],
        partialUnits: 10,
        metUnits: 20,
      },
      {
        id: 'q7-b2-dien-dat',
        kind: 'expression',
        description: 'Nêu rõ ý nghĩa đoàn kết quốc tế vô sản của nội dung liên hiệp công nhân tất cả các dân tộc',
        blockIds: ['q7-b2'],
        partialUnits: 10,
        metUnits: 20,
      },
      {
        id: 'q7-b3-dien-dat',
        kind: 'expression',
        description: 'Trình bày rõ 3 đặc điểm đầu của dân tộc VN kèm số liệu 54 dân tộc và 3/4 địa bàn chiến lược',
        blockIds: ['q7-b3'],
        partialUnits: 10,
        metUnits: 20,
      },
      {
        id: 'q7-b4-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt mạch lạc 3 đặc điểm tiếp theo về chênh lệch phát triển, đoàn kết và bản sắc văn hóa',
        blockIds: ['q7-b4'],
        partialUnits: 10,
        metUnits: 20,
      },
      {
        id: 'q7-b5-dien-dat',
        kind: 'expression',
        description: 'Hệ thống rõ ràng 5 mặt chính sách dân tộc (chính trị, kinh tế, văn hóa, xã hội, QP-AN)',
        blockIds: ['q7-b5'],
        partialUnits: 10,
        metUnits: 20,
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
    rubricVersion: 'phi1002-q08-v2',
    blocks: [
      {
        id: 'q8-b1',
        role: 'conditions',
        label: '1. Bốn nguyên tắc giải quyết vấn đề tôn giáo (Mác – Lênin)',
        reading:
          'Trong thời kỳ quá độ, giải quyết vấn đề tôn giáo phải bảo đảm 4 nguyên tắc: (1) Tôn trọng, bảo đảm quyền tự do tín ngưỡng và không tín ngưỡng — thuộc quyền tự do tư tưởng, không ai được ép buộc hay ngăn cấm việc theo, đổi hoặc bỏ đạo. (2) Khắc phục dần ảnh hưởng tiêu cực của tôn giáo phải gắn liền với cải tạo xã hội cũ, xây dựng xã hội mới không còn áp bức, nghèo đói, thất học (không dùng mệnh lệnh hành chính xóa bỏ niềm tin). (3) Phân biệt hai mặt chính trị (mâu thuẫn đối kháng khi thế lực phản động lợi dụng tôn giáo) và tư tưởng (khác biệt niềm tin không đối kháng) để tránh cực đoan. (4) Có quan điểm lịch sử - cụ thể khi đánh giá từng tôn giáo qua từng giai đoạn.',
        fullReading: '#### Nguyên tắc giải quyết vấn đề tôn giáo trong thời kỳ quá độ lên chủ nghĩa xã hội\n\nTrong thời kỳ quá độ lên chủ nghĩa xã hội, tôn giáo vẫn còn tồn tại, tuy đã có sự biến đổi trên nhiều mặt, vì vậy, khi giải quyết vấn đề tôn giáo cần đảm bảo các nguyên tắc sau:\n\n- Tôn trọng, bảo đảm quyền tự do tín ngưỡng và không tín ngưỡng của nhân dân.\n\nTín ngưỡng, tôn giáo là niềm tin sâu sắc của quần chúng vào đấng tối cao, đấng thiêng liêng nào đó mà họ tôn thờ, thuộc lĩnh vực ý thức tư tưởng. Do đó, tự do tín ngưỡng và tự do không tín ngưỡng thuộc quyền tự do tư tưởng của nhân dân. Việc theo đạo, đổi đạo, hay không theo đạo là thuộc quyền tự do lựa chọn của mỗi người dân, không một cá nhân, tổ chức nào, kể cả các chức sắc tôn giáo, tổ chức giáo hội... được quyền can thiệp vào sự lựa chọn này. Mọi hành vi cấm đoán, ngăn cản tự do theo đạo, đổi đạo, bỏ đạo hay đe dọa, bắt buộc người dân phải theo đạo đều xâm phạm đến quyền tự do tư tưởng của họ.\n\nTôn trọng tự do tín ngưỡng cũng chính là tôn trọng quyền con người, thể hiện bản chất ưu việt của chế độ xã hội chủ nghĩa. Nhà nước xã hội chủ nghĩa không can thiệp và không cho bất cứ ai can thiệp, xâm phạm đến quyền tự do tín ngưỡng, quyền lựa chọn theo hay không theo tôn giáo của nhân dân. Các tôn giáo và hoạt động tôn giáo bình thường, các cơ sở thờ tự, các phương tiện phục vụ nhằm thoả mãn nhu cầu tín ngưỡng của người dân được nhà nước xã hội chủ nghĩa tôn trọng và bảo hộ.\n\n- Khắc phục dần những ảnh hưởng tiêu cực của tôn giáo phải gắn liền với quá trình cải tạo xã hội cũ, xây dựng xã hội mới.\n\nNguyên tắc này khẳng định, chủ nghĩa Mác - Lênin chỉ hướng vào giải quyết những ảnh hưởng tiêu cực của tôn giáo đối với quần chúng nhân dân mà không chủ trương can thiệp vào công việc nội bộ của các tôn giáo. Chủ nghĩa Mác - Lênin chỉ ra rằng, muốn thay đổi ý thức xã hội, trước hết cần phải thay đổi bản thân tồn tại xã hội; muốn xoá bỏ ảo tưởng nảy sinh trong tư tưởng con người, phải xoá bỏ nguồn gốc sinh ra ảo tưởng ấy. Điều cần thiết trước hết là phải xác lập được một thế giới hiện thực không có áp bức, bất công, nghèo đói và thất học... cũng như những tệ nạn nảy sinh trong xã hội. Đó là một quá trình lâu dài, và không thể thực hiện được nếu tách rời việc cải tạo xã hội cũ, xây dựng xã hội mới.\n\n- Phân biệt hai mặt chính trị và tư tưởng của tôn giáo trong quá trình giải quyết vấn đề tôn giáo.\n\nTrong xã hội công xã nguyên thủy, tín ngưỡng, tôn giáo chỉ biểu hiện thuần tuý về tư tưởng. Nhưng khi xã hội đã xuất hiện giai cấp thì dấu ấn giai cấp - chính trị ít nhiều đều in rõ trong các tôn giáo. Từ đó, hai mặt chính trị và tư tưởng thường thể hiện và có mối quan hệ với nhau trong vấn đề tôn giáo và bản thân mỗi tôn giáo.\n\nMặt chính trị phản ánh mối quan hệ giữa tiến bộ với phản tiến bộ, phản ánh mâu thuẫn đối kháng về lợi ích kinh tế, chính trị giữa các giai cấp, mâu thuẫn giữa những thế lực lợi dụng tôn giáo chống lại sự nghiệp cách mạng với lợi ích của nhân dân lao động.\n\nMặt tư tưởng biểu hiện sự khác nhau về niềm tin, mức độ tin giữa những người có tín ngưỡng, tôn giáo và những người không theo tôn giáo, cũng như những người có tín ngưỡng, tôn giáo khác nhau, phản ánh mâu thuẫn không mang tính đối kháng.\n\nPhân biệt hai mặt chính trị và tư tưởng trong giải quyết vấn đề tôn giáo thực chất là phân biệt tính chất khác nhau của hai loại mâu thuẫn luôn tồn tại trong bản thân tôn giáo và trong vấn đề tôn giáo. Sự phân biệt này trong thực tế không đơn giản, bởi lẽ, trong đời sống xã hội, hiện tượng nhiều khi phản ánh sai lệch bản chất, mà vấn đề chính trị và tư tưởng trong tôn giáo thường đan xen vào nhau. Mặt khác, trong xã hội có đối kháng giai cấp, tôn giáo thường bị yếu tố chính trị chi phối rất sâu sắc nên khó nhận biết vấn đề chính trị hay tư tưởng thuần túy trong tôn giáo. Việc phân biệt hai mặt này là cần thiết nhằm tránh khuynh hướng cực đoan trong quá trình quản lý, ứng xử những vấn đề liên quan đến tín ngưỡng, tôn giáo.\n\n- Quan điểm lịch sử cụ thể trong giải quyết vấn đề tín ngưỡng, tôn giáo.\n\nTôn giáo không phải là một hiện tượng xã hội bất biến, ngược lại nó luôn luôn vận động và biến đổi không ngừng tuỳ thuộc vào những điều kiện kinh tế - xã hội - lịch sử cụ thể. Mỗi tôn giáo đều có lịch sử hình thành, có quá trình tồn tại và phát triển nhất định. Ở những thời kỳ lịch sử khác nhau, vai trò, tác động của từng tôn giáo đối với đời sống xã hội không giống nhau. Quan điểm, thái độ của các giáo hội, giáo sĩ, giáo dân về những lĩnh vực của đời sống xã hội luôn có sự khác biệt. Vì vậy, cần phải có quan điểm lịch sử cụ thể khi xem xét, đánh giá và ứng xử đối với những vấn đề có liên quan đến tôn giáo và đối với từng tôn giáo cụ thể.',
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
        fullReading: '#### Đặc điểm tôn giáo ở Việt Nam\n\nThứ nhất, Việt Nam là một quốc gia có nhiều tôn giáo.\n\nTheo Báo Nhân dân điện tử, “Tôn trọng, bảo đảm quyền tự do tín ngưỡng của nhân dân”, ngày 22/12/2020: Nước ta hiện nay có $43$ tổ chức thuộc $16$ tôn giáo đã được công nhận và cấp đăng ký hoạt động với khoảng 57.000 chức sắc, 157.000 chức việc và hơn 29.000 cơ sở thờ tự. Các tổ chức tôn giáo có nhiều hình thức tồn tại khác nhau. Có tôn giáo du nhập từ bên ngoài, với những thời điểm, hoàn cảnh khác nhau, như Phật giáo, Công giáo, Tin Lành, Hồi giáo; có tôn giáo nội sinh, như Cao Đài, Hòa Hảo.\n\nThứ hai, tôn giáo ở Việt Nam đa dạng, đan xen, chung sống hòa bình và không có xung đột, chiến tranh tôn giáo.\n\nViệt Nam là nơi giao lưu của nhiều luồng văn hóa thế giới. Các tôn giáo ở Việt Nam có sự đa dạng về nguồn gốc và truyền thống lịch sử. Mỗi tôn giáo ở Việt Nam có quá trình lịch sử tồn tại và phát triển khác nhau nên sự gắn bó với dân tộc cũng khác nhau. Tín đồ của các tôn giáo khác nhau cùng chung sống hòa bình trên một địa bàn, giữa họ có sự tôn trọng niềm tin của nhau và chưa từng xảy ra xung đột, chiến tranh tôn giáo. Thực tế cho thấy, không có một tôn giáo nào du nhập vào Việt Nam mà không mang dấu ấn, không chịu ảnh hưởng của bản sắc văn hóa Việt Nam.\n\nThứ ba, tín đồ các tôn giáo Việt Nam phần lớn là nhân dân lao động, có lòng yêu nước, tinh thần dân tộc.\n\nTín đồ các tôn giáo Việt Nam có thành phần rất đa dạng, chủ yếu là người lao động... Đa số tín đồ các tôn giáo đều có tinh thần yêu nước, chống giặc ngoại xâm, tôn trọng công lý, gắn bó với dân tộc, đi theo Đảng, theo cách mạng, hăng hái tham gia xây dựng và bảo vệ Tổ quốc Việt Nam.\n\nThứ tư, hàng ngũ chức sắc các tôn giáo có vai trò, vị trí quan trọng trong giáo hội, có uy tín, ảnh hưởng với tín đồ.\n\nChức sắc tôn giáo là tín đồ có chức vụ, phẩm sắc trong tôn giáo, họ tự nguyện thực hiện thường xuyên nếp sống riêng theo giáo lý, giáo luật của tôn giáo mà mình tin theo. Về mặt tôn giáo, chức năng của họ là truyền bá, thực hành giáo lý, giáo luật, lễ nghi, quản lý tổ chức của tôn giáo, duy trì, củng cố, phát triển tôn giáo, chuyên chăm lo đến đời sống tâm linh của tín đồ.\n\nTrong giai đoạn hiện nay, hàng ngũ chức sắc các tôn giáo ở Việt Nam luôn chịu sự tác động của tình hình chính trị - xã hội trong và ngoài nước, nhưng nhìn chung xu hướng tiến bộ trong hàng ngũ chức sắc ngày càng phát triển.\n\nThứ năm, các tôn giáo ở Việt Nam đều có quan hệ với các tổ chức, cá nhân tôn giáo ở nước ngoài.\n\nNhìn chung, các tôn giáo ở nước ta không chỉ các tôn giáo ngoại nhập, mà cả các tôn giáo nội sinh đều có quan hệ với các tổ chức, cá nhân tôn giáo ở nước ngoài hoặc các tổ chức tôn giáo quốc tế.\n\nĐặc biệt trong giai đoạn hiện nay, Nhà nước Việt Nam đã thiết lập quan hệ ngoại giao với gần 200 quốc gia và vùng lãnh thổ trên toàn thế giới. Đây chính là điều kiện gián tiếp củng cố và phát sinh mối quan hệ giữa các tôn giáo ở Việt Nam với tôn giáo ở các nước trên thế giới. Vì vậy, việc giải quyết vấn đề tôn giáo ở Việt Nam phải đảm bảo kết hợp giữa mở rộng giao lưu hợp tác quốc tế với việc bảo đảm độc lập, chủ quyền, không để cho kẻ địch lợi dụng dân chủ, nhân quyền, tự do tôn giáo để chống phá, can thiệp vào công việc nội bộ của Nhà nước Việt Nam nhằm thực hiện âm mưu “diễn biến hòa bình” đối với nước ta.',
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
        fullReading: '#### Chính sách của Đảng, Nhà nước Việt Nam đối với tín ngưỡng, tôn giáo hiện nay\n\n- Tín ngưỡng, tôn giáo là nhu cầu tinh thần của một bộ phận nhân dân, đang và sẽ tồn tại cùng dân tộc trong quá trình xây dựng chủ nghĩa xã hội ở nước ta.\n\nĐảng ta khẳng định, tín ngưỡng, tôn giáo sẽ tồn tại lâu dài cùng dân tộc trong quá trình xây dựng chủ nghĩa xã hội. Sự khẳng định đó mang tính khoa học và cách mạng, hoàn toàn khác với cách nhìn nhận chủ quan, tả khuynh khi cho rằng có thể bằng các biện pháp hành chính, hay khi trình độ dân trí cao, đời sống vật chất được bảo đảm là có thể làm cho tín ngưỡng, tôn giáo mất đi; hoặc duy tâm, hữu khuynh khi nhìn nhận tín ngưỡng, tôn giáo là hiện tượng bất biến, độc lập, thoát ly với mọi cơ sở kinh tế - xã hội, thể chế chính trị.\n\nVì vậy, thực hiện nhất quán chính sách tôn trọng và bảo đảm quyền tự do tín ngưỡng, theo hoặc không theo một tín ngưỡng, tôn giáo nào, quyền sinh hoạt tín ngưỡng, tôn giáo bình thường theo đúng pháp luật. Các tôn giáo hoạt động trong khuôn khổ pháp luật, bình đẳng trước pháp luật.\n\n- Đảng, Nhà nước thực hiện nhất quán chính sách đại đoàn kết dân tộc.\n\nĐoàn kết đồng bào theo các tôn giáo khác nhau; đoàn kết đồng bào theo tôn giáo và đồng bào không theo tôn giáo. Nhà nước xã hội chủ nghĩa, một mặt nghiêm cấm mọi hành vi chia rẽ, phân biệt đối xử với công dân vì lý do tín ngưỡng, tôn giáo; mặt khác, thông qua quá trình vận động quần chúng nhân dân tham gia lao động sản xuất, hoạt động xã hội thực tiễn, nâng cao đời sống vật chất, tinh thần, nâng cao trình độ kiến thức... để tăng cường sự đoàn kết vì mục tiêu “dân giàu, nước mạnh, dân chủ, công bằng, văn minh”, để cùng nhau xây dựng và bảo vệ Tổ quốc xã hội chủ nghĩa. Mọi công dân không phân biệt tín ngưỡng, tôn giáo đều có quyền và nghĩa vụ xây dựng, bảo vệ Tổ quốc.\n\nGiữ gìn và phát huy những giá trị tích cực của truyền thống thờ cúng tổ tiên, tôn vinh những người có công với Tổ quốc và nhân dân. Đồng thời, nghiêm cấm lợi dụng tín ngưỡng, tôn giáo để hoạt động mê tín dị đoan, hoạt động trái pháp luật và chính sách của Nhà nước, kích động chia rẽ nhân dân, chia rẽ các dân tộc, gây rối, xâm phạm an ninh quốc gia.\n\n- Nội dung cốt lõi của công tác tôn giáo là công tác vận động quần chúng.\n\nCông tác vận động quần chúng các tôn giáo nhằm động viên đồng bào nêu cao tinh thần yêu nước, ý thức bảo vệ độc lập và thống nhất đất nước thông qua việc thực hiện tốt các chính sách kinh tế - xã hội, an ninh, quốc phòng, bảo đảm lợi ích vật chất và tinh thần của nhân dân nói chung, trong đó có đồng bào tôn giáo.\n\nĐẩy mạnh phát triển kinh tế, xã hội, văn hóa vùng đồng bào theo các tôn giáo, nhằm nâng cao trình độ, đời sống mọi mặt cho đồng bào, làm cho quần chúng nhân dân nhận thức đầy đủ, đúng đắn đường lối, chính sách của Đảng, pháp luật của Nhà nước, tích cực, nghiêm chỉnh thực hiện đường lối, chính sách, pháp luật, trong đó có chính sách, pháp luật về tín ngưỡng, tôn giáo.',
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
        fullReading: '- Công tác tôn giáo là trách nhiệm của cả hệ thống chính trị.\n\nCông tác tôn giáo có liên quan đến nhiều lĩnh vực của đời sống xã hội, các cấp, các ngành, các địa bàn, liên quan đến chính sách đối nội và đối ngoại của Đảng, Nhà nước. Công tác tôn giáo không chỉ liên quan đến quần chúng tín đồ, chức sắc các tôn giáo, mà còn gắn liền với công tác đấu tranh, với âm mưu, hoạt động lợi dụng tôn giáo gây phương hại đến lợi ích Tổ quốc, dân tộc. Làm tốt công tác tôn giáo là trách nhiệm của toàn bộ hệ thống chính trị, bao gồm hệ thống tổ chức đảng, chính quyền, Mặt trận Tổ quốc, đoàn thể chính trị do Đảng lãnh đạo. Cần củng cố và kiện toàn tổ chức bộ máy và đội ngũ cán bộ chuyên trách làm công tác tôn giáo các cấp. Tăng cường công tác quản lý nhà nước đối với các tôn giáo và đấu tranh với hoạt động lợi dụng tôn giáo gây phương hại đến lợi ích Tổ quốc và dân tộc.\n\n- Vấn đề theo đạo và truyền đạo. Mọi tín đồ đều có quyền tự do hành đạo tại gia đình và cơ sở thờ tự hợp pháp theo quy định của pháp luật. Các tổ chức tôn giáo được Nhà nước thừa nhận được hoạt động theo pháp luật và được pháp luật bảo hộ. Việc theo đạo, truyền đạo cũng như mọi hoạt động tôn giáo khác đều phải tuân thủ Hiến pháp và pháp luật; không được lợi dụng tôn giáo để tuyên truyền tà đạo, hoạt động mê tín dị đoan, không được ép buộc người dân theo đạo. Nghiêm cấm các tổ chức truyền đạo, người truyền đạo và các cách thức truyền đạo trái phép, vi phạm các quy định của Hiến pháp và pháp luật.',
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
        id: 'q8-c3-chinh-sach-1-3',
        kind: 'content',
        description:
          'Trình bày 3 điểm đầu chính sách tôn giáo VN: tồn tại lâu dài & bình đẳng pháp luật, đại đoàn kết toàn dân tộc (chống mê tín/chia rẽ), và công tác vận động quần chúng là cốt lõi',
        blockIds: ['q8-b3'],
        partialUnits: 75,
        metUnits: 150,
      },
      {
        id: 'q8-c3b-chinh-sach-4-5',
        kind: 'content',
        description:
          'Nêu 2 điểm còn lại của chính sách tôn giáo: trách nhiệm của cả hệ thống chính trị và phân biệt theo đạo hợp pháp với truyền đạo trái phép, ép buộc',
        blockIds: ['q8-b4'],
        partialUnits: 75,
        metUnits: 150,
      },
      {
        id: 'q8-b1-dien-dat',
        kind: 'expression',
        description: 'Phân tách chuẩn xác 4 nguyên tắc Mác - Lênin, nhất là 2 mặt chính trị và tư tưởng',
        blockIds: ['q8-b1'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q8-b2-dien-dat',
        kind: 'expression',
        description: 'Trình bày mạch lạc 5 đặc điểm tôn giáo Việt Nam (đa tôn giáo, hòa bình, yêu nước, chức sắc, quốc tế)',
        blockIds: ['q8-b2'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q8-b3-dien-dat',
        kind: 'expression',
        description: 'Phân biệt rõ tôn giáo với mê tín dị đoan và nhấn mạnh vận động quần chúng, không cấm đoán hành chính',
        blockIds: ['q8-b3'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q8-b4-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt chặt chẽ cơ chế trách nhiệm hệ thống chính trị và nguyên tắc tuân thủ pháp luật khi truyền đạo',
        blockIds: ['q8-b4'],
        partialUnits: 12,
        metUnits: 25,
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
    rubricVersion: 'phi1002-q09-v2',
    blocks: [
      {
        id: 'q9-b1',
        role: 'conditions',
        label: '1. Cơ sở kinh tế - xã hội xây dựng gia đình mới',
        reading:
          'Cơ sở kinh tế - xã hội là sự phát triển của lực lượng sản xuất và quan hệ sản xuất mới XHCN với cốt lõi là chế độ sở hữu xã hội chủ nghĩa về tư liệu sản xuất từng bước thay thế sở hữu tư nhân. Xóa bỏ tư hữu về TLSX là xóa nguồn gốc của sự thống trị nam giới, áp bức và bất bình đẳng giữa vợ và chồng trong gia đình; biến lao động tư nhân trong gia đình thành lao động xã hội trực tiếp để phụ nữ được giải phóng; đồng thời đặt cơ sở cho hôn nhân tự nguyện dựa trên tình yêu thay vì tính toán kinh tế hay địa vị.',
        fullReading: '#### Cơ sở xây dựng gia đình dựa trên 3 loại:\n\nCơ sở kinh tế - xã hội\n\nCơ sở kinh tế - xã hội để xây dựng gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội là sự phát triển của lực lượng sản xuất và tương ứng trình độ của lực lượng sản xuất là quan hệ sản xuất mới, xã hội chủ nghĩa. Cốt lõi của quan hệ sản xuất mới ấy là chế độ sở hữu xã hội chủ nghĩa đối với tư liệu sản xuất từng bước hình thành và củng cố thay thế chế độ sở hữu tư nhân về tư liệu sản xuất. Nguồn gốc của sự áp bức, bóc lột và bất bình đẳng trong xã hội và gia đình dần dần bị xóa bỏ, tạo cơ sở kinh tế cho việc xây dựng quan hệ bình đẳng trong gia đình và giải phóng phụ nữ trong xã hội.\n\nXóa bỏ chế độ tư hữu về tư liệu sản xuất là xóa bỏ nguồn gốc gây nên tình trạng thống trị của người đàn ông trong gia đình, sự bất bình đẳng giữa nam và nữ, giữa vợ và chồng, sự nô dịch đối với phụ nữ. Xóa bỏ chế độ tư hữu về tư liệu sản xuất đồng thời cũng là cơ sở để biến lao động tư nhân trong gia đình thành lao động xã hội trực tiếp, người phụ nữ dù tham gia lao động xã hội hay tham gia lao động gia đình thì lao động của họ đóng góp cho sự vận động và phát triển, tiến bộ của xã hội. Xóa bỏ chế độ tư hữu về tư liệu sản xuất cũng là cơ sở làm cho hôn nhân được thực hiện dựa trên cơ sở tình yêu chứ không phải vì lý do kinh tế, địa vị xã hội hay một sự tính toán nào khác.',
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
        fullReading: 'Cơ sở chính trị - xã hội\n\nCơ sở chính trị để xây dựng gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội là việc thiết lập chính quyền nhà nước của giai cấp công nhân và nhân dân lao động, nhà nước xã hội chủ nghĩa. Trong đó, lần đầu tiên trong lịch sử, nhân dân lao động được thực hiện quyền lực của mình không có sự phân biệt giữa nam và nữ. Nhà nước cũng chính là công cụ xóa bỏ những luật lệ cũ kỹ, lạc hậu đè nặng lên vai người phụ nữ, đồng thời thực hiện việc giải phóng phụ nữ và bảo vệ hạnh phúc gia đình.\n\nNhà nước xã hội chủ nghĩa với tính cách là cơ sở của việc xây dựng gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội, thể hiện rõ nét nhất ở vai trò của hệ thống pháp luật, trong đó có Luật hôn nhân và gia đình cùng với hệ thống chính sách xã hội đảm bảo lợi ích của công dân, các thành viên trong gia đình, đảm bảo sự bình đẳng giới, chính sách dân số, việc làm, y tế, bảo hiểm xã hội... Hệ thống pháp luật và chính sách xã hội đó vừa định hướng, vừa thúc đẩy quá trình hình thành gia đình mới trong thời kỳ quá độ đi lên chủ nghĩa xã hội.\n\nCơ sở văn hóa\n\nTrong thời kỳ quá độ lên chủ nghĩa xã hội, cùng với những biến đổi căn bản trong đời sống chính trị, kinh tế, thì đời sống văn hóa, tinh thần cũng không ngừng biến đổi. Những giá trị văn hóa được xây dựng trên nền tảng hệ tư tưởng chính trị của giai cấp công nhân từng bước hình thành và dần dần giữ vai trò chi phối nền tảng văn hóa, tinh thần của xã hội, đồng thời những yếu tố văn hóa, phong tục tập quán, lối sống lạc hậu do xã hội cũ để lại từng bước bị loại bỏ.\n\nSự phát triển hệ thống giáo dục, đào tạo, khoa học và công nghệ góp phần nâng cao trình độ dân trí, kiến thức khoa học và công nghệ của xã hội, đồng thời cũng cung cấp cho các thành viên trong gia đình kiến thức, nhận thức mới, làm nền tảng cho sự hình thành những giá trị, chuẩn mực mới, điều chỉnh các mối quan hệ gia đình trong quá trình xây dựng chủ nghĩa xã hội.\n\nThiếu đi cơ sở văn hóa, hoặc cơ sở văn hóa không đi liền với cơ sở kinh tế, chính trị, thì việc xây dựng gia đình sẽ lệch lạc, không đạt hiệu quả cao.',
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
        fullReading: '#### Sự biến đổi của gia đình Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội\n\nGia đình Việt Nam ngày nay có thể được coi là “gia đình quá độ” trong bước chuyển biến từ xã hội nông nghiệp cổ truyền sang xã hội công nghiệp hiện đại. Trong quá trình này, sự giải thể của cấu trúc gia đình truyền thống và sự hình thành hình thái mới là một tất yếu. Gia đình đơn (còn gọi là gia đình hạt nhân) đang trở nên rất phổ biến ở các đô thị và cả ở nông thôn - thay thế cho kiểu gia đình truyền thống từng giữ vai trò chủ đạo trước đây.\n\nQuy mô gia đình ngày nay tồn tại xu hướng thu nhỏ hơn so với trước kia, số thành viên trong gia đình trở nên ít đi. Gia đình Việt Nam hiện đại chỉ có hai thế hệ cùng sống chung: cha mẹ - con cái, số con trong gia đình cũng không nhiều như trước, cá biệt còn có số ít gia đình đơn thân, nhưng phổ biến nhất vẫn là loại hình gia đình hạt nhân quy mô nhỏ.',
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
        fullReading: 'Quy mô gia đình Việt Nam ngày càng thu nhỏ, đáp ứng những nhu cầu và đỉều kiện của thời đại mới đặt ra. Sự bình đẳng nam - nữ được đề cao hơn, cuộc sống riêng tư của con người được tôn trọng hơn, tránh được những mâu thuẫn trong đời sống của gia đình truyền thống. Sự biến đổi của gia đình cho thấy chính nó đang làm chức năng tích cực, thay đổi chính bản thân gia đình và cũng là thay đổi hệ thống xã hội, làm cho xã hội trở nên thích nghi và phù hợp hơn với tình hình mới, thời đại mới.\n\nQuá trình biến đổi đó cũng gây ra những phản chức năng như tạo ra sự ngăn cách không gian giữa các thành viên trong gia đình, tạo khó khăn, trở lực trong việc gìn giữ tình cảm cũng như các giá trị văn hóa truyền thống của gia đình. Xã hội ngày càng phát triển, mỗi người đều bị cuốn theo công việc của riêng mình với mục đích kiếm thêm thu nhập, thời gian dành cho gia đình cũng vì vậy mà ngày càng ít đi. Con người dường như rơi vào vòng xoáy của đồng tiền và vị thế xã hội mà vô tình đánh mất đi tình cảm gia đình. Các thành viên ít quan tâm, lo lắng và ít giao tiếp với nhau hơn, mối quan hệ gia đình vì thế mà trở nên rời rạc, lỏng lẻo...',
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
        id: 'q9-b1-dien-dat',
        kind: 'expression',
        description: 'Diễn đạt rõ logic từ xóa tư hữu TLSX đến giải phóng phụ nữ và hôn nhân tự nguyện',
        blockIds: ['q9-b1'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q9-b2-dien-dat',
        kind: 'expression',
        description: 'Tách bạch hợp lý cơ sở chính trị - xã hội (pháp luật, chính sách) và cơ sở văn hóa (chuẩn mực mới)',
        blockIds: ['q9-b2'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q9-b3-dien-dat',
        kind: 'expression',
        description: 'Trình bày mạch lạc bước chuyển sang "gia đình quá độ" hạt nhân 2 thế hệ ở đô thị và nông thôn',
        blockIds: ['q9-b3'],
        partialUnits: 12,
        metUnits: 25,
      },
      {
        id: 'q9-b4-dien-dat',
        kind: 'expression',
        description: 'Phân tích cân đối hai mặt tích cực và phản chức năng của biến đổi quy mô gia đình',
        blockIds: ['q9-b4'],
        partialUnits: 12,
        metUnits: 25,
      },
    ],
  },
];

export function findCnxhkhQuestionById(questionId: string): EssayQuestion | undefined {
  return CNXHKH_QUESTIONS.find((q) => q.id === questionId);
}
