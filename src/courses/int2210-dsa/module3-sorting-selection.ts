import { ModuleSpec } from '../../domain/types';
import { DSA_SORT_STABILITY_2024 } from './presets';

export const INT2210_MODULE_3: ModuleSpec = {
  id: 'dsa-m3',
  order: 3,
  title: 'Các thuật toán Sắp xếp & Chọn phần tử',
  sourceFile: '21ElementarySorts.pdf · 22Mergesort.pdf · 23Quicksort.pdf · Đề CK 2022–2024',
  description:
    'Phân biệt tính ổn định và tại chỗ của Selection, Insertion, Mergesort, Hoare Quicksort, giải bài toán tối ưu mảng gần như đã sắp xếp, tìm hạng k bằng Quickselect và Counting Sort.',
  lessons: [
    {
      id: 'dsa-l3-1',
      moduleId: 'dsa-m3',
      orderLabel: '3.1',
      title: 'Selection, Insertion Sort & Bài toán mảng gần như đã sắp xếp',
      subtitle: '21ElementarySorts.pdf · O(N²) tổng quát vs O(N + M log M) cho N = 10^8, M = 1.000',
      slideRange: '21ElementarySorts.pdf (tr. 1–38)',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'dsa-l3-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Tại sao Insertion Sort ổn định và chạy tuyến tính trên mảng gần sắp?',
          narrative:
            '- **Selection Sort**: luôn quét phần còn lại tìm `min` rồi đổi chỗ với `a[i]` $\\Rightarrow$ luôn tốn $\\sim N^2 / 2$ phép so sánh bất kể đầu vào, và **KHÔNG ổn định** (vì hoán đổi khoảng cách xa có thể nhảy qua phần tử bằng khóa).\n- **Insertion Sort**: chèn `a[i]` ngược về bên trái và **chỉ dịch khi `a[j] > key`** (không dịch khi bằng `=`): giữ nguyên thứ tự tương đối các phần tử bằng khóa $\\Rightarrow$ **ổn định**, số lần dịch đúng bằng số cặp nghịch thế (**inversions**), chỉ tốn $\\sim N$ nếu mảng đã sắp.\n\n**Bài toán thiết kế thuật toán kinh điển**: Mảng có $N = 10^8$ phần tử trong đó $N - M$ phần tử đầu đã sắp tăng sẵn, chỉ $M = 1{,}000$ phần tử cuối bị xáo trộn. Tách & sắp $M$ phần tử cuối trong $O(M \\log M)$ rồi **trộn lùi từ phải sang trái** vào lại mảng gốc đạt **$O(N + M \\log M)$** thời gian và **$O(M)$** bộ nhớ phụ!',
          workedExamples: [
            {
              id: 'dsa-we-almost-sorted',
              title: 'Ví dụ mẫu · Ước lượng chi phí với N = 10^8 và M = 1.000',
              problemStatement:
                'So sánh chi phí Insertion Sort trực tiếp vs tách mảng phụ + trộn lùi khi $M = 1{,}000$ phần tử cuối đều nhỏ hơn toàn bộ $N - M$ phần tử đầu.',
              steps: [
                {
                  label: 'Insertion Sort trực tiếp',
                  markdownLatex:
                    'Mỗi phần tử trong $M = 1{,}000$ số cuối phải dịch qua $N - M \\approx 10^8$ ô $\\Rightarrow 10^{11}$ phép dịch (quá chậm!).',
                },
                {
                  label: 'Tách M phần tử cuối + Sắp xếp + Trộn lùi O(N)',
                  markdownLatex:
                    'Sắp $1{,}000$ số tốn $\\approx 10{,}000$ phép; trộn lùi hai nửa $[0..N-M-1]$ và mảng phụ $[0..M-1]$ ghi vào $[0..N-1]$ tốn đúng $N = 10^8$ bước $\\Rightarrow$ nhanh hơn gấp $1{,}000$ lần, bộ nhớ phụ chỉ tốn $1{,}000$ ô (21ElementarySorts.pdf).',
                },
              ],
              conclusion:
                'Thời gian $O(N + M \\log M)$ và bộ nhớ phụ $O(M)$ là đáp án chuẩn mực khi đề thi hỏi bài toán mảng gần như đã sắp ở đoạn đầu.',
            },
          ],
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Lab Sắp xếp: Quan sát dịch chuyển và Tính ổn định',
            caption: 'Thử chạy Insertion Sort để thấy cặp bằng khóa giữ nguyên thứ tự gốc.',
            dsaPreset: DSA_SORT_STABILITY_2024,
          },
        },
        {
          id: 'dsa-l3-1-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra đếm cặp nghịch thế và độ phức tạp Insertion Sort',
          narrative:
            'Mỗi lần Insertion Sort hoán đổi cặp kề nhau, số cặp nghịch thế (inversion) giảm đi đúng $1$. Chạy Insertion Sort trên `[4, 1, 3, 2]` ở bàn thực hành để đối chiếu số bước dịch.',
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Lab Đếm cặp nghịch thế với Insertion Sort [4, 1, 3, 2]',
            dsaPreset: {
              kind: 'dsa-sort-heap',
              input: {
                mode: 'sort',
                algorithm: 'insertion',
                entries: [
                  { id: 'x1', primary: 4, secondary: '#1' },
                  { id: 'x2', primary: 1, secondary: '#2' },
                  { id: 'x3', primary: 3, secondary: '#3' },
                  { id: 'x4', primary: 2, secondary: '#4' },
                ],
                seed: 17,
              },
            },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Cho mảng nhỏ `[4, 1, 3, 2]`. Đếm chính xác số cặp nghịch thế (cặp chỉ số $i < j$ sao cho $a[i] > a[j]$):',
            targetValue: 4,
            tolerance: 0,
            hints: [
              'Liệt kê từng phần tử đứng trước lớn hơn phần tử đứng sau: `(4, 1), (4, 3), (4, 2)` và `(3, 2)`.',
            ],
            commonMistakeHints: [
              {
                wrongValue: 3,
                coachMessage: 'Đừng quên cặp `(3, 2)` ở hai phần tử cuối ngoài 3 cặp bắt đầu bằng `4`!',
              },
            ],
            solutionSummary: '4 cặp nghịch thế: (4,1), (4,3), (4,2), (3,2).',
            solutionLatex: '\\text{Inversions} = |\\{(4,1), (4,3), (4,2), (3,2)\\}| = 4',
          },
        },
      ],
    },
    {
      id: 'dsa-l3-2',
      moduleId: 'dsa-m3',
      orderLabel: '3.2',
      title: 'Mergesort ổn định & Phân tích chia để trị N log N',
      subtitle: '22Mergesort.pdf · Chia đôi, trộn ổn định ≤ và bộ nhớ phụ O(N)',
      slideRange: '22Mergesort.pdf (tr. 1–42) & Đề CK 2024',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'dsa-l3-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Điều kiện cốt lõi giúp Mergesort giữ được tính ổn định và chặn trên 6N lg N',
          narrative:
            '**Mergesort** chia đôi mảng liên tiếp $\\log_2 N$ tầng, mỗi tầng trộn tất cả $N$ phần tử $\\Rightarrow$ đảm bảo **$O(N \\log N)$ trong cả trường hợp xấu nhất**, với mảng phụ `aux[]` kích thước **$O(N)$**.\n\nĐể Mergesort **ổn định**, khi `aux[i]` và `aux[j]` **bằng nhau**, ta **phải lấy phần tử bên nửa trái `aux[i]` trước** (`aux[i].key <= aux[j].key`).',
          workedExamples: [
            {
              id: 'dsa-we-merge-count',
              title: 'Ví dụ mẫu · Liên hệ lại bài đếm 4N + 2C trên từng lần merge',
              problemStatement:
                'Vì sao Mergesort trên $N$ phần tử cần tối đa $\\sim 6 N \\log_2 N$ lượt truy cập mảng?',
              steps: [
                {
                  label: 'Từng lệnh merge cỡ m',
                  markdownLatex:
                    'Mỗi lệnh `merge` cỡ $m$ cần $2m$ (chép `aux`) + $\\le 2m$ (ghi lại `a`) + tối đa $2m$ (đọc để so sánh) $\\le 6m$ lượt truy cập (hay chính xác $4m + 2C$).',
                },
                {
                  label: 'Cộng qua log₂ N tầng đệ quy',
                  markdownLatex:
                    'Mỗi tầng đệ quy có tổng kích thước các mảng con bằng $N$, nhân với $\\log_2 N$ tầng $\\Rightarrow \\le 6N \\log_2 N$ lượt truy cập mảng (22Mergesort.pdf).',
                },
              ],
              conclusion:
                'Con số $6 N \\log_2 N$ của Sedgewick bắt nguồn trực tiếp từ công thức $4m + 2C$ khi $C \\approx m$.',
            },
          ],
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Lab Mergesort Ổn định',
            caption: 'Chọn Mergesort và chạy từng bước để xem các bản ghi đồng khóa giữ nguyên thứ tự trái -> phải.',
            dsaPreset: DSA_SORT_STABILITY_2024,
          },
        },
        {
          id: 'dsa-l3-2-s2',
          phaseLabel: 'Gỡ bẫy',
          title: 'Kiểm tra điều kiện bất đẳng thức giữ tính ổn định khi trộn',
          narrative:
            'Chỉ thay đổi dấu `<` thành `<=` ở câu lệnh rẽ nhánh khi trộn hai mảng con có thể âm thầm phá hỏng tính ổn định của cả thuật toán.',
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Đối chiếu thứ tự bản ghi bằng khóa ở Mergesort',
            dsaPreset: DSA_SORT_STABILITY_2024,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Nếu sửa nhánh lấy nửa trái trong hàm trộn từ `if (aux[j] < aux[i]) a[k] = aux[j++]; else a[k] = aux[i++];` thành `if (aux[j] <= aux[i]) a[k] = aux[j++];`, tính chất nào bị phá vỡ?',
            options: [
              {
                id: 'a',
                label: 'Tính đúng đắn của thứ tự tăng dần',
                explanation: 'Mảng vẫn tăng dần đúng, chỉ thứ tự giữa các phần tử bằng khóa bị đảo.',
              },
              {
                id: 'b',
                label: 'Tính ổn định (Stability) vì phần tử nửa phải nhảy lên trước phần tử bằng nó ở nửa trái',
                explanation:
                  'Chuẩn xác! Lấy phần tử nửa phải trước khi bằng khóa sẽ làm đảo thứ tự gốc giữa hai phần tử đồng khóa.',
              },
              {
                id: 'c',
                label: 'Độ phức tạp từ O(N log N) lên O(N²)',
                explanation: 'Số tầng đệ quy và chi phí mỗi tầng vẫn là $O(N \\log N)$.',
              },
            ],
            correctOptionId: 'b',
          },
        },
      ],
    },
    {
      id: 'dsa-l3-3',
      moduleId: 'dsa-m3',
      orderLabel: '3.3',
      title: 'Hoare Quicksort, Xáo trộn ngẫu nhiên & 3-Way Quicksort',
      subtitle: '23Quicksort.pdf · Tại sao phải Shuffle & bẫy khóa trùng hàng loạt',
      slideRange: '23Quicksort.pdf (tr. 1–46)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'dsa-l3-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Hai cạm bẫy O(N²) của Quicksort kinh điển và cách khắc phục bằng 3-Way Partition',
          narrative:
            'Quicksort phân hoạch **tại chỗ** ($O(\\log N)$ ngăn xếp gọi đệ quy) và trung bình tốn **~1.39 N log₂ N** phép so sánh. Tuy nhiên có **2 bẫy O(N²)**:\n1. **Mảng đã sắp / sắp ngược** khi chọn chốt cố định `a[lo]`: giải pháp là **Knuth Shuffle** $O(N)$ trước khi chia.\n2. **Nhiều khóa trùng nhau**: dùng **3-Way Quicksort** chia `[lo..hi]` thành 3 vùng: `< v` (`[lo..lt-1]`), `== v` (`[lt..gt]`), `> v` (`[gt+1..hi]`), đạt tuyến tính $O(N)$ khi ít giá trị khóa phân biệt.',
          workedExamples: [
            {
              id: 'dsa-we-3way-quicksort',
              title: 'Ví dụ mẫu · Phân hoạch 3 nhánh (Dijkstra) trên [4, 2, 4, 1, 4, 3] với v = 4',
              problemStatement:
                'Cho mảng `a = [4, 2, 4, 1, 4, 3]`. Mô phỏng các con trỏ `lt, i, gt` của phân hoạch 3 nhánh quanh pivot `v = a[0] = 4`.',
              steps: [
                {
                  label: 'Khởi tạo lt = 0, i = 1, gt = 5 (v = 4)',
                  markdownLatex:
                    '`a[1]=2 < 4` $\\Rightarrow$ đổi `a[0]` với `a[1]`, tăng `lt=1, i=2`: `[2, 4, 4, 1, 4, 3]`. Tiếp `a[2]=4 == v` $\\Rightarrow i=3$.',
                },
                {
                  label: 'Hoàn tất phân hoạch',
                  markdownLatex:
                    '`a[3]=1 < 4`: đổi `a[1]` với `a[3]`, `lt=2, i=4` $\\to [2, 1, 4, 4, 4, 3]$. `a[4]=4`: `i=5`. `a[5]=3 < 4`: đổi `a[2]` với `a[5]` $\\to$ **`[2, 1, 3 | 4, 4, 4]`** (`lt=3, gt=5`). Ba phần tử `4` được khóa vĩnh viễn và **không tham gia đệ quy nữa** (23Quicksort.pdf)!',
                },
              ],
              conclusion:
                'Dải bằng pivot `[3..5]` được loại bỏ hoàn toàn trong 1 lượt quét tuyến tính $O(N)$.',
            },
          ],
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Lab Quicksort Hoare (có Seed Shuffle)',
            caption: 'Chuyển thuật toán sang Quicksort Hoare để quan sát bước xáo trộn theo seed và sự mất ổn định.',
            dsaPreset: {
              kind: 'dsa-sort-heap',
              input: {
                mode: 'sort',
                algorithm: 'quick',
                entries: DSA_SORT_STABILITY_2024.input.mode === 'sort' ? DSA_SORT_STABILITY_2024.input.entries : [],
                seed: 17,
              },
            },
          },
        },
        {
          id: 'dsa-l3-3-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra nhận diện bẫy Quicksort trên dữ liệu ít khóa phân biệt',
          narrative:
            'So sánh trực tiếp hành vi của Hoare, Lomuto và Dijkstra 3-Way khi hàng triệu bản ghi cùng mang một tập nhỏ giá trị khóa.',
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Thử nghiệm Quicksort trên khóa lặp',
            dsaPreset: DSA_SORT_STABILITY_2024,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Mảng gồm $N = 10^6$ sinh viên chỉ mang điểm chữ thuộc 4 mức `{A, B, C, D}`. Thuật toán so sánh nào dưới đây chạy **nhanh nhất và tiệm cận $O(N)$ thực sự** mà vẫn tại chỗ?',
            options: [
              {
                id: 'a',
                label: '3-Way Quicksort (phân hoạch Dijkstra lt/i/gt)',
                explanation:
                  'Chính xác! Khi chỉ có $k = 4$ khóa phân biệt, entropy $H$ nhỏ nên 3-way Quicksort gom từng lớp khóa bằng nhau chỉ sau $O(kN) = O(N)$ phép so sánh với bộ nhớ phụ $O(\\log N)$.',
              },
              {
                id: 'b',
                label: 'Lomuto Quicksort dồn phần tử `<= pivot` về bên trái',
                explanation:
                  'Khi mọi phần tử bằng nhau, Lomuto cắt thành `(N-1)` và `0`, suy biến thành $O(N^2)$!',
              },
              {
                id: 'c',
                label: 'Heapsort tại chỗ',
                explanation: 'Heapsort vẫn mất $O(N \\log N)$ phép so sánh vì sink không gộp vùng khóa trùng.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'dsa-l3-4',
      moduleId: 'dsa-m3',
      orderLabel: '3.4',
      title: 'Tìm hạng k (Quickselect), Counting Sort & Sắp xếp nhiều khóa ổn định',
      subtitle: '23Quicksort.pdf · Đề CK 2022–2024 · Tìm điểm chuẩn k thí sinh & Sắp Nhóm → Tên',
      slideRange: '23Quicksort.pdf (tr. 30–50) & Đề CK 2023–2024',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'dsa-l3-4-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Tìm phần tử hạng k giảm dần & Bẫy khóa trùng bằng Counting Sort 0–30',
          narrative:
            'Với bài toán *"Tìm điểm chuẩn của $k$ thí sinh cao điểm nhất trên thang 0.0–30.0 (làm tròn 0.1)"*:\n- **Quickselect 3-nhánh (kỳ vọng $O(N)$)**: phân hoạch giảm dần quanh chốt ngẫu nhiên thành `> v`, `== v`, `< v`. Xử lý an toàn mọi điểm trùng nhau ở cả 2 biên.\n- **Counting Sort 301 ô (`0..300`)**: quy đổi `Math.round(score * 10)`, đếm `freq[]` và duyệt ngược từ `300` về `0` $\\Rightarrow$ **$O(N + 301)$** xác định 100%.\n- **Mẹo đa tiêu chí (Nhóm, Tên)**: sắp theo khóa phụ `Tên` trước, rồi sắp theo khóa chính `Nhóm` bằng thuật toán **ổn định**!',
          workedExamples: [
            {
              id: 'dsa-we-rank-counting',
              title: 'Ví dụ mẫu · 3 thí sinh có điểm trùng [0, 30, 30] với hạng k = 1, 2, 3',
              problemStatement:
                'Dùng bảng đếm `freq[0..300]` để xác định điểm của thí sinh đứng hạng 1, hạng 2 và hạng 3 từ cao xuống thấp.',
              steps: [
                {
                  label: 'Ghi tần suất vào các ô 0..300',
                  markdownLatex:
                    '`freq[300] = 2` (ứng với hai điểm `30.0`), `freq[0] = 1` (ứng với `0.0`), mọi ô khác bằng `0`.',
                },
                {
                  label: 'Duyệt ngược từ t = 300 xuống 0',
                  markdownLatex:
                    'Tại `t = 300` có `freq = 2`: cả `k = 1` và `k = 2` đều thỏa `k <= 2` nên cùng trả về `30.0`! Đến `k = 3`, sau khi trừ `freq[300] = 2` còn `k = 1`, gặp `t = 0` trả về `0.0` (23Quicksort.pdf).',
                },
              ],
              conclusion:
                'Counting Sort tự nhiên xử lý chính xác mọi trường hợp nhiều thí sinh đồng điểm ở biên `0` và `30` trong thời gian tuyến tính $O(N)$.',
            },
          ],
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Lab Quickselect & Counting Sort 0–30',
            dsaPreset: {
              kind: 'dsa-sort-heap',
              input: {
                mode: 'select',
                entries: [
                  { id: 'TS1', primary: 0, secondary: 'Điểm 0' },
                  { id: 'TS2', primary: 30, secondary: 'Điểm 30a' },
                  { id: 'TS3', primary: 30, secondary: 'Điểm 30b' },
                ],
                rank: 2,
                seed: 17,
              },
            },
          },
        },
        {
          id: 'dsa-l3-4-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra chiến lược sắp xếp hai lượt ổn định (Lớp, Họ tên)',
          narrative:
            'Hãy kiểm chứng trên bàn thực hành cách giữ nguyên thứ tự phụ khi sắp xếp bản ghi có cùng khóa chính.',
          workbench: {
            kind: 'dsa-sort-heap',
            title: 'Kiểm chứng Sắp xếp ổn định theo Nhóm',
            dsaPreset: DSA_SORT_STABILITY_2024,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Muốn sắp xếp danh sách sinh viên tăng dần theo `(Lớp, Họ tên)` (ưu tiên `Lớp`, cùng lớp xếp theo `Họ tên`) mà giữ nguyên hiệu lực hai lượt sắp xếp, cách nào dưới đây ĐÚNG?',
            options: [
              {
                id: 'a',
                label: 'Sắp xếp theo `Lớp` trước (bất kỳ thuật toán nào), rồi sắp theo `Họ tên` bằng Quicksort',
                explanation: 'Sai! Lượt sau sắp theo `Họ tên` sẽ phá tan trật tự `Lớp` đã sắp trước đó.',
              },
              {
                id: 'b',
                label: 'Sắp theo `Họ tên` trước, sau đó sắp theo `Lớp` bằng thuật toán **ổn định** (như Mergesort)',
                explanation:
                  'Chính xác! Vì Mergesort ổn định, những sinh viên cùng `Lớp` vẫn bảo toàn thứ tự `Họ tên` đã xếp ở lượt 1.',
              },
              {
                id: 'c',
                label: 'Sắp theo `Họ tên` trước, sau đó sắp theo `Lớp` bằng Heapsort',
                explanation: 'Heapsort **không ổn định** nên thứ tự `Họ tên` trong cùng một lớp có thể bị xáo trộn.',
              },
            ],
            correctOptionId: 'b',
          },
        },
      ],
    },
  ],
};
