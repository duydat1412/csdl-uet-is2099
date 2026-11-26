import { ModuleSpec } from '../../domain/types';
import { DSA_HEAP_DELETE_2024, DSA_HEAP_INSERT_2024 } from './presets';

export const INT2210_MODULE_4: ModuleSpec = {
  id: 'dsa-m4',
  order: 4,
  title: 'Hàng đợi ưu tiên & Binary Max-Heap',
  sourceFile: '24PriorityQueues.pdf · Đề CK 2022–2024 Câu 4',
  description:
    'Thành thạo mảng 1-based biểu diễn cây nhị phân hoàn chỉnh, thao tác Insert/Swim, DelMax/Sink, dựng heap từ dưới lên (Bottom-up Heapify) O(N) và Heapsort tại chỗ.',
  lessons: [
    {
      id: 'dsa-l4-1',
      moduleId: 'dsa-m4',
      orderLabel: '4.1',
      title: 'Biểu diễn mảng chỉ số từ 1 & Thao tác Chèn (Swim)',
      subtitle: '24PriorityQueues.pdf · Chỉ số cha ⌊k/2⌋, con 2k / 2k+1 & Sentinel `-` ở ô 0',
      slideRange: '24PriorityQueues.pdf (tr. 1–24) & Đề CK 2024 Câu 4',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'dsa-l4-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Quy ước chỉ số 1..N và cơ chế nổi bọt Swim(k)',
          narrative:
            'Trong **Binary Max-Heap** cài đặt trên mảng 1 chiều theo chuẩn Sedgewick/UET, **ô `a[0]` bỏ trống (ký hiệu `-`)**, còn $N$ phần tử nằm từ `a[1]` đến `a[N]`:\n- **Cha**: $\\lfloor k/2 \\rfloor$ (với $k > 1$); **Con trái**: $2k$; **Con phải**: $2k + 1$.\n- **Bất biến Max-Heap**: $a[\\lfloor k/2 \\rfloor] \\ge a[k]$ với mọi $k \\ge 2$.\n\nKhi chèn khóa mới `insert(key)`: đặt khóa vào cuối mảng ở vị trí `++N`, rồi lặp **`swim(k)`** đổi chỗ với cha $\\lfloor k/2 \\rfloor$ chừng nào khóa mới còn **lớn hơn hẳn** cha.',
          workedExamples: [
            {
              id: 'dsa-we-heap-ins-2024',
              title: 'Ví dụ mẫu · Chèn 10 vào Max-Heap 2024: - 9 8 7 2 4 3',
              problemStatement: 'Cho Max-Heap `- 9 8 7 2 4 3`. Thực hiện `insert(10)` và ghi mảng kết quả.',
              steps: [
                {
                  label: 'Bước 1 · Đặt 10 vào cuối mảng (chỉ số 7)',
                  markdownLatex:
                    'Mảng trở thành `[-, 9, 8, 7, 2, 4, 3, 10]`. Cha của `[7]` là $\\lfloor 7/2 \\rfloor = [3]$ đang giữ giá trị `7`.',
                },
                {
                  label: 'Bước 2 · Swim liên tiếp lên gốc',
                  markdownLatex:
                    'Vì `10 > 7`, đổi `[7]` với `[3]` $\\to$ `[-, 9, 8, 10, 2, 4, 3, 7]`. Tiếp tục so `[3]=10` với cha `[1]=9`: đổi `[3]` với `[1]` $\\to$ **`[-, 10, 8, 9, 2, 4, 3, 7]`** (24PriorityQueues.pdf).',
                },
              ],
              conclusion: 'Sau `insert(10)`, gốc mới là `10` và mảng heap 1-based có 7 phần tử `- 10 8 9 2 4 3 7`.',
            },
          ],
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Lab Binary Max-Heap: Insert & Swim',
            caption: 'Quan sát đồng thời mảng chỉ số `[1..N]` và sơ đồ cây nhị phân hoàn chỉnh.',
            dsaPreset: DSA_HEAP_INSERT_2024,
          },
        },
        {
          id: 'dsa-l4-1-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra công thức chỉ số cha-con 1-based trong đề thi UET',
          narrative:
            'Rất nhiều thí sinh mất điểm vì nhầm sang công thức mảng 0-based (`2k + 1` / `2k + 2`). Hãy đối chiếu chỉ số `[k]` ngay trên mô hình heap bên phải.',
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Kiểm chứng chỉ số 1..N của Binary Max-Heap',
            dsaPreset: DSA_HEAP_INSERT_2024,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Trong Binary Max-Heap chỉ số từ 1 có 15 phần tử (`[1..15]`), con của nút tại chỉ số `6` nằm ở những chỉ số nào?',
            options: [
              {
                id: 'a',
                label: '12 và 13 (tính theo công thức 2k và 2k + 1)',
                explanation: 'Chính xác! Còn nút cha của `6` là `floor(6 / 2) = 3`.',
              },
              {
                id: 'b',
                label: '13 và 14 (nhầm sang công thức 0-based 2k+1 và 2k+2)',
                explanation: 'Công thức `2k + 1` và `2k + 2` chỉ dùng khi gốc nằm ở chỉ số `0`.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'dsa-l4-2',
      moduleId: 'dsa-m4',
      orderLabel: '4.2',
      title: 'Xóa cực đại (DelMax) & Thao tác Chìm (Sink)',
      subtitle: '24PriorityQueues.pdf · Chọn con lớn hơn, quy ước hòa con trái & Trace có `-`',
      slideRange: '24PriorityQueues.pdf (tr. 12–28) & Đề CK 2022–2024',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'dsa-l4-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Quy trình DelMax và bẫy bỏ quên phần tử cuối khi viết mảng kết quả',
          narrative:
            'Để thực hiện `delMax()`:\n1. Lưu giá trị cực đại ở `a[1]` để trả về.\n2. Đưa phần tử **cuối mảng `a[N]`** lên thay vào gốc `a[1]`, giảm kích thước heap xuống `N - 1` (gạch bỏ ô cuối).\n3. Gọi **`sink(1)`**: tại nút `k`, tìm **con lớn hơn** giữa `2k` và `2k+1` (nếu hai con bằng giá trị nhau, chọn **con trái `2k`**); nếu `a[k] < a[child]` thì hoán đổi rồi tiếp tục trượt xuống.\n\n**Mỗi tầng sink** tốn tối đa **2 phép so sánh** $\\Rightarrow$ tối đa $2 \\lfloor \\log_2 N \\rfloor$ phép so sánh.',
          workedExamples: [
            {
              id: 'dsa-we-heap-del-2024',
              title: 'Ví dụ mẫu · DelMax trên Max-Heap gốc 2024: - 9 8 7 2 4 3',
              problemStatement:
                'Xuất phát độc lập từ `- 9 8 7 2 4 3`, thực hiện 1 lần `delMax()`. Viết mảng kết quả gồm ký hiệu `-` ở vị trí 0.',
              steps: [
                {
                  label: 'Đổi cuối lên gốc và thu gọn N từ 6 về 5',
                  markdownLatex:
                    'Lấy `9` ra, chép `a[6] = 3` lên `a[1]` $\\to$ tạm thời là `[-, 3, 8, 7, 2, 4]`.',
                },
                {
                  label: 'Sink(1)',
                  markdownLatex:
                    'Hai con của `[1]=3` là `[2]=8` và `[3]=7`; chọn con lớn hơn `8` để đổi $\\to$ `[-, 8, 3, 7, 2, 4]`. Tiếp theo xét hai con của `[2]=3` là `[4]=2` và `[5]=4`: chọn `4` để đổi $\\to$ **`[-, 8, 4, 7, 2, 3]`** (Đề CK 2024).',
                },
              ],
              conclusion: 'Kết quả là `- 8 4 7 2 3` (trả về cực đại `9`).',
            },
          ],
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Lab Binary Max-Heap: DelMax & Sink',
            caption: 'Quan sát từng bước Sink(1) trên bản sao độc lập `- 9 8 7 2 4 3`.',
            dsaPreset: DSA_HEAP_DELETE_2024,
          },
        },
        {
          id: 'dsa-l4-2-s2',
          phaseLabel: 'Thực hành',
          title: 'Tự nhập mảng Heap sau lệnh delMax()',
          narrative:
            'Đọc lại từng bước sink ở bàn mô phỏng rồi gõ đầy đủ dãy trạng thái cuối cùng kèm dấu `-` ở chỉ số `0`.',
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Thực hành DelMax 2024',
            dsaPreset: DSA_HEAP_DELETE_2024,
          },
          challenge: {
            type: 'dsa-trace',
            prompt:
              'Xuất phát từ Max-Heap `- 9 8 7 2 4 3`, thực hiện một lệnh `delMax()`. Hãy nhập mảng kết quả sau khi hoàn tất `sink`, bắt đầu bằng ký hiệu `-` (ví dụ `- 8 ...`):',
            hints: [
              'Đưa phần tử cuối `3` lên gốc `[1]` trước rồi giảm còn 5 phần tử.',
              '`3` đổi với con lớn `8` ở `[2]`, sau đó `3` đổi tiếp với `4` ở `[5]`.',
            ],
            solutionSummary: '- 8 4 7 2 3',
            grading: {
              kind: 'sequence',
              expected: '- 8 4 7 2 3',
            },
          },
        },
      ],
    },
    {
      id: 'dsa-l4-3',
      moduleId: 'dsa-m4',
      orderLabel: '4.3',
      title: 'Bottom-up Heapify O(N) & Heapsort tại chỗ',
      subtitle: '24PriorityQueues.pdf · Tại sao chạy ngược từ ⌊N/2⌋ về 1 lại tuyến tính O(N)',
      slideRange: '24PriorityQueues.pdf (tr. 29–48)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'dsa-l4-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Dựng Heap O(N) và Hai pha của Heapsort tại chỗ',
          narrative:
            'Thay vì chèn từng phần tử tốn $O(N \\log N)$, **thuật toán Bottom-up Heapify (Floyd)** bỏ qua tất cả nút lá (từ $\\lfloor N/2 \\rfloor + 1$ đến $N$) và chỉ gọi **`sink(k)` chạy ngược từ $k = \\lfloor N/2 \\rfloor$ về $1$** $\\Rightarrow$ tổng số phép so sánh bị chặn bởi $< 2N$, tức **$O(N)$ tuyến tính**!\n\nSau đó, **Heapsort tại chỗ** lặp đổi `a[1]` (max) với `a[n--]` rồi `sink(1, n)` cho tới `n = 1` $\\Rightarrow O(N \\log N)$ worst-case, $O(1)$ bộ nhớ phụ, **KHÔNG ổn định**.',
          workedExamples: [
            {
              id: 'dsa-we-heapify',
              title: 'Ví dụ mẫu · Bottom-up Heapify mảng [2, 4, 9, 3, 8, 7]',
              problemStatement:
                'Dựng Max-Heap từ dưới lên trên 6 phần tử `- 2 4 9 3 8 7`.',
              steps: [
                {
                  label: 'Bắt đầu từ k = floor(6/2) = 3 về 1',
                  markdownLatex:
                    '`k = 3`: `sink(3)` thấy `9 > 7` nên giữ nguyên. `k = 2`: `a[2]=4` so với con `[4]=3, [5]=8` $\\to$ đổi `4` với `8` thành `- 2 8 9 3 4 7`.',
                },
                {
                  label: 'Hoàn tất tại k = 1',
                  markdownLatex:
                    '`k = 1`: `a[1]=2` đổi với con lớn `[3]=9`, rồi `2` đổi tiếp với `[6]=7` $\\to$ **`- 9 8 7 3 4 2`** (24PriorityQueues.pdf).',
                },
              ],
              conclusion: 'Mảng Max-Heap thu được là `- 9 8 7 3 4 2`.',
            },
          ],
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Lab Bottom-up Heapify [2, 4, 9, 3, 8, 7]',
            dsaPreset: {
              kind: 'dsa-sort-heap',
              input: {
                mode: 'heap',
                action: 'heapify',
                keys: [2, 4, 9, 3, 8, 7],
              },
            },
          },
        },
        {
          id: 'dsa-l4-3-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm chứng kết quả Bottom-up Heapify 1-based',
          narrative:
            'Lưu ý rằng một mảng chưa phải Max-Heap (`[2, 4, 9, 3, 8, 7]`) phải chạy **Heapify** trước rồi mới thực hiện được `insert` hoặc `delMax`.',
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Thực hành Heapify 1-based',
            dsaPreset: {
              kind: 'dsa-sort-heap',
              input: {
                mode: 'heap',
                action: 'heapify',
                keys: [2, 4, 9, 3, 8, 7],
              },
            },
          },
          challenge: {
            type: 'dsa-trace',
            prompt:
              'Thực hiện Bottom-up Heapify trên dãy đầu vào `2 4 9 3 8 7` (chỉ số 1..6). Nhập mảng Max-Heap sau khi hoàn tất, bắt đầu bằng dấu `-`:',
            hints: [
              'Chỉ cần gọi `sink` cho các chỉ số từ `k = 3` lùi về `k = 1`.',
              'Tại `k = 2`, `4` đổi với `8`; tại `k = 1`, `2` đổi với `9` rồi đổi tiếp với `7`.',
            ],
            solutionSummary: '- 9 8 7 3 4 2',
            grading: {
              kind: 'sequence',
              expected: '- 9 8 7 3 4 2',
            },
          },
        },
      ],
    },
  ],
};
