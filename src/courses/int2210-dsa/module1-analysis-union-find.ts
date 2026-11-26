import { ModuleSpec } from '../../domain/types';
import {
  DSA_LINEAR_BINARY_2023,
  DSA_LINEAR_MERGE_2024,
  DSA_LINEAR_UF_COMPRESSED,
} from './presets';

export const INT2210_MODULE_1: ModuleSpec = {
  id: 'dsa-m1',
  order: 1,
  title: 'Phân tích Thuật toán & Union-Find',
  sourceFile: '14AnalysisOfAlgorithms.pdf · 15UnionFind.pdf · Đề CK 2022–2024 Câu 1',
  description:
    'Làm chủ ký hiệu tiệm cận (Big-O, tilde), công thức đếm chính xác số lần truy cập mảng trong đề thi tự luận UET, bẫy tìm kiếm nhị phân và cấu trúc Union-Find có trọng số kèm nén đường.',
  lessons: [
    {
      id: 'dsa-l1-1',
      moduleId: 'dsa-m1',
      orderLabel: '1.1',
      title: 'Tăng trưởng tiệm cận & Đếm chính xác thao tác mảng',
      subtitle: '14AnalysisOfAlgorithms.pdf · Tilde ~cN^k, Best/Worst Case & Công thức 4N + 2C',
      slideRange: '14AnalysisOfAlgorithms.pdf (tr. 1–42) & Đề CK 2024 Câu 1',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'dsa-l1-1-s1',
          phaseLabel: 'Vấn đề',
          title: 'Tại sao cùng là O(N) nhưng bài tự luận yêu cầu con số chính xác?',
          narrative:
            'Trong đề thi cuối kỳ **INT2210**, Câu 1 thường trích một hàm C++/Java ngắn (như `merge` năm 2024 hay `sink` năm 2022) và hỏi thẳng: *"Hàm truy cập mảng `a[]` hoặc `aux[]` chính xác bao nhiêu lần với đầu vào cỡ $N$?"*.\n\nKhi chỉ nhớ mơ hồ "$O(N)$", ta dễ mất trọn điểm tự luận. Quy tắc vàng của **14AnalysisOfAlgorithms.pdf** là tách riêng: **1 phép đọc mảng** ($\\text{read}$), **1 phép ghi mảng** ($\\text{write}$), và **chỉ đếm nhánh thực sự chạy** theo dữ liệu đầu vào.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Bẫy đề thi 2024: Quên 2N lượt chép sang aux[] trước khi trộn',
              body: 'Trong `merge(a, aux, lo, mid, hi)`, vòng lặp `for (k = lo..hi) aux[k] = a[k]` đã tốn sẵn $2N$ lần truy cập ($N$ đọc `a`, $N$ ghi `aux`) trước cả khi phép so sánh đầu tiên diễn ra!',
              slideSource: '14AnalysisOfAlgorithms.pdf & Đề CK 2024 Câu 1',
            },
          ],
          workedExamples: [
            {
              id: 'dsa-we-merge-4n2c',
              title: 'Ví dụ mẫu · Giải phẫu công thức 4N + 2C của hàm merge 2024',
              problemStatement:
                'Xét mảng `a = [2, 3, 4, 1]` ($N = 4$, nửa trái `[2, 3, 4]`, nửa phải `[1]`). Tính chính xác số lần truy cập mảng (`a[]` + `aux[]`) và số lần so sánh phần tử của lệnh `merge`.',
              steps: [
                {
                  label: 'Bước 1 · Chép vào mảng phụ aux[]',
                  markdownLatex:
                    'Sao chép $N = 4$ phần tử: mỗi vòng lặp đọc `a[k]` (1) + ghi `aux[k]` (1) $\\Rightarrow 2N = 8$ lượt truy cập.',
                },
                {
                  label: 'Bước 2 · So sánh khi cả hai nửa đều còn phần tử',
                  markdownLatex:
                    'Khởi tạo $i = 0$ (`aux[0] = 2`), $j = 3$ (`aux[3] = 1`). So sánh `aux[3] < aux[0]` tốn **1** phép so sánh và **2** lần đọc mảng ($C = 1$), ghi `a[0] = aux[3]` tốn thêm **2** lượt truy cập (1 đọc `aux`, 1 ghi `a`). Lúc này $j = 4 > \\text{hi}$: nửa phải đã cạn!',
                },
                {
                  label: 'Bước 3 · Xả nốt nửa trái mà không so sánh phần tử',
                  markdownLatex:
                    '3 phần tử còn lại (`2, 3, 4`) đi thẳng vào nhánh `else if (j > hi) a[k++] = aux[i++]` — mỗi phần tử tốn 2 lượt truy cập, **0** phép so sánh. Tổng kết: $\\text{access} = 4N + 2C = 4(4) + 2(1) = 18$.',
                },
              ],
              conclusion:
                'Với `[2, 3, 4, 1]`, số lượt truy cập mảng đạt **cực tiểu** $18$ (chỉ $C = 1$ phép so sánh). Ngược lại với `[1, 2, 3, 4]`, nửa phải chỉ cạn ở lượt cuối ($C = 3$) nên cần tới $4(4) + 2(3) = 22$ lượt (22Mergesort.pdf & Đề CK 2024 Câu 1).',
            },
          ],
          workbench: {
            kind: 'dsa-linear',
            title: 'Minh họa Đếm Merge 2024: [2, 3, 4, 1]',
            caption: 'Nhấn Bước tiếp để xem mảng aux[] chép 2N ô trước khi bước vào vòng trộn.',
            dsaPreset: DSA_LINEAR_MERGE_2024,
          },
        },
        {
          id: 'dsa-l1-1-s2',
          phaseLabel: 'Thực hành',
          title: 'Dự đoán số lượt truy cập mảng rồi mở khóa Lab Độ phức tạp',
          narrative:
            'Hãy chọn dự đoán trước ở thẻ bên dưới để mở khóa **Lab Độ phức tạp & Mô phỏng Tuyến tính**, sau đó kiểm chứng lại phép đếm trên mảng `[2, 3, 4, 1]` và tự kéo thanh trượt kích thước $N$ sang trường hợp tốt nhất / xấu nhất.',
          predictionPrompt: {
            question:
              'Với `a = [2, 3, 4, 1]` ($N = 4$), nửa trái `[2, 3, 4]` và nửa phải `[1]`, tổng số lượt truy cập mảng của hàm `merge` là bao nhiêu?',
            options: ['18 (do chỉ tốn C = 1 lần so sánh)', '22 (luôn tốn 4N + 2(N-1) như trường hợp xấu nhất)'],
            revealNote:
              'Chính xác là 18! Khi phần tử cuối của nửa phải là `1` nhỏ hơn `2`, chỉ sau 1 lần so sánh thì `j > hi`, toàn bộ `2, 3, 4` được chép thẳng mà không phải so sánh thêm.',
          },
          workbench: {
            kind: 'dsa-linear',
            title: 'Lab Độ phức tạp: Đếm chính xác thao tác mảng',
            caption: 'Theo dõi từng phép đọc/ghi trên a[] và aux[] của thuật toán merge 2024 & sink 2022.',
            dsaPreset: DSA_LINEAR_MERGE_2024,
            revealAfterPrediction: true,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Nhập chính xác tổng số lần truy cập mảng (`a[]` và `aux[]`) khi trộn `[2, 3, 4, 1]` ($N = 4$, nửa trái có 3 phần tử và nửa phải có 1 phần tử):',
            targetValue: 18,
            tolerance: 0,
            hints: [
              'Nhắc lại: mỗi lần gán `aux[k] = a[k]` tốn 2 lượt; mỗi lần `a[k] = aux[...]` cũng tốn 2 lượt; mỗi lần so sánh `aux[j] < aux[i]` tốn thêm 2 lượt đọc.',
              'Dùng công thức $4N + 2C$ với $N = 4$ và $C = 1$ phép so sánh `1 < 2`.',
            ],
            commonMistakeHints: [
              {
                wrongValue: 22,
                coachMessage:
                  '22 là trường hợp xấu nhất khi $C = 3$ (ví dụ `[1, 2, 3, 4]`). Ở đây nửa phải `[1]` chỉ có 1 phần tử và nhỏ hơn `2`, nên sau $C = 1$ lần so sánh đã cạn nửa phải!',
              },
              {
                wrongValue: 16,
                coachMessage:
                  '16 ($= 4N$) mới chỉ tính công sao chép hai chiều `a -> aux -> a`, chưa cộng $2C = 2$ lần đọc mảng để so sánh `aux[j] < aux[i]`.',
              },
            ],
            solutionSummary: '18 (theo công thức 4N + 2C với N = 4, C = 1)',
            solutionLatex: '\\text{Truy cập} = 2N_{\\text{chép}} + 2C_{\\text{so sánh}} + 2N_{\\text{trộn}} = 4(4) + 2(1) = 18',
          },
        },
      ],
    },
    {
      id: 'dsa-l1-2',
      moduleId: 'dsa-m1',
      orderLabel: '1.2',
      title: 'Tìm kiếm nhị phân chuẩn, biến thể lỗi & 3-Sum',
      subtitle: '14AnalysisOfAlgorithms.pdf · Phân tích vòng lặp O(log N) và bẫy biên binary-2023',
      slideRange: '14AnalysisOfAlgorithms.pdf (tr. 18–55) & Đề CK 2023 Câu 1b',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'dsa-l1-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Bẫy code sai ở điều kiện nhánh trong đề thi Tìm kiếm nhị phân',
          narrative:
            'Tìm kiếm nhị phân chuẩn trên mảng đã sắp tăng tốn tối đa $\\lfloor \\log_2 N \\rfloor + 1$ lần lặp. Tuy nhiên trong bài tự luận **Đọc hiểu mã nguồn**, giảng viên có thể cố tình viết `int cmp = compare(key, a[mid]);` rồi rẽ nhánh **`if (cmp < 1)`** hoặc **`if (cmp > 1)`**.\n\nVì kết quả chuẩn hóa của `compare` thuộc $\\{-1, 0, +1\\}$:\n- `cmp < 1` tương đương `cmp <= 0` (tức `key <= a[mid]`) nên bỏ qua nhánh `else return mid;`!\n- `cmp > 1` **luôn sai** vì $+1$ không lớn hơn $1$!',
          workedExamples: [
            {
              id: 'dsa-we-binary-2023',
              title: 'Ví dụ mẫu · Chạy tay binary-2023 trên a = [1, 3, 5] với key = 4',
              problemStatement:
                'Cho biến thể `binary-2023` với `lo = 0, hi = 2`, `mid = lo + (hi - lo)/2`, `cmp = compare(key, a[mid])`: nếu `cmp < 1` thì `hi = mid - 1`, else if `cmp > 1` thì `lo = mid + 1`, else `return mid`. Tìm giá trị trả về với `a = [1, 3, 5]`, `key = 4`.',
              steps: [
                {
                  label: 'Vòng 1 (lo = 0, hi = 2)',
                  markdownLatex:
                    '$\\text{mid} = 1$, $a[1] = 3$. Vì `key = 4 > 3` nên `cmp = +1`. Điều kiện `cmp < 1` (sai) và `cmp > 1` (cũng sai!) $\\Rightarrow$ rơi vào `else return mid;` và **trả về nhầm chỉ số `1`** ngay ở vòng 1!',
                },
                {
                  label: 'So với Tìm kiếm nhị phân chuẩn',
                  markdownLatex:
                    'Bản chuẩn thu gọn `lo = 2, hi = 2` (so sánh `4` với `5`), rồi `hi = 1 < lo` và trả về `-1` (không tìm thấy) sau 2 lần so sánh.',
                },
              ],
              conclusion:
                'Đọc từng ký tự điều kiện nhánh `< 0` vs `< 1` giúp tránh mất điểm oan khi bài thi cho đoạn mã biến thể (14AnalysisOfAlgorithms.pdf & Đề CK 2023 Câu 1b).',
            },
          ],
          workbench: {
            kind: 'dsa-linear',
            title: 'Lab So sánh: Binary Chuẩn vs Binary 2023',
            caption: 'Chuyển giữa `binary` và `binary-2023` để thấy tại sao đoạn mã lỗi trả về chỉ số 1.',
            dsaPreset: DSA_LINEAR_BINARY_2023,
          },
        },
        {
          id: 'dsa-l1-2-s2',
          phaseLabel: 'Gỡ bẫy',
          title: 'Giảm độ phức tạp 3-Sum từ O(N³) xuống O(N² log N) và O(N²)',
          narrative:
            'Bài toán **3-Sum** (đếm bộ ba $a_i + a_j + a_k = 0$) minh họa rõ sức mạnh của cấu trúc dữ liệu và tìm kiếm:\n1. **3 vòng lặp lồng nhau**: $\\binom{N}{3} \\sim \\frac{1}{6}N^3 \\Rightarrow O(N^3)$.\n2. **Sắp xếp trước + Tìm kiếm nhị phân** cho phần tử thứ 3 `-(a[i] + a[j])`: giảm xuống $\\sim \\frac{1}{2} N^2 \\log_2 N \\Rightarrow O(N^2 \\log N)$.\n3. **Hai con trỏ (Two Pointers)** sau khi sắp xếp: cố định `i`, quét `left = i+1, right = N-1` chỉ tốn $O(N)$ mỗi `i` $\\Rightarrow$ tổng **$O(N^2)$**.',
          workbench: {
            kind: 'dsa-linear',
            title: 'Lab Binary 2023: Thử key = 3 trên [1, 3, 5]',
            caption: 'Chọn Binary lỗi (2023) và đối chiếu nhánh cmp < 1 khi key = 3.',
            dsaPreset: DSA_LINEAR_BINARY_2023,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Với `binary-2023` trên mảng `a = [1, 3, 5]`, nếu tìm `key = 3` (phần tử có mặt tại chỉ số `1`), hàm trả về bao nhiêu?',
            options: [
              {
                id: 'a',
                label: 'Trả về 1 ngay ở vòng lặp đầu tiên',
                explanation:
                  'Hãy kiểm tra `cmp = compare(3, a[1]) = 0`. Nhánh `if (cmp < 1)` ĐÚNG vì `0 < 1`!',
              },
              {
                id: 'b',
                label: 'Nhánh `cmp < 1` chạy khi `cmp = 0` nên gán `hi = 0`, vòng 2 xét `a[0] = 1` (`cmp = +1`) và trả về nhầm 0',
                explanation:
                  'Chuẩn xác! Vì `cmp = 0` thỏa mãn `cmp < 1`, nó bị đẩy sang nửa trái `hi = 0`; đến `a[0] = 1` lại rơi vào `else return mid` nên trả về `0`!',
              },
              {
                id: 'c',
                label: 'Vòng lặp vô hạn không dừng',
                explanation:
                  'Ở bước 1 `hi` giảm từ `2` xuống `0`, nên không bị kẹt vô hạn.',
              },
            ],
            correctOptionId: 'b',
          },
        },
      ],
    },
    {
      id: 'dsa-l1-3',
      moduleId: 'dsa-m1',
      orderLabel: '1.3',
      title: 'Union-Find: Quick-Find, Quick-Union & Weighted Path Compression',
      subtitle: '15UnionFind.pdf · Bất biến id[], cây sz[] và độ cao lg N',
      slideRange: '15UnionFind.pdf (tr. 1–46)',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'dsa-l1-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ba thế hệ Union-Find trên cùng một dãy phép nối',
          narrative:
            'Để kiểm tra kết nối động trên $N$ đối tượng:\n- **Quick-Find** (`id[p]` lưu đại diện thành phần): `connected(p, q)` tốn $O(1)$, nhưng mỗi `union(p, q)` phải quét toàn mảng $O(N)$ $\\Rightarrow$ $M$ phép nối tốn $O(MN)$.\n- **Quick-Union** (`id[p]` lưu cha trong rừng cây): `union` nối gốc này vào gốc kia nhưng có thể tạo cây xiên dài tới $N$, khiến `root()` vẫn tốn $O(N)$.\n- **Weighted Quick-Union + Path Compression**: luôn nối gốc của **cây nhỏ hơn** vào gốc của **cây lớn hơn** (cân bằng kích thước `sz[]`), đồng thời trong `root(i)` bẻ `id[i] = id[id[i]]` (halving) hoặc trỏ thẳng về gốc.\n\nNhờ **Weighted**, độ sâu bất kỳ nút nào không vượt quá $\\lfloor \\log_2 N \\rfloor$ (vì mỗi lần gốc bị đẩy xuống sâu thêm 1 bậc, kích thước cây chứa nó ít nhất tăng gấp đôi!).',
          workedExamples: [
            {
              id: 'dsa-we-uf-8',
              title: 'Ví dụ mẫu · Weighted + Nén đường trên 8 nút (0..7)',
              problemStatement:
                'Với $N = 8$, khởi tạo `id = [0,1,2,3,4,5,6,7]`, `sz = [1,...,1]`. Thực hiện lần lượt `(0,1), (2,3), (0,2), (4,5), (6,7), (4,6), (0,4)`. Quy ước khi hai cây bằng kích thước thì gốc của tham số thứ nhất làm gốc chung.',
              steps: [
                {
                  label: '3 phép nối đầu trên {0,1,2,3}',
                  markdownLatex:
                    '`(0,1)` $\\to$ gốc `0` (`sz[0]=2`); `(2,3)` $\\to$ gốc `2` (`sz[2]=2`); `(0,2)` hai cây cùng cỡ 2 nên nối `2` vào `0` $\\Rightarrow$ `id[2]=0, sz[0]=4`.',
                },
                {
                  label: '3 phép nối trên {4,5,6,7} và phép nối cuối (0,4)',
                  markdownLatex:
                    'Tương tự `4` là gốc cụm `{4,5,6,7}` với `sz[4]=4`. Khi `union(0, 4)`, cùng cỡ `4` nên `id[4] = 0`, `sz[0] = 8`. Sau một lần `find(7)` có nén đường, nút `7` đi qua `6 -> 4 -> 0` được ép phẳng về gần gốc `0`.',
                },
              ],
              conclusion:
                'Chiều cao cây của Weighted Quick-Union trên 8 nút tối đa là $\\log_2 8 = 3$, và giảm xuống $\\le 2$ ngay sau lần truy vấn có nén đường (15UnionFind.pdf tr. 28–42).',
            },
          ],
          workbench: {
            kind: 'dsa-linear',
            title: 'Lab Union-Find: So sánh mảng id[] và kích thước cây',
            caption: 'Chuyển đổi giữa Quick-Find, Quick-Union và Weighted + Path Compression ngay trên cùng danh sách cạnh.',
            dsaPreset: DSA_LINEAR_UF_COMPRESSED,
          },
        },
        {
          id: 'dsa-l1-3-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra tính chất bất biến của Union-Find',
          narrative:
            'Trong bài thi trắc nghiệm hoặc tự luận câu ngắn, hãy cảnh giác với chiều cao cây tối đa của Weighted Quick-Union và cách mảng `id[]` biểu diễn cây.',
          workbench: {
            kind: 'dsa-linear',
            title: 'Lab Union-Find: Đối chiếu chiều cao cây & mảng id[]',
            dsaPreset: DSA_LINEAR_UF_COMPRESSED,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Với $N = 1024$ đỉnh và Weighted Quick-Union (chưa cần nén đường), độ sâu tối đa của một đỉnh bất kỳ sau $M$ phép `union` là bao nhiêu?',
            options: [
              {
                id: 'a',
                label: '10 (vì log₂(1024) = 10)',
                explanation:
                  'Chính xác! Mỗi khi độ sâu của một đỉnh tăng thêm 1, kích thước cây chứa nó ít nhất tăng gấp đôi nên chỉ có thể tăng tối đa $\\log_2 1024 = 10$ lần.',
              },
              {
                id: 'b',
                label: '1023 (có thể suy biến thành dây chuyền)',
                explanation:
                  'Dây chuyền dài $N-1$ chỉ xảy ra ở **Quick-Union thường** không kiểm tra kích thước `sz[]`.',
              },
              {
                id: 'c',
                label: '1 (mọi đỉnh đều trỏ thẳng về gốc)',
                explanation:
                  'Cây phẳng hoàn toàn có độ sâu 1 là đặc trưng của **Quick-Find**, không phải Weighted Quick-Union.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
  ],
};
