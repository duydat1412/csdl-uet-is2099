import { ModuleSpec } from '../../domain/types';
import { DSA_HASH_2023, DSA_HASH_2024 } from './presets';

export const INT2210_MODULE_6: ModuleSpec = {
  id: 'dsa-m6',
  order: 6,
  title: 'Bảng băm (Hash Tables) & Chọn cấu trúc chỉ mục',
  sourceFile: '34HashTables.pdf · Đề CK 2022 Câu 7 · Đề CK 2023–2024',
  description:
    'Thành thạo Separate Chaining, Linear Probing mod M, chuẩn hóa số âm không bị âm, đếm số lần dò theo mẫu thử thực tế và chọn đúng cặp Hash + Balanced BST cho hệ thống nhiều truy vấn.',
  lessons: [
    {
      id: 'dsa-l6-1',
      moduleId: 'dsa-m6',
      orderLabel: '6.1',
      title: 'Hàm băm chuẩn & Separate Chaining (Nối kết riêng)',
      subtitle: '34HashTables.pdf · Khóa âm ((k % M) + M) % M & Hệ số tải α = N/M',
      slideRange: '34HashTables.pdf (tr. 1–24)',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'dsa-l6-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Xử lý bẫy chia lấy dư số âm & Độ dài dây chuyền trung bình α = N/M',
          narrative:
            'Trong Java/C++/JS, toán tử `%` giữ dấu của số bị chia (`-1 % 3 === -1`), có thể gây lỗi truy cập ngoài mảng! Cách viết an toàn để ép chỉ số về $[0, M - 1]$ là **`((key % M) + M) % M`**.\n\nVới **Separate Chaining** dùng bảng $M$ ô:\n- Khi chèn khóa mới, đặt vào **đầu danh sách** tại `chains[h]` (chỉ tốn 1 bước bucket).\n- Độ dài trung bình mỗi danh sách là $\\alpha = N / M$ $\\Rightarrow$ khi duy trì $M \\approx N / 5$, tìm kiếm/chèn đạt **$O(1)$ kỳ vọng**.',
          workedExamples: [
            {
              id: 'dsa-we-hash-neg',
              title: 'Ví dụ mẫu · Chuẩn hóa khóa âm -1 với bảng M = 3',
              problemStatement: 'Xác định vị trí băm của khóa `key = -1` trong bảng cỡ $M = 3$.',
              steps: [
                {
                  label: 'Áp dụng chuẩn hóa hai lần mod',
                  markdownLatex:
                    '`-1 % 3 = -1`. Cộng thêm $M = 3$ rồi mod lại: `((-1 + 3) % 3) = 2`. Vậy khóa `-1` đi vào ô chỉ số `2` (bảng `[null, null, -1]`).',
                },
              ],
              conclusion: 'Không bao giờ lấy trực tiếp `k % M` nếu khóa có thể âm (34HashTables.pdf).',
            },
          ],
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Lab Bảng băm: So sánh song song Chaining & Probing (Đề 2023)',
            caption: 'Xem đồng thời cấu trúc Separate Chaining bên trái và Linear Probing bên phải với M = 11.',
            dsaPreset: DSA_HASH_2023,
          },
        },
        {
          id: 'dsa-l6-1-s2',
          phaseLabel: 'Gỡ bẫy',
          title: 'Kiểm tra phép chuẩn hóa modulo cho khóa âm',
          narrative:
            'Thử nhập trực tiếp khóa âm (như `-1`) ở bảng tham số bên phải với `M = 3` để kiểm chứng vị trí slot luôn nằm trong `[0, M - 1]`.',
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Thử nghiệm khóa âm & M = 3',
            dsaPreset: {
              kind: 'dsa-tree-hash',
              input: {
                mode: 'hash',
                size: 3,
                keys: [-1],
                lookupKeys: [-1],
              },
            },
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Với khóa `k = -1` và kích thước bảng `M = 3`, chỉ số bucket hợp lệ theo chuẩn modulo toán học là bao nhiêu?',
            options: [
              { id: 'a', label: '-1', explanation: 'Chỉ số mảng không thể là `-1`!' },
              {
                id: 'b',
                label: '2 (từ ((-1 % 3) + 3) % 3 = 2)',
                explanation: 'Chính xác! Chuẩn hóa modulo luôn đưa giá trị âm về đoạn `[0, M - 1]`.',
              },
              { id: 'c', label: '1', explanation: '`-1 + 3 = 2`, không phải `1`.' },
            ],
            correctOptionId: 'b',
          },
        },
      ],
    },
    {
      id: 'dsa-l6-2',
      moduleId: 'dsa-m6',
      orderLabel: '6.2',
      title: 'Linear Probing, Cụm nguyên thủy & Giới hạn số lần dò bảng đầy',
      subtitle: '34HashTables.pdf · Đề CK 2023 & 2024 · Bảng M = 11 đầy 11/11 khóa',
      slideRange: '34HashTables.pdf (tr. 25–42) & Đề CK 2024 Câu 6',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'dsa-l6-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Cách tính số lần dò (Probes) & Bẫy bảng đầy 11/11 ô',
          narrative:
            'Trong **Linear Probing (Thăm dò tuyến tính)**, mọi khóa nằm trực tiếp trong 1 mảng tĩnh cỡ $M$:\n- Nếu `slots[h]` đã có khóa khác, kiểm tra tuần tự `(h + 1) % M, (h + 2) % M, ...` cho đến khi:\n  1. Gặp đúng `key` $\\to$ `found`.\n  2. Gặp ô trống `null` $\\to$ `missing` / chèn `inserted`.\n  3. Đã kiểm tra đủ **$M$ ô** mà bảng đầy kín $\\to$ **phải dừng tại $M$ lần dò** (`missing` hoặc `full`) để tránh vòng lặp vô hạn!\n\n**Primary Clustering**: Các khóa va chạm dính chùm thành từng dải liên tiếp dài khiến chi phí dò tăng vọt khi $\\alpha \\to 1$.',
          workedExamples: [
            {
              id: 'dsa-we-hash-2024',
              title: 'Ví dụ mẫu · Đề CK 2024: Linear Probing M = 11 với 34 45 14 11 0 28 22 78 20 5 33',
              problemStatement:
                'Chèn 11 khóa `34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33` vào bảng Linear Probing $M = 11$, sau đó tra cứu `11` và `1`.',
              steps: [
                {
                  label: 'Bảng 11 ô sau khi chèn xong toàn bộ 11 khóa',
                  markdownLatex:
                    '`[0]=11, [1]=34, [2]=45, [3]=14, [4]=0, [5]=22, [6]=28, [7]=78, [8]=5, [9]=20, [10]=33`. Toàn bộ 11 ô đều đã kín ($\\alpha = 1$).',
                },
                {
                  label: 'Tra cứu khóa có mặt 11 vs khóa vắng mặt 1',
                  markdownLatex:
                    'Tìm `11` ($11 \\bmod 11 = 0$): thấy ngay ở `[0]` $\\Rightarrow$ `1` lần dò. Tìm `1` ($1 \\bmod 11 = 1$): vì không còn ô `null` nào để dừng sớm, thuật toán phải quét đủ vòng từ `[1]` đến `[0]` $\\Rightarrow$ tối đa **`11` lần dò** rồi kết luận `missing` (Đề CK 2024).',
                },
              ],
              conclusion:
                'Không bao giờ được để Linear Probing chạy quá $M$ bước; luôn kiểm tra điều kiện `probes === M` khi bảng có nguy cơ đầy.',
            },
          ],
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Lab Linear Probing 2024 (M = 11 đầy 11/11)',
            caption: 'Tua qua từng bước chèn 11 khóa rồi quan sát sự khác biệt giữa tìm `11` (1 dò) và tìm `1` (11 dò).',
            dsaPreset: DSA_HASH_2024,
          },
        },
        {
          id: 'dsa-l6-2-s2',
          phaseLabel: 'Thực hành',
          title: 'Tính chính xác số lần thăm dò khi bảng đầy 11/11 ô',
          narrative:
            'Tua tới bước cuối cùng trên mô hình Linear Probing 2024 ở bên phải để kiểm chứng số lần dò khóa `1` (khóa vắng mặt).',
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Kiểm chứng Linear Probing bảng đầy',
            dsaPreset: DSA_HASH_2024,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Trên bảng Linear Probing 2024 cỡ $M = 11$ vừa chèn kín cả 11 khóa `[11, 34, 45, 14, 0, 22, 28, 78, 5, 20, 33]`, cần bao nhiêu lần dò (inspected slots) để kết luận khóa `1` **không có** trong bảng?',
            targetValue: 11,
            tolerance: 0,
            hints: [
              'Tra cứu chỉ dừng sớm khi gặp một ô trống (`null`) hoặc hết đủ kích thước bảng $M$.',
            ],
            commonMistakeHints: [
              {
                wrongValue: 1,
                coachMessage: 'Ô `[1]` đang chứa `34`, chưa phải `null`, nên chưa thể dừng!',
              },
              {
                wrongValue: 12,
                coachMessage: 'Thuật toán phải chặn vòng dò tại kích thước bảng $M = 11$, không dò lặp lại ô xuất phát.',
              },
            ],
            solutionSummary: '11 lần dò (bảng đã kín 11/11 nên quét hết đúng M = 11 ô mới dừng).',
            solutionLatex: '\\text{Probes}(1) = M = 11 \\quad (\\text{do không còn ô trống để dừng sớm})',
          },
        },
      ],
    },
    {
      id: 'dsa-l6-3',
      moduleId: 'dsa-m6',
      orderLabel: '6.3',
      title: 'Chọn chỉ mục lai: Hash Table (ID) + Balanced BST (Khoảng điểm)',
      subtitle: '34HashTables.pdf · Đề CK 2022 Câu 7 · Khóa trùng & Truy vấn xuất nhạy O(log N + K)',
      slideRange: '34HashTables.pdf (tr. 43–55) & Đề CK 2022 Câu 7',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'dsa-l6-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Tại sao hệ thống thực tế thường kết hợp HAI cấu trúc chỉ mục?',
          narrative:
            'Trong **Câu 7 Đề CK 2022**, bài toán thiết kế cơ sở dữ liệu sinh viên/sản phẩm yêu cầu đồng thời:\n1. **Tra cứu/cập nhật chính xác theo `ID` duy nhất**: Hash Table trả về trong **$O(1)$ kỳ vọng**.\n2. **Liệt kê tất cả bản ghi có giá/điểm trong đoạn $[a, b]$** (cho phép **trùng điểm**): dùng một **Balanced BST** (AVL hoặc Red-Black) lấy khóa ghép **`(score, id)`**, cho độ phức tạp xuất nhạy đầu ra **$O(\\log N + K)$**!',
          workedExamples: [
            {
              id: 'dsa-we-hybrid-index-2022',
              title: 'Ví dụ mẫu · Thiết kế kho N sản phẩm (Đề CK 2022 Câu 7)',
              problemStatement:
                'Kho hàng có $N = 10^6$ sản phẩm (`productId`, `price`), nhiều sản phẩm có thể cùng mức `price`. Cần hỗ trợ `find(productId)` và `rangeByPrice(100, 250)` nhanh nhất.',
              steps: [
                {
                  label: 'Cấu trúc 1: HashMap<productId, Product>',
                  markdownLatex:
                    'Tìm theo `productId` duy nhất mất $O(1)$ kỳ vọng và chiếm $O(N)$ bộ nhớ.',
                },
                {
                  label: 'Cấu trúc 2: Balanced BST theo cặp (price, productId)',
                  markdownLatex:
                    'Tìm nút có `price >= 100` đầu tiên mất $O(\\log N)$, sau đó duyệt Inorder tới khi `price > 250` đọc đúng $K$ sản phẩm thỏa mãn $\\Rightarrow O(\\log N + K)$ mà không bị mất sản phẩm trùng giá (Đề CK 2022 Câu 7)!',
                },
              ],
              conclusion:
                'Kết hợp Hash Table + Balanced BST khóa kép đạt đồng thời $O(1)$ theo ID và $O(\\log N + K)$ theo khoảng có khóa trùng.',
            },
          ],
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Đối chiếu Bảng băm vs BST trên cùng dữ liệu',
            caption: 'Thử chuyển giữa tab BST/AVL (có Inorder sắp thứ tự) và Bảng băm (tra cứu O(1)).',
            dsaPreset: DSA_HASH_2023,
          },
        },
        {
          id: 'dsa-l6-3-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra lựa chọn chỉ mục cho truy vấn điểm trùng và khoảng [a, b]',
          narrative:
            'Cảnh giác hai sai lầm kinh điển trong câu hỏi thiết kế Câu 7: dùng Hash để duyệt khoảng (mất $O(N)$) hoặc dùng BST chỉ có khóa đơn `score` (làm mất thí sinh trùng điểm).',
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Khám phá Ordered Inorder vs Hash Buckets',
            dsaPreset: DSA_HASH_2024,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Một hệ thống lưu $N = 10^6$ thí sinh cần: (i) tìm thí sinh theo `SBD` duy nhất nhanh nhất có thể, và (ii) in ra $K$ thí sinh có điểm trong đoạn $[24.5, 27.0]$ (cho phép trùng điểm). Cặp cấu trúc nào đạt chuẩn tối ưu nhất?',
            options: [
              {
                id: 'a',
                label: 'Một bảng băm (Hash Table) theo `SBD` + Một cây tìm kiếm cân bằng theo `(score, SBD)`',
                explanation:
                  'Chính xác! Hash Table giải quyết (i) trong $O(1)$ kỳ vọng, còn cây cân bằng với khóa kép `(score, SBD)` giải quyết (ii) trong $O(\\log N + K)$ mà không làm mất thí sinh đồng điểm.',
              },
              {
                id: 'b',
                label: 'Dùng duy nhất một bảng băm đánh chỉ mục theo `score`',
                explanation:
                  'Bảng băm không bảo toàn thứ tự nên muốn tìm mọi điểm trong đoạn $[24.5, 27.0]$ sẽ phải quét gần như cả $N$ bản ghi!',
              },
              {
                id: 'c',
                label: 'Dùng Balanced BST chỉ với khóa duy nhất `score` (không gắn `SBD` hay danh sách)',
                explanation:
                  'Nếu chỉ dùng khóa đơn `score` theo chuẩn BST thông thường, các thí sinh trùng điểm sẽ ghi đè lên nhau!',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
  ],
};
