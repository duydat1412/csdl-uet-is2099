import type { RubricLevel } from '../../domain/essay/types';

export interface EssayGradingFixture {
  questionId: string;
  variant: 'adequate_paraphrase' | 'keyword_reversed_or_shallow' | 'missing_half';
  answer: string;
  expectedLevels: Record<string, RubricLevel>;
}

export const CNXHKH_GRADING_FIXTURES: readonly EssayGradingFixture[] = [
  // Q1
  {
    questionId: 'cnxhkh-q01',
    variant: 'adequate_paraphrase',
    answer:
      'Về tổng quát, công nhân thông qua đảng tiên phong lãnh đạo nhân dân xóa bóc lột tư bản để dựng xã hội cộng sản. Mặt kinh tế họ đại diện quan hệ sản xuất mới, không giữ lợi ích tư hữu riêng, đẩy mạnh công nghiệp hóa tăng năng suất và làm nòng cốt mở đường cho lực lượng sản xuất phát triển. Mặt chính trị - xã hội là làm cách mạng giành chính quyền, dựng nhà nước kiểu mới và dân chủ XHCN; mặt văn hóa là xây dựng hệ tư tưởng Mác - Lênin cùng đạo đức con người mới. Điều kiện khách quan xuất phát từ địa vị kinh tế gắn với đại công nghiệp hiện đại và địa vị chính trị vô sản không có TLSX nên đối lập tư sản nhưng có kỷ luật tổ chức cao. Nhân tố chủ quan gồm sự lớn mạnh số lượng và chất lượng công nhân, Đảng Cộng sản giữ vai trò quyết định nhất cùng liên minh công - nông - lao động.',
    expectedLevels: {
      'q1-c1-tong-quat-kinh-te': 'met',
      'q1-c2-chinh-tri-van-hoa': 'met',
      'q1-c3-dieu-kien-khach-quan': 'met',
      'q1-c4-nhan-to-chu-quan': 'met',
      'q1-b1-dien-dat': 'met',
      'q1-b2-dien-dat': 'met',
      'q1-b3-dien-dat': 'met',
      'q1-b4-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q01',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Giai cấp công nhân có sứ mệnh lịch sử vì họ là giai cấp sở hữu nhiều tư liệu sản xuất tư nhân nhất trong chủ nghĩa tư bản nên tự đứng ra điều hành kinh tế. Chỉ có phong trào công nhân tự phát là đủ, không cần đến vai trò lãnh đạo của Đảng Cộng sản hay liên minh với nông dân.',
    expectedLevels: {
      'q1-c1-tong-quat-kinh-te': 'missing',
      'q1-c2-chinh-tri-van-hoa': 'missing',
      'q1-c3-dieu-kien-khach-quan': 'missing',
      'q1-c4-nhan-to-chu-quan': 'missing',
      'q1-b1-dien-dat': 'partial',
      'q1-b2-dien-dat': 'partial',
      'q1-b3-dien-dat': 'missing',
      'q1-b4-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q01',
    variant: 'missing_half',
    answer:
      'Sứ mệnh lịch sử của giai cấp công nhân thể hiện ở việc xóa bỏ chế độ bóc lột thông qua đảng tiền phong. Về kinh tế, công nhân đại biểu cho quan hệ sản xuất mới không có tư hữu, thúc đẩy công nghiệp hóa và giải phóng lực lượng sản xuất. Về chính trị - xã hội, họ lật đổ giai cấp thống trị, thiết lập nhà nước kiểu mới thực thi dân chủ cho đa số. Về văn hóa - tư tưởng, công nhân truyền bá chủ nghĩa Mác - Lênin và xây dựng con người mới XHCN.',
    expectedLevels: {
      'q1-c1-tong-quat-kinh-te': 'met',
      'q1-c2-chinh-tri-van-hoa': 'met',
      'q1-c3-dieu-kien-khach-quan': 'missing',
      'q1-c4-nhan-to-chu-quan': 'missing',
      'q1-b1-dien-dat': 'partial',
      'q1-b2-dien-dat': 'partial',
      'q1-b3-dien-dat': 'missing',
      'q1-b4-dien-dat': 'missing',
    },
  },
  // Q2
  {
    questionId: 'cnxhkh-q02',
    variant: 'adequate_paraphrase',
    answer:
      'Công nhân Việt Nam hình thành từ đầu thế kỷ XX trước cả giai cấp tư sản trong nước thuộc địa nửa phong kiến, sớm giác ngộ chính trị, trung thành với Đảng và gắn chặt lợi ích với toàn dân tộc. Hiện nay đội ngũ này tăng nhanh quy mô và trình độ, đa dạng ngành nghề với khu vực nhà nước là nòng cốt, nổi bật là công nhân tri thức và công nhân trẻ trước CMCN 4.0, đòi hỏi coi trọng chỉnh đốn Đảng. Về sứ mệnh hiện nay: mặt kinh tế là lực lượng xung kích trong công nghiệp hóa hiện đại hóa gắn kinh tế thị trường định hướng XHCN và liên minh công - nông - trí thức; mặt chính trị là giữ vững bản chất công nhân của Đảng và chống tự diễn biến, tự chuyển hóa; mặt văn hóa là xây dựng tác phong công nghiệp, bảo vệ nền tảng Mác - Lênin, tư tưởng Hồ Chí Minh và nối sức mạnh dân tộc với thời đại.',
    expectedLevels: {
      'q2-c1-dac-diem-lich-su': 'met',
      'q2-c2-bien-doi-hien-nay': 'met',
      'q2-c3-su-menh-kt-ct': 'met',
      'q2-c4-su-menh-vh-tt': 'met',
      'q2-b1-dien-dat': 'met',
      'q2-b2-dien-dat': 'met',
      'q2-b3-dien-dat': 'met',
      'q2-b4-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q02',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Giai cấp công nhân Việt Nam ra đời sau giai cấp tư sản bản địa rất lâu và luôn tách rời phong trào yêu nước dân tộc. Hiện nay công nhân khu vực nhà nước không còn vai trò chủ đạo, và nhiệm vụ văn hóa tư tưởng chỉ là giải trí thuần túy không liên quan chỉnh đốn Đảng hay Mác - Lênin.',
    expectedLevels: {
      'q2-c1-dac-diem-lich-su': 'missing',
      'q2-c2-bien-doi-hien-nay': 'missing',
      'q2-c3-su-menh-kt-ct': 'missing',
      'q2-c4-su-menh-vh-tt': 'missing',
      'q2-b1-dien-dat': 'partial',
      'q2-b2-dien-dat': 'partial',
      'q2-b3-dien-dat': 'missing',
      'q2-b4-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q02',
    variant: 'missing_half',
    answer:
      'Giai cấp công nhân Việt Nam ra đời sớm đầu thế kỷ XX trước giai cấp tư sản trong hoàn cảnh thuộc địa nửa phong kiến, giàu tinh thần cách mạng và gắn bó chặt chẽ với nông dân, dân tộc. Ngày nay công nhân tăng nhanh cả về số lượng lẫn chất lượng, xuất hiện nhiều công nhân tri thức, đa dạng thành phần nhưng khu vực nhà nước vẫn giữ vai trò trụ cột.',
    expectedLevels: {
      'q2-c1-dac-diem-lich-su': 'met',
      'q2-c2-bien-doi-hien-nay': 'met',
      'q2-c3-su-menh-kt-ct': 'missing',
      'q2-c4-su-menh-vh-tt': 'missing',
      'q2-b1-dien-dat': 'partial',
      'q2-b2-dien-dat': 'partial',
      'q2-b3-dien-dat': 'missing',
      'q2-b4-dien-dat': 'missing',
    },
  },
  // Q3
  {
    questionId: 'cnxhkh-q03',
    variant: 'adequate_paraphrase',
    answer:
      'Xã hội cộng sản có chất lượng mới hoàn toàn không còn bóc lột nên chuyển từ CNTB lên CNXH tất yếu cần bước đệm quá độ để cải tạo xã hội cũ. Lý luận phân biệt quá độ trực tiếp từ nước tư bản phát triển và quá độ gián tiếp ở nước chưa qua tư bản; thời đại toàn cầu hóa cho phép nước lạc hậu rút ngắn bước đi. Đặc điểm chung là sự đan xen cũ - mới: kinh tế nhiều thành phần, chính trị tăng cường chuyên chính vô sản chủ yếu bằng xây dựng hòa bình, tư tưởng văn hóa vừa có vô sản vừa còn tàn dư tư sản, xã hội nhiều tầng lớp cùng hợp tác đấu tranh và phân phối theo lao động. Việt Nam đi lên từ thuộc địa nửa phong kiến, hậu chiến nhưng đón thời cơ KH-CN. Theo Đại hội IX, bỏ qua chế độ TBCN nghĩa là không để QHSX và KTTT tư bản giữ vị trí thống trị, song vẫn kế thừa thành tựu khoa học công nghệ và quản lý của nhân loại để phát triển nhanh LLSX qua tiến trình lâu dài nhiều chặng.',
    expectedLevels: {
      'q3-c1-tinh-tat-yeu': 'met',
      'q3-c2-dac-diem-chung': 'met',
      'q3-c3-dac-diem-vn': 'met',
      'q3-c4-thuc-chat-bo-qua': 'met',
      'q3-b1-dien-dat': 'met',
      'q3-b2-dien-dat': 'met',
      'q3-b3-dien-dat': 'met',
      'q3-b4-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q03',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Việt Nam trải qua thời kỳ quá độ trực tiếp từ chủ nghĩa tư bản phát triển cao. Bỏ qua chế độ tư bản chủ nghĩa nghĩa là cự tuyệt hoàn toàn mọi thành tựu khoa học công nghệ và kinh nghiệm quản lý của nhân loại dưới chủ nghĩa tư bản.',
    expectedLevels: {
      'q3-c1-tinh-tat-yeu': 'missing',
      'q3-c2-dac-diem-chung': 'missing',
      'q3-c3-dac-diem-vn': 'missing',
      'q3-c4-thuc-chat-bo-qua': 'missing',
      'q3-b1-dien-dat': 'partial',
      'q3-b2-dien-dat': 'partial',
      'q3-b3-dien-dat': 'missing',
      'q3-b4-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q03',
    variant: 'missing_half',
    answer:
      'Thời kỳ quá độ lên CNXH là tất yếu vì cần thời gian cải tạo xã hội cũ và xây dựng nền móng chế độ mới; có hai dạng là quá độ trực tiếp và quá độ gián tiếp. Về đặc điểm chung, thời kỳ này tồn tại nền kinh tế nhiều thành phần, chuyên chính vô sản về chính trị, đan xen nhiều luồng tư tưởng - văn hóa và cơ cấu xã hội nhiều giai tầng vừa hợp tác vừa đấu tranh.',
    expectedLevels: {
      'q3-c1-tinh-tat-yeu': 'met',
      'q3-c2-dac-diem-chung': 'met',
      'q3-c3-dac-diem-vn': 'missing',
      'q3-c4-thuc-chat-bo-qua': 'missing',
      'q3-b1-dien-dat': 'partial',
      'q3-b2-dien-dat': 'partial',
      'q3-b3-dien-dat': 'missing',
      'q3-b4-dien-dat': 'missing',
    },
  },
  // Q4
  {
    questionId: 'cnxhkh-q04',
    variant: 'adequate_paraphrase',
    answer:
      'Mác - Lênin chỉ ra sáu nét đặc trưng bản chất của CNXH: giải phóng triệt để giai cấp, dân tộc, xã hội và con người; kinh tế phát triển cao dựa trên LLSX hiện đại và công hữu TLSX chủ yếu; nhân dân lao động làm chủ; nhà nước kiểu mới bản chất công nhân; văn hóa cao kết hợp truyền thống dân tộc với tinh hoa thế giới; bình đẳng đoàn kết dân tộc và hữu nghị quốc tế. Vận dụng tại Việt Nam, Đảng chọn quá độ bỏ qua thống trị QHSX/KTTT tư bản, đồng thời xác định mô hình Cương lĩnh 2011 với 8 đặc trưng xoay quanh mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh, kinh tế LLSX hiện đại với QHSX tiến bộ phù hợp, Nhà nước pháp quyền XHCN do Đảng lãnh đạo. Đảng đề ra 8 phương hướng lớn (CNH-HĐH gắn kinh tế tri thức, KTTT định hướng XHCN, văn hóa, QP-AN, đối ngoại, dân chủ, nhà nước, xây dựng Đảng) và giải quyết các mối quan hệ lớn, hướng tới mốc 2025 vượt thu nhập trung bình thấp, 2030 đạt thu nhập trung bình cao và 2045 thành nước phát triển thu nhập cao.',
    expectedLevels: {
      'q4-c1-dac-trung-mln': 'met',
      'q4-c2-tam-dac-trung-vn': 'met',
      'q4-c3-phuong-huong': 'met',
      'q4-c4-muc-tieu-2045': 'met',
      'q4-b1-dien-dat': 'met',
      'q4-b2-dien-dat': 'met',
      'q4-b3-dien-dat': 'met',
      'q4-b4-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q04',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Chủ nghĩa xã hội dựa trên chế độ tư hữu tư liệu sản xuất và đề cao chủ nghĩa dân tộc cực đoan. Việt Nam đặt mục tiêu đến năm 2030 trở thành nước phát triển thu nhập cao và không cần xây dựng Nhà nước pháp quyền XHCN.',
    expectedLevels: {
      'q4-c1-dac-trung-mln': 'missing',
      'q4-c2-tam-dac-trung-vn': 'missing',
      'q4-c3-phuong-huong': 'missing',
      'q4-c4-muc-tieu-2045': 'missing',
      'q4-b1-dien-dat': 'partial',
      'q4-b2-dien-dat': 'partial',
      'q4-b3-dien-dat': 'missing',
      'q4-b4-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q04',
    variant: 'missing_half',
    answer:
      'Theo chủ nghĩa Mác - Lênin, CNXH có 6 đặc trưng cơ bản: giải phóng con người và xã hội toàn diện; kinh tế dựa trên LLSX hiện đại và công hữu TLSX chủ yếu; nhân dân lao động làm chủ; thiết lập nhà nước kiểu mới mang bản chất GCCN; xây dựng văn hóa phát triển cao; bảo đảm bình đẳng đoàn kết dân tộc và hợp tác hữu nghị quốc tế.',
    expectedLevels: {
      'q4-c1-dac-trung-mln': 'met',
      'q4-c2-tam-dac-trung-vn': 'missing',
      'q4-c3-phuong-huong': 'missing',
      'q4-c4-muc-tieu-2045': 'missing',
      'q4-b1-dien-dat': 'partial',
      'q4-b2-dien-dat': 'partial',
      'q4-b3-dien-dat': 'missing',
      'q4-b4-dien-dat': 'missing',
    },
  },
  // Q5
  {
    questionId: 'cnxhkh-q05',
    variant: 'adequate_paraphrase',
    answer:
      'Nền dân chủ XHCN thể hiện ba phương diện bản chất: Thứ nhất, bản chất chính trị đặt dưới sự lãnh đạo duy nhất của Đảng Cộng sản (tính nhất nguyên), bảo đảm mọi quyền lực thuộc về nhân dân, kết hợp bản chất công nhân với tính nhân dân và dân tộc sâu sắc, khác hẳn dân chủ tư sản đa nguyên. Thứ hai, bản chất kinh tế dựa trên công hữu TLSX chủ yếu, lấy lợi ích người lao động làm động lực và phân phối theo kết quả lao động. Thứ ba, bản chất tư tưởng - văn hóa - xã hội lấy Mác - Lênin làm chủ đạo, kế thừa tinh hoa dân tộc và nhân loại; điều kiện tiên quyết là Đảng lãnh đạo để thực thi dân chủ qua Nhà nước pháp quyền. Tại Việt Nam, Nhà nước pháp quyền XHCN có sáu đặc điểm: của dân, do dân, vì dân; tổ chức theo Hiến pháp và pháp luật; quyền lực thống nhất có phân công, phối hợp, kiểm soát giữa lập pháp - hành pháp - tư pháp; Đảng lãnh đạo theo Điều 4 Hiến pháp 2013 và dân giám sát ("Dân biết, dân bàn, dân làm, dân kiểm tra"); tôn trọng quyền con người làm trung tâm; vận hành theo nguyên tắc tập trung dân chủ, thống nhất chỉ đạo từ Trung ương.',
    expectedLevels: {
      'q5-c1-chinh-tri': 'met',
      'q5-c2-kinh-te': 'met',
      'q5-c3-tu-tuong-van-hoa': 'met',
      'q5-c4-nn-nen-tang': 'met',
      'q5-c5-nn-cot-loi': 'met',
      'q5-b1-dien-dat': 'met',
      'q5-b2-dien-dat': 'met',
      'q5-b3-dien-dat': 'met',
      'q5-b4-dien-dat': 'met',
      'q5-b5-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q05',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Nền dân chủ XHCN vận hành theo cơ chế đa nguyên, đa đảng đối lập giống dân chủ tư sản và dựa trên sở hữu tư nhân TLSX. Nhà nước pháp quyền XHCN Việt Nam áp dụng tam quyền phân lập tách rời đối lập giữa ba quyền và không đặt dưới sự lãnh đạo của Đảng Cộng sản.',
    expectedLevels: {
      'q5-c1-chinh-tri': 'missing',
      'q5-c2-kinh-te': 'missing',
      'q5-c3-tu-tuong-van-hoa': 'missing',
      'q5-c4-nn-nen-tang': 'missing',
      'q5-c5-nn-cot-loi': 'missing',
      'q5-b1-dien-dat': 'partial',
      'q5-b2-dien-dat': 'partial',
      'q5-b3-dien-dat': 'partial',
      'q5-b4-dien-dat': 'missing',
      'q5-b5-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q05',
    variant: 'missing_half',
    answer:
      'Dân chủ XHCN mang bản chất chính trị nhất nguyên dưới sự lãnh đạo duy nhất của Đảng Cộng sản nhằm bảo đảm quyền lực của nhân dân, khác về chất với dân chủ tư sản. Về kinh tế, nó dựa trên chế độ công hữu TLSX chủ yếu và phân phối theo lao động. Về văn hóa tư tưởng, hệ tư tưởng Mác - Lênin giữ vai trò chủ đạo kết hợp tinh hoa dân tộc và nhân loại, lấy sự lãnh đạo của Đảng làm điều kiện tiên quyết.',
    expectedLevels: {
      'q5-c1-chinh-tri': 'met',
      'q5-c2-kinh-te': 'met',
      'q5-c3-tu-tuong-van-hoa': 'met',
      'q5-c4-nn-nen-tang': 'missing',
      'q5-c5-nn-cot-loi': 'missing',
      'q5-b1-dien-dat': 'partial',
      'q5-b2-dien-dat': 'partial',
      'q5-b3-dien-dat': 'partial',
      'q5-b4-dien-dat': 'missing',
      'q5-b5-dien-dat': 'missing',
    },
  },
  // Q6
  {
    questionId: 'cnxhkh-q06',
    variant: 'adequate_paraphrase',
    answer:
      'Mác, Ăngghen và Lênin xác định liên minh công - nông và lao động khác là nguyên tắc bảo đảm thắng lợi từ giành chính quyền tới xây dựng CNXH. Xét góc độ chính trị - xã hội, tập hợp lực lượng tạo sức mạnh tổng hợp dưới sự lãnh đạo của Đảng giúp củng cố chế độ XHCN (nhất là với đội ngũ trí thức). Xét góc độ kinh tế, đây là nhân tố quyết định nhất khi xây dựng chế độ mới nhằm phục vụ CNH-HĐH, nối kết công nghiệp - nông nghiệp - dịch vụ - KHCN và điều hòa lợi ích thiết thân giữa các chủ thể. Tại Việt Nam, liên minh triển khai trên ba mặt: kinh tế là cốt lõi quyết định nhất thông qua hợp tác công - nông - trí thức gắn doanh nhân, quy hoạch cơ cấu hợp lý và chuyển giao công nghệ cao; chính trị giữ vững lập trường công nhân, vai trò lãnh đạo của Đảng, phát huy dân chủ và chống diễn biến hòa bình; văn hóa - xã hội gắn tăng trưởng kinh tế với xây dựng con người, nâng dân trí, xóa đói giảm nghèo và bảo đảm an sinh.',
    expectedLevels: {
      'q6-c1-tat-yeu-ct-xh': 'met',
      'q6-c2-tat-yeu-kinh-te': 'met',
      'q6-c3-noi-dung-kinh-te-vn': 'met',
      'q6-c4-noi-dung-ct-vh-vn': 'met',
      'q6-b1-dien-dat': 'met',
      'q6-b2-dien-dat': 'met',
      'q6-b3-dien-dat': 'met',
      'q6-b4-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q06',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Liên minh công - nông chỉ là sách lược tạm thời lúc khởi nghĩa giành chính quyền, đến khi xây dựng kinh tế thì không cần nữa vì công nghiệp tự đứng độc lập hoàn toàn tách khỏi nông nghiệp và trí thức.',
    expectedLevels: {
      'q6-c1-tat-yeu-ct-xh': 'missing',
      'q6-c2-tat-yeu-kinh-te': 'missing',
      'q6-c3-noi-dung-kinh-te-vn': 'missing',
      'q6-c4-noi-dung-ct-vh-vn': 'missing',
      'q6-b1-dien-dat': 'partial',
      'q6-b2-dien-dat': 'partial',
      'q6-b3-dien-dat': 'missing',
      'q6-b4-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q06',
    variant: 'missing_half',
    answer:
      'Theo lý luận Mác - Lênin, liên minh giữa công nhân, nông dân và tầng lớp lao động là vấn đề nguyên tắc để tập hợp lực lượng chính trị và tạo sức mạnh tổng hợp bảo vệ chế độ mới. Dưới góc độ kinh tế, sự chuyển dịch sang CNH-HĐH buộc công nghiệp, nông nghiệp, dịch vụ và KH-CN phải liên kết chặt chẽ vì lợi ích chung, xem đây là nhân tố quyết định nhất.',
    expectedLevels: {
      'q6-c1-tat-yeu-ct-xh': 'met',
      'q6-c2-tat-yeu-kinh-te': 'met',
      'q6-c3-noi-dung-kinh-te-vn': 'missing',
      'q6-c4-noi-dung-ct-vh-vn': 'missing',
      'q6-b1-dien-dat': 'partial',
      'q6-b2-dien-dat': 'partial',
      'q6-b3-dien-dat': 'missing',
      'q6-b4-dien-dat': 'missing',
    },
  },
  // Q7
  {
    questionId: 'cnxhkh-q07',
    variant: 'adequate_paraphrase',
    answer:
      'Cương lĩnh dân tộc của V.I. Lênin khẳng định ba trụ cột: các dân tộc hoàn toàn bình đẳng về quyền và nghĩa vụ cả pháp lý lẫn thực tế trên nền tảng xóa áp bức giai cấp; các dân tộc có quyền tự quyết vận mệnh (tách lập hoặc tự nguyện liên hiệp trên lập trường công nhân, phản đối lợi dụng ly khai); và liên hiệp công nhân tất cả các dân tộc làm sợi dây kết nối yêu nước với quốc tế chân chính. Ở Việt Nam, 54 dân tộc có sáu đặc trưng: chênh lệch lớn về quy mô dân số; cư trú xen kẽ không có lãnh thổ tộc người riêng; dân tộc thiểu số ít người hơn nhưng sống trên 3/4 diện tích địa bàn chiến lược biên giới và hải đảo; trình độ phát triển không đều; truyền thống đoàn kết gắn bó lâu đời; và bản sắc văn hóa đa dạng thống nhất. Chính sách dân tộc của Nhà nước bao trùm 5 lĩnh vực: chính trị bình đẳng đoàn kết; kinh tế ưu tiên vùng núi biên giới; văn hóa giữ gìn tiếng nói bản sắc; xã hội chăm lo y tế giáo dục giảm nghèo; an ninh quốc phòng xây thế trận toàn dân.',
    expectedLevels: {
      'q7-c1-binh-dang-tu-quyet': 'met',
      'q7-c1b-lien-hiep': 'met',
      'q7-c2-dac-diem-1-3': 'met',
      'q7-c3-dac-diem-4-6': 'met',
      'q7-c4-chinh-sach': 'met',
      'q7-b1-dien-dat': 'met',
      'q7-b2-dien-dat': 'met',
      'q7-b3-dien-dat': 'met',
      'q7-b4-dien-dat': 'met',
      'q7-b5-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q07',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Cương lĩnh dân tộc cho rằng mọi nhóm tộc người thiểu số trong một quốc gia đều phải tách ra lập quốc gia riêng để ly khai. Ở Việt Nam mỗi dân tộc sống tập trung trong một lãnh thổ riêng tách biệt hoàn toàn và có trình độ kinh tế ngang bằng nhau.',
    expectedLevels: {
      'q7-c1-binh-dang-tu-quyet': 'missing',
      'q7-c1b-lien-hiep': 'missing',
      'q7-c2-dac-diem-1-3': 'missing',
      'q7-c3-dac-diem-4-6': 'missing',
      'q7-c4-chinh-sach': 'missing',
      'q7-b1-dien-dat': 'partial',
      'q7-b2-dien-dat': 'partial',
      'q7-b3-dien-dat': 'missing',
      'q7-b4-dien-dat': 'missing',
      'q7-b5-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q07',
    variant: 'missing_half',
    answer:
      'Cương lĩnh dân tộc của V.I. Lênin gồm ba nội dung: các dân tộc hoàn toàn bình đẳng (xóa áp bức giai cấp làm gốc), các dân tộc được quyền tự quyết vận mệnh trên lập trường công nhân, và liên hiệp công nhân tất cả các dân tộc để nối kết giải phóng dân tộc với giải phóng giai cấp.',
    expectedLevels: {
      'q7-c1-binh-dang-tu-quyet': 'met',
      'q7-c1b-lien-hiep': 'met',
      'q7-c2-dac-diem-1-3': 'missing',
      'q7-c3-dac-diem-4-6': 'missing',
      'q7-c4-chinh-sach': 'missing',
      'q7-b1-dien-dat': 'met',
      'q7-b2-dien-dat': 'met',
      'q7-b3-dien-dat': 'missing',
      'q7-b4-dien-dat': 'missing',
      'q7-b5-dien-dat': 'missing',
    },
  },
  // Q8
  {
    questionId: 'cnxhkh-q08',
    variant: 'adequate_paraphrase',
    answer:
      'Giải quyết vấn đề tôn giáo theo Mác - Lênin dựa trên 4 nguyên tắc: tôn trọng và bảo hộ quyền tự do theo hoặc không theo đạo như một quyền tự do tư tưởng; khắc phục ảnh hưởng tiêu cực phải gắn với cải tạo xã hội cũ và xây dựng xã hội mới hết áp bức nghèo đói; phân biệt rạch ròi mặt chính trị đối kháng (kẻ địch lợi dụng tôn giáo) với mặt tư tưởng không đối kháng; và vận dụng quan điểm lịch sử - cụ thể cho từng giai đoạn. Việt Nam mang 5 đặc điểm: có nhiều tôn giáo cả ngoại nhập và nội sinh (Cao Đài, Hòa Hảo); các tôn giáo đa dạng, đan xen, chung sống hòa bình không chiến tranh tôn giáo; tín đồ chủ yếu là người lao động yêu nước; đội ngũ chức sắc có uy tín ngày càng tiến bộ; và có quan hệ với tổ chức nước ngoài. Từ đó chính sách tôn giáo xác định tín ngưỡng tồn tại lâu dài cùng dân tộc và bình đẳng trước pháp luật; thực hiện đại đoàn kết, cấm mê tín dị đoan hay chia rẽ; lấy vận động quần chúng làm cốt lõi; coi đây là trách nhiệm của cả hệ thống chính trị; đồng thời bảo hộ hành đạo hợp pháp và nghiêm cấm truyền đạo trái phép, ép buộc.',
    expectedLevels: {
      'q8-c1-nguyen-tac': 'met',
      'q8-c2-dac-diem-vn': 'met',
      'q8-c3-chinh-sach-1-3': 'met',
      'q8-c3b-chinh-sach-4-5': 'met',
      'q8-b1-dien-dat': 'met',
      'q8-b2-dien-dat': 'met',
      'q8-b3-dien-dat': 'met',
      'q8-b4-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q08',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Nhà nước xã hội chủ nghĩa dùng mệnh lệnh hành chính cấm đoán hoàn toàn người dân theo đạo vì tôn giáo và mê tín dị đoan là một. Ở Việt Nam thường xảy ra chiến tranh tôn giáo kéo dài giữa các đạo nội sinh và ngoại nhập.',
    expectedLevels: {
      'q8-c1-nguyen-tac': 'missing',
      'q8-c2-dac-diem-vn': 'missing',
      'q8-c3-chinh-sach-1-3': 'missing',
      'q8-c3b-chinh-sach-4-5': 'missing',
      'q8-b1-dien-dat': 'partial',
      'q8-b2-dien-dat': 'partial',
      'q8-b3-dien-dat': 'missing',
      'q8-b4-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q08',
    variant: 'missing_half',
    answer:
      'Trong thời kỳ quá độ, giải quyết vấn đề tôn giáo tuân thủ bốn nguyên tắc: tôn trọng tự do tín ngưỡng và không tín ngưỡng của nhân dân; gắn khắc phục mặt tiêu cực với xây dựng xã hội mới; phân biệt mặt chính trị với mặt tư tưởng để ứng xử đúng; và giữ quan điểm lịch sử cụ thể.',
    expectedLevels: {
      'q8-c1-nguyen-tac': 'met',
      'q8-c2-dac-diem-vn': 'missing',
      'q8-c3-chinh-sach-1-3': 'missing',
      'q8-c3b-chinh-sach-4-5': 'missing',
      'q8-b1-dien-dat': 'partial',
      'q8-b2-dien-dat': 'partial',
      'q8-b3-dien-dat': 'missing',
      'q8-b4-dien-dat': 'missing',
    },
  },
  // Q9
  {
    questionId: 'cnxhkh-q09',
    variant: 'adequate_paraphrase',
    answer:
      'Xây dựng gia đình trong thời kỳ quá độ dựa trên ba cơ sở. Về kinh tế - xã hội, lực lượng sản xuất phát triển cùng công hữu TLSX thay dần tư hữu giúp xóa bỏ nguồn gốc áp bức bất bình đẳng giới, giải phóng lao động nữ và đặt hôn nhân trên nền tình yêu. Về chính trị - xã hội, Nhà nước XHCN ban hành Luật Hôn nhân và gia đình cùng chính sách bình đẳng giới, bảo hiểm, y tế để bảo vệ gia đình. Về văn hóa, chuẩn mực giá trị mới thay hủ tục cũ đi đôi nâng cao dân trí và khoa học công nghệ. Ở Việt Nam, gia đình chuyển từ nông nghiệp truyền thống sang công nghiệp hiện đại nên cấu trúc nhiều thế hệ thu hẹp dần thành gia đình hạt nhân hai thế hệ phổ biến cả ở thành thị và nông thôn, số con ít hơn. Sự chuyển dịch này tạo mặt tích cực là đề cao bình đẳng nam nữ, tôn trọng riêng tư và giảm xung đột truyền thống, nhưng cũng nảy sinh phản chức năng khi vòng xoáy kiếm sống làm ngăn cách không gian, ít giao tiếp và dễ lỏng lẻo tình cảm gia đình.',
    expectedLevels: {
      'q9-c1-co-so-kt-xh': 'met',
      'q9-c2-co-so-ct-vh': 'met',
      'q9-c3-bien-doi-cau-truc': 'met',
      'q9-c4-hai-mat-bien-doi': 'met',
      'q9-b1-dien-dat': 'met',
      'q9-b2-dien-dat': 'met',
      'q9-b3-dien-dat': 'met',
      'q9-b4-dien-dat': 'met',
    },
  },
  {
    questionId: 'cnxhkh-q09',
    variant: 'keyword_reversed_or_shallow',
    answer:
      'Cơ sở kinh tế của gia đình XHCN là duy trì chế độ tư hữu tư liệu sản xuất để đề cao vai trò gia trưởng. Gia đình Việt Nam hiện nay mở rộng ngày càng nhiều thế hệ sống chung và biến đổi quy mô chỉ mang lại mặt tiêu cực thuần túy.',
    expectedLevels: {
      'q9-c1-co-so-kt-xh': 'missing',
      'q9-c2-co-so-ct-vh': 'missing',
      'q9-c3-bien-doi-cau-truc': 'missing',
      'q9-c4-hai-mat-bien-doi': 'missing',
      'q9-b1-dien-dat': 'partial',
      'q9-b2-dien-dat': 'partial',
      'q9-b3-dien-dat': 'missing',
      'q9-b4-dien-dat': 'missing',
    },
  },
  {
    questionId: 'cnxhkh-q09',
    variant: 'missing_half',
    answer:
      'Ba cơ sở xây dựng gia đình trong thời kỳ quá độ gồm: cơ sở kinh tế - xã hội với công hữu tư liệu sản xuất giúp xóa bất bình đẳng vợ chồng và xây dựng hôn nhân từ tình yêu; cơ sở chính trị - xã hội là chính quyền nhà nước XHCN cùng Luật Hôn nhân và gia đình bảo đảm bình đẳng giới; cơ sở văn hóa là chuẩn mực mới xóa bỏ hủ tục lạc hậu và nâng cao trình độ dân trí.',
    expectedLevels: {
      'q9-c1-co-so-kt-xh': 'met',
      'q9-c2-co-so-ct-vh': 'met',
      'q9-c3-bien-doi-cau-truc': 'missing',
      'q9-c4-hai-mat-bien-doi': 'missing',
      'q9-b1-dien-dat': 'partial',
      'q9-b2-dien-dat': 'partial',
      'q9-b3-dien-dat': 'missing',
      'q9-b4-dien-dat': 'missing',
    },
  },
];
