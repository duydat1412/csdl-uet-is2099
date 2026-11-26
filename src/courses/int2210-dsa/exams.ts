import { ExamPaperSpec } from '../../platform/types';

export const INT2210_EXAMS: ExamPaperSpec[] = [
  {
    id: 'INT2210-DE01',
    code: 'INT2210-DE01',
    title: 'Đề luyện tổng hợp Tự luận số 01 (Chuẩn Đề 2022–2023)',
    durationMinutes: 95,
    semesterLabel: 'Học kỳ I · Đề tự luận 100% (7 bài)',
    description:
      'Bao phủ sink read/write 2022, Stack/Queue, Insertion Sort & ổn định đa khóa, Binary Heap 1-based, BST preorder 2022 & xóa M 2023, Hash mod 11 2023, cảm biến Union-Find và MST 2023.',
    mcqQuestions: [],
    writtenProblems: [
      {
        id: 'INT2210-DE01-q1',
        title: 'Câu 1 · Đếm truy cập mảng hàm sink(a, k, n) (Đề CK 2022)',
        topicTag: 'Độ phức tạp & Sink',
        totalPoints: 1.25,
        contextMarkdownLatex:
          'Cho hàm chìm phần tử trên Binary Max-Heap chỉ số `1..n`:\n```cpp\nvoid sink(int a[], int k, int n) {\n  while (2 * k <= n) {\n    int j = 2 * k;\n    if (j < n && a[j] < a[j + 1]) j++;\n    if (a[k] >= a[j]) break;\n    swap(a[k], a[j]); // đọc a[k], a[j] và ghi lại a[k], a[j]\n    k = j;\n  }\n}\n```',
        subparts: [
          {
            id: 'INT2210-DE01-q1-a',
            label: '1a',
            points: 0.25,
            prompt:
              'Với `n = 3`, `k = 1` và mảng `[ -, 9, 8, 7 ]`, hàm `sink` thực hiện chính xác bao nhiêu lần truy cập mảng `a[]`?',
            solutionMarkdownLatex:
              'Ở vòng lặp duy nhất `k = 1, j = 2`:\n- `a[2] < a[3]` đọc `a[2]` và `a[3]` (**2** lượt đọc).\n- `a[1] >= a[2]` (`9 >= 8`) đọc `a[1]` và `a[2]` (**2** lượt đọc) rồi `break`.\n\nTổng số lượt truy cập mảng $= 2 + 2 = 4$.',
            gradingNotes:
              '0.25đ nếu ghi đúng đáp án 4 lượt truy cập (2 lượt chọn con + 2 lượt so với cha rồi dừng).',
          },
          {
            id: 'INT2210-DE01-q1-b',
            label: '1b',
            points: 0.5,
            prompt:
              'Với `n = 3`, `k = 1` và mảng `[ -, 1, 8, 7 ]`, đếm chính xác số lần truy cập mảng và giải thích từng dòng.',
            solutionMarkdownLatex:
              '- `a[2] < a[3]` (`8 < 7` sai): **2** lượt đọc.\n- `a[1] >= a[2]` (`1 >= 8` sai): **2** lượt đọc.\n- `swap(a[1], a[2])`: **4** lượt (2 đọc + 2 ghi), đưa `k = 2` (`2*k = 4 > 3` dừng).\n\nTổng cộng $= 2 + 2 + 4 = 8$ lượt truy cập mảng.',
            gradingNotes:
              '0.25đ cho công thức 4 lượt hoán đổi (`swap`), 0.25đ cho đáp án tổng 8 lượt chính xác.',
          },
          {
            id: 'INT2210-DE01-q1-c',
            label: '1c',
            points: 0.5,
            prompt:
              'Đánh giá độ phức tạp thời gian theo $O(\\cdot)$ của `sink(a, 1, n)` trong trường hợp tốt nhất và xấu nhất theo $n$.',
            solutionMarkdownLatex:
              '- **Tốt nhất**: $O(1)$ (nút gốc đã $\\ge$ cả hai con, `break` ngay ở tầng đầu).\n- **Xấu nhất**: $O(\\log n)$ vì mỗi vòng lặp `k` tăng ít nhất gấp đôi (`k = 2k` hoặc `2k + 1`), đi qua tối đa $\\lfloor \\log_2 n \\rfloor$ tầng.',
            gradingNotes:
              '0.25đ cho mỗi trường hợp kèm giải thích đúng theo số tầng cây nhị phân hoàn chỉnh.',
          },
        ],
      },
      {
        id: 'INT2210-DE01-q2',
        title: 'Câu 2 · Stack, Queue & Đảo ngược cấu trúc tuyến tính',
        topicTag: 'Stack & Queue',
        totalPoints: 1.25,
        contextMarkdownLatex:
          'Quy ước Queue hiển thị **đầu hàng ở bên phải** (`enqueue` bên trái, `dequeue` bên phải) và Stack hiển thị **đỉnh ở bên phải**.',
        subparts: [
          {
            id: 'INT2210-DE01-q2-a',
            label: '2a',
            points: 0.5,
            prompt:
              'Cho Queue rỗng `q`. Thực hiện lần lượt `enqueue(4), enqueue(9), dequeue(), enqueue(2), dequeue()`. Viết dãy giá trị trả về và trạng thái cuối của `q`.',
            solutionMarkdownLatex:
              '- `enqueue(4)` $\\to [4]$; `enqueue(9)` $\\to [9, 4]$.\n- `dequeue()` rút **`4`** $\\to [9]$.\n- `enqueue(2)` $\\to [2, 9]$.\n- `dequeue()` rút **`9`** $\\to$ cuối cùng `q = [2]`.',
            gradingNotes: '0.25đ đúng thứ tự rút `4, 9`; 0.25đ đúng trạng thái cuối `[2]`.',
          },
          {
            id: 'INT2210-DE01-q2-b',
            label: '2b',
            points: 0.75,
            prompt:
              'Trình bày thuật toán đảo ngược toàn bộ phần tử trong Queue `q` khi chỉ được dùng thêm một Stack phụ `s`, đánh giá độ phức tạp thời gian và bộ nhớ.',
            solutionMarkdownLatex:
              '1. `while (!q.isEmpty()) s.push(q.dequeue());` (đẩy lần lượt sang Stack).\n2. `while (!s.isEmpty()) q.enqueue(s.pop());` (rút từ đỉnh Stack trả lại Queue).\n\nĐộ phức tạp thời gian $O(N)$ (mỗi phần tử qua Queue/Stack đúng 2 lần), bộ nhớ phụ $O(N)$ cho Stack `s`.',
            gradingNotes: '0.5đ cho thuật toán 2 vòng lặp đúng; 0.25đ phân tích đúng $O(N)$ time & space.',
          },
        ],
      },
      {
        id: 'INT2210-DE01-q3',
        title: 'Câu 3 · Insertion Sort & Sắp xếp ổn định theo (Nhóm, Tên)',
        topicTag: 'Sắp xếp & Ổn định',
        totalPoints: 1.25,
        contextMarkdownLatex:
          'Xét các thuật toán sắp xếp so sánh trên mảng khóa nguyên và bản ghi sinh viên gồm 2 trường `(Nhóm, Tên)`.',
        subparts: [
          {
            id: 'INT2210-DE01-q3-a',
            label: '3a',
            points: 0.75,
            prompt:
              'Mô phỏng từng lượt `i = 1..6` của thuật toán **Insertion Sort** tăng dần trên dãy `25 67 34 15 42 7 9`.',
            solutionMarkdownLatex:
              '- Ban đầu: `[25, 67, 34, 15, 42, 7, 9]`\n- `i=1 (67)`: `[25, 67, 34, 15, 42, 7, 9]`\n- `i=2 (34)`: `[25, 34, 67, 15, 42, 7, 9]`\n- `i=3 (15)`: `[15, 25, 34, 67, 42, 7, 9]`\n- `i=4 (42)`: `[15, 25, 34, 42, 67, 7, 9]`\n- `i=5 (7)`: `[7, 15, 25, 34, 42, 67, 9]`\n- `i=6 (9)`: **`[7, 9, 15, 25, 34, 42, 67]`**.',
            gradingNotes: '0.5đ cho các trạng thái trung gian chuẩn xác; 0.25đ cho kết quả cuối.',
          },
          {
            id: 'INT2210-DE01-q3-b',
            label: '3b',
            points: 0.5,
            prompt:
              'Chỉ được gọi thuật toán sắp xếp theo một khóa đơn mỗi lượt, trình bày cách sắp xếp danh sách sinh viên tăng dần theo `(Nhóm, Tên)` (ưu tiên `Nhóm` trước, cùng `Nhóm` tăng theo `Tên`).',
            solutionMarkdownLatex:
              '1. Sắp xếp toàn bộ danh sách tăng dần theo khóa phụ `Tên` (có thể dùng bất kỳ thuật toán sắp xếp đúng nào).\n2. Sắp xếp lại danh sách theo khóa chính `Nhóm` bằng một thuật toán **ổn định** (như **Mergesort** hoặc **Insertion Sort**) để bảo toàn trật tự `Tên` đã xếp ở bước 1 trong cùng mỗi `Nhóm`.',
            gradingNotes: '0.25đ cho đúng thứ tự `Tên` trước `Nhóm` sau; 0.25đ nêu rõ yêu cầu thuật toán ổn định ở bước 2.',
          },
        ],
      },
      {
        id: 'INT2210-DE01-q4',
        title: 'Câu 4 · Binary Max-Heap 1-based: Insert, DelMax & Heapify',
        topicTag: 'Priority Queue & Heap',
        totalPoints: 1.5,
        contextMarkdownLatex:
          'Heap dùng mảng chỉ số `1..N`, phần tử ở chỉ số `0` bỏ trống (`-`). Thứ tự chữ cái theo ASCII (`A < B < ... < Z`). Nếu hai con bằng nhau khi `sink`, ưu tiên chọn con trái.',
        subparts: [
          {
            id: 'INT2210-DE01-q4-a',
            label: '4a',
            points: 0.5,
            prompt: 'Xuất phát từ Max-Heap `- T S R A C B`, chèn thêm khóa `U` và viết mảng kết quả.',
            solutionMarkdownLatex:
              'Đặt `U` vào vị trí `[7]`: `[-, T, S, R, A, C, B, U]`. `U > R` (vị trí 3) $\\to$ đổi `[7]` và `[3]`: `[-, T, S, U, A, C, B, R]`. `U > T` (vị trí 1) $\\to$ đổi `[3]` và `[1]`: **`- U S T A C B R`**.',
            gradingNotes: '0.5đ cho mảng `- U S T A C B R` (nếu thiếu `-` ở vị trí 0 trừ 0.25đ).',
          },
          {
            id: 'INT2210-DE01-q4-b',
            label: '4b',
            points: 0.5,
            prompt: 'Tiếp tục từ mảng vừa thu được sau câu 4a, thực hiện 1 lần `delMax()` và viết mảng mới.',
            solutionMarkdownLatex:
              'Lấy `U` ra, đưa `R` ở cuối `[7]` lên `[1]` (còn 6 phần tử): `[-, R, S, T, A, C, B]`. Gọi `sink(1)`: hai con `[2]=S` và `[3]=T`, chọn con lớn `T` đổi với `R` $\\to$ `[-, T, S, R, A, C, B]`. `R` tại `[3]` lớn hơn con duy nhất `[6]=B` nên dừng. Kết quả: **`- T S R A C B`**.',
            gradingNotes: '0.5đ cho kết quả trở lại đúng `- T S R A C B` với đầy đủ các bước sink.',
          },
          {
            id: 'INT2210-DE01-q4-c',
            label: '4c',
            points: 0.5,
            prompt: 'Thực hiện **Bottom-up Heapify** để biến mảng đầu vào `- C A E H B G F` thành Max-Heap.',
            solutionMarkdownLatex:
              '$N = 7 \\Rightarrow$ chạy `sink(k)` từ $k = 3$ về $1$:\n- `k=3 (E)`: hai con `G, F` $\\to$ đổi `E` với `G`: `- C A G H B E F`.\n- `k=2 (A)`: hai con `H, B` $\\to$ đổi `A` với `H`: `- C H G A B E F`.\n- `k=1 (C)`: hai con `H, G` $\\to$ đổi `C` với `H`: **`- H C G A B E F`** (`C` lớn hơn `A, B` nên dừng).',
            gradingNotes: '0.25đ trình bày các bước từ `k=3` về `1`; 0.25đ cho kết quả `- H C G A B E F`.',
          },
        ],
      },
      {
        id: 'INT2210-DE01-q5',
        title: 'Câu 5 · Cây tìm kiếm nhị phân (BST): Duyệt 2022 & Xóa Hibbard 2023',
        topicTag: 'BST & Hibbard Deletion',
        totalPoints: 1.5,
        contextMarkdownLatex:
          'Xét hai bài toán độc lập trên BST chuẩn sử dụng khóa ký tự sắp theo thứ tự bảng chữ cái.',
        subparts: [
          {
            id: 'INT2210-DE01-q5-a',
            label: '5a',
            points: 0.75,
            prompt:
              '(Đề 2022) Chèn lần lượt các khóa `C, B, A, F, G, H, D, E` vào BST rỗng ban đầu. Vẽ/mô tả cấu trúc cây và ghi thứ tự duyệt **Preorder**, **Inorder**, **Postorder**.',
            solutionMarkdownLatex:
              'Gốc `C` (trái `B -> trái A`; phải `F` có trái `D -> phải E` và phải `G -> phải H`):\n- **Preorder**: **`C B A F D E G H`**\n- **Inorder**: `A B C D E F G H`\n- **Postorder**: `A B E D H G F C`.',
            gradingNotes: '0.25đ cho mỗi dãy duyệt chính xác.',
          },
          {
            id: 'INT2210-DE01-q5-b',
            label: '5b',
            points: 0.75,
            prompt:
              '(Đề 2023) Dựng BST từ dãy `M, B, D, C, A, S, H, P, E`. Cho biết số lần so sánh khóa tối đa khi tìm kiếm trên cây này, sau đó xóa khóa `M` theo thuật toán Hibbard và nêu gốc mới.',
            solutionMarkdownLatex:
              '- Đường đi dài nhất trên cây ban đầu là $M \\to B \\to D \\to H \\to E$ (5 nút) $\\Rightarrow$ số lần so sánh tối đa là **`5`**.\n- Khi xóa gốc `M`, tìm phần tử nhỏ nhất của cây con phải `S` $\\to$ nút kế nhiệm là **`P`**. Đưa `P` lên làm gốc mới (cây con phải của `P` cũ nối vào nhánh trái của `S`).',
            gradingNotes: '0.25đ đúng `5` lần so sánh; 0.5đ đúng phép thay thế nút kế nhiệm `P` làm gốc mới.',
          },
        ],
      },
      {
        id: 'INT2210-DE01-q6',
        title: 'Câu 6 · Bảng băm mod 11: Separate Chaining vs Linear Probing (Đề 2023)',
        topicTag: 'Bảng băm',
        totalPoints: 1.25,
        contextMarkdownLatex:
          'Cho bảng băm kích thước $M = 11$ với hàm băm $h(k) = k \\bmod 11$ và dãy khóa chèn lần lượt: `23, 56, 4, 88, 0, 17, 44, 12, 20, 38, 99`.',
        subparts: [
          {
            id: 'INT2210-DE01-q6-a',
            label: '6a',
            points: 0.5,
            prompt:
              'Vẽ trạng thái bảng băm theo **Separate Chaining** (quy ước chèn phần tử mới vào **đầu danh sách** tại mỗi bucket).',
            solutionMarkdownLatex:
              '- `[0]`: `99 -> 44 -> 0 -> 88`\n- `[1]`: `12 -> 56 -> 23`\n- `[4]`: `4`\n- `[5]`: `38`\n- `[6]`: `17`\n- `[9]`: `20`\nCác bucket còn lại (`2, 3, 7, 8, 10`) rỗng (`null`).',
            gradingNotes: '0.5đ cho đúng danh sách từng bucket theo thứ tự chèn đầu danh sách.',
          },
          {
            id: 'INT2210-DE01-q6-b',
            label: '6b',
            points: 0.75,
            prompt:
              'Xây dựng bảng băm theo **Linear Probing** và tính số lần thăm dò khi chèn khóa cuối cùng `99`.',
            solutionMarkdownLatex:
              'Bảng `0..10` thu được:\n`[0]=88, [1]=23, [2]=56, [3]=0, [4]=4, [5]=44, [6]=17, [7]=12, [8]=38, [9]=20, [10]=99`.\nKhóa `99` có $h(99) = 0$, phải dò qua các ô `0, 1, ..., 10` $\\Rightarrow$ tốn **`11`** lần thăm dò.',
            gradingNotes: '0.5đ cho bảng 11 ô chính xác; 0.25đ tính đúng 11 lần dò cho `99`.',
          },
        ],
      },
      {
        id: 'INT2210-DE01-q7',
        title: 'Câu 7 · Mạng cảm biến Union-Find & Cây khung nhỏ nhất MST (Đề 2023)',
        topicTag: 'Union-Find & MST',
        totalPoints: 2,
        contextMarkdownLatex:
          'Bài toán kết nối mạng trạm phát sóng và mạng truyền tải trọng số.',
        subparts: [
          {
            id: 'INT2210-DE01-q7-a',
            label: '7a',
            points: 1,
            prompt:
              'Cho 4 cảm biến đặt tại tọa độ `(0,0)`, `(1,0)`, `(10,0)`, `(11,0)` với bán kính phủ sóng hai chiều $r = 1$ (hai cảm biến nối được nếu khoảng cách Euclid $\\le r$). Dùng **Weighted Quick-Union** để ghép nối các cặp đạt chuẩn, nêu số thành phần liên thông còn lại và giải thích độ phức tạp.',
            solutionMarkdownLatex:
              '- Khoảng cách `(0,0)–(1,0)` bằng $1 \\le r$ và `(10,0)–(11,0)` bằng $1 \\le r$, còn khoảng cách giữa cụm trái `{0,1}` và cụm phải `{10,11}` tối thiểu là $9 > 1$.\n- Sau khi hợp `(0,1)` và `(2,3)`, số thành phần liên thông còn lại là **`2`** (`{0,1}` và `{2,3}`).\n- Weighted Quick-Union đảm bảo chiều cao cây $\\le \\log_2 N$ nên mỗi phép nối tốn $O(\\log N)$ ($O(\\alpha(N))$ nếu kèm nén đường).',
            gradingNotes: '0.5đ xác định đúng 2 thành phần liên thông; 0.5đ trình bày Union-Find hợp lý và độ phức tạp.',
          },
          {
            id: 'INT2210-DE01-q7-b',
            label: '7b',
            points: 1,
            prompt:
              '(Đề 2023 Câu 6) Cho đồ thị vô hướng 6 đỉnh `0..5` với 10 cạnh `(0,3,5), (0,5,9), (1,2,7), (1,4,3), (1,5,4), (2,3,2), (2,4,8), (3,4,8), (3,5,6), (4,5,1)`. Trình bày từng cạnh được kết nạp theo **Prim** (xuất phát từ `0`) và **Kruskal**, tính tổng trọng số MST.',
            solutionMarkdownLatex:
              '- **Prim (từ `0`)**: `(0,3,5) -> (3,2,2) -> (3,5,6) -> (5,4,1) -> (4,1,3)`.\n- **Kruskal (tăng dần trọng số)**: `(4,5,1) -> (2,3,2) -> (1,4,3)` (loại `(1,5,4)` vì cùng thành phần `{1,4,5}`) `-> (0,3,5) -> (3,5,6)`.\n\nCả hai thuật toán đều cho cùng 5 cạnh với tổng trọng số MST $= 1 + 2 + 3 + 5 + 6 =$ **`17`**.',
            gradingNotes: '0.4đ cho trace Prim; 0.4đ cho trace Kruskal có giải thích loại `(1,5,4)`; 0.2đ đúng tổng `17`.',
          },
        ],
      },
    ],
  },
  {
    id: 'INT2210-DE02',
    code: 'INT2210-DE02',
    title: 'Đề luyện tổng hợp Tự luận số 02 (Chuẩn Đề 2024)',
    durationMinutes: 90,
    semesterLabel: 'Học kỳ I · Đề tự luận 100% (8 bài)',
    description:
      'Sát cấu trúc Đề CK 2024: đếm truy cập merge 18 vs 22, Queue đầu phải & đảo ngược 1 Stack, 2 bài Heap độc lập, AVL xoay kép trung gian, Linear Probing bảng đầy, hạng điểm 0–30, BFS 6 đảo và Dijkstra đa nguồn + nhiên liệu lượt về.',
    mcqQuestions: [],
    writtenProblems: [
      {
        id: 'INT2210-DE02-q1',
        title: 'Câu 1 · Đếm chính xác thao tác mảng của merge 2024',
        topicTag: 'Phân tích thuật toán',
        totalPoints: 1,
        contextMarkdownLatex:
          'Xét hàm `merge(a, aux, lo, mid, hi)` chuẩn Sedgewick: bước 1 chép `a[lo..hi]` sang `aux[lo..hi]`, bước 2 trộn lại vào `a[lo..hi]` bằng hai nhánh kiểm tra cạn nửa (`i > mid`, `j > hi`) trước khi so sánh `aux[j] < aux[i]`.',
        subparts: [
          {
            id: 'INT2210-DE02-q1-a',
            label: '1a',
            points: 0.5,
            prompt:
              'Với $N = 4$, mảng `a = [2, 3, 4, 1]` (nửa trái `[2, 3, 4]`, nửa phải `[1]`), tính chính xác số lần truy cập mảng (`a[]` và `aux[]`).',
            solutionMarkdownLatex:
              'Chép vào `aux`: $2N = 8$. Nửa phải chỉ có `1 < 2` nên ngay phép so sánh đầu tiên (`C = 1`, tốn `2` đọc) đưa `1` về `a[0]` rồi `j > hi` $\\Rightarrow$ 3 số `2, 3, 4` chép thẳng không so sánh. Tổng truy cập $= 4N + 2C = 4(4) + 2(1) =$ **`18`**.',
            gradingNotes: '0.25đ cho công thức $4N + 2C$ hoặc đếm đúng $C = 1$; 0.25đ ra kết quả `18`.',
          },
          {
            id: 'INT2210-DE02-q1-b',
            label: '1b',
            points: 0.5,
            prompt:
              'Với cùng hàm `merge` theo đúng quy ước đề 2024 (`mid = floor(N / 2)` nên $N = 4$ chia thành nửa trái `a[0..2]` gồm 3 phần tử và nửa phải `a[3]` gồm 1 phần tử), xét mảng `a = [1, 2, 3, 4]`. Tính chính xác số phép so sánh phần tử và tổng số lần truy cập mảng (`a[]` và `aux[]`).',
            solutionMarkdownLatex:
              '- Chia theo đúng `mid = floor(4 / 2) = 2`: nửa trái `[1, 2, 3]` ($i = 0..2$) và nửa phải `[4]` ($j = 3$).\n- Chép sang `aux[]`: $2N = 8$ lượt truy cập.\n- Khi trộn: nửa phải chỉ có `4` lần lượt so với `1, 2, 3`: `4 < 1` (sai, chép `1`), `4 < 2` (sai, chép `2`), `4 < 3` (sai, chép `3`) $\\Rightarrow C = 3$ phép so sánh (tốn $2C = 6$ lượt đọc `aux`), sau đó `i > mid` xả `4` về `a[3]`.\n- Tổng truy cập $= 4N + 2C = 4(4) + 2(3) =$ **`22`** lượt truy nhập mảng ($3$ phép so sánh phần tử).',
            gradingNotes:
              '0.25đ chỉ ra `mid = floor(4/2) = 2` chia `3 + 1` khiến `[1, 2, 3]` đối đầu `[4]` tốn đúng $C = 3$ phép so sánh; 0.25đ áp dụng $4N + 2C = 22$ lượt truy cập.',
          },
        ],
      },
      {
        id: 'INT2210-DE02-q2',
        title: 'Câu 2 · Trace Queue (đầu phải) & Đảo ngược bằng 1 Stack',
        topicTag: 'Queue & Stack',
        totalPoints: 1,
        contextMarkdownLatex:
          'Quy ước Queue trong toàn bộ bài: phần tử đầu hàng (front) nằm ở bên **PHẢI**, đuôi hàng (back) nằm ở bên **TRÁI**.',
        subparts: [
          {
            id: 'INT2210-DE02-q2-a',
            label: '2a',
            points: 0.5,
            prompt:
              'Cho Queue rỗng `q`. Ghi trạng thái `q` sau mỗi thao tác: `enqueue(3), dequeue(), isEmpty(), enqueue(2), enqueue(1), dequeue()`.',
            solutionMarkdownLatex:
              '1. `enqueue(3)`: `[3]`\n2. `dequeue()`: trả về `3`, `q = []`\n3. `isEmpty()`: trả về `true`, `q = []`\n4. `enqueue(2)`: `[2]`\n5. `enqueue(1)`: `[1, 2]`\n6. `dequeue()`: rút đầu bên phải là **`2`**, `q` còn lại **`[1]`**.',
            gradingNotes: '0.5đ cho trace chuẩn 6 bước và trạng thái cuối `q = [1]`, trả về `2`.',
          },
          {
            id: 'INT2210-DE02-q2-b',
            label: '2b',
            points: 0.5,
            prompt:
              'Viết mã giả đảo ngược một Queue chứa `7 6 5` bằng duy nhất 1 Stack phụ và nêu kết quả cuối cùng.',
            solutionMarkdownLatex:
              'Đẩy từ `q` sang Stack `s` (`pop` từ phải `5 -> 6 -> 7`, đáy là `5`, đỉnh là `7` hoặc ngược lại tùy chiều lưu `enqueue`): kết quả sau khi trả từ `s` lại `q` là dãy bị đảo ngược hoàn toàn (`[5, 6, 7]` từ trái sang phải nếu ban đầu `[7, 6, 5]`). Độ phức tạp $O(N)$.',
            gradingNotes: '0.5đ đúng vòng lặp đổ sang Stack và đổ ngược lại Queue.',
          },
        ],
      },
      {
        id: 'INT2210-DE02-q3',
        title: 'Câu 3 · Hai thao tác độc lập trên Max-Heap Đề 2024',
        topicTag: 'Binary Max-Heap',
        totalPoints: 1,
        contextMarkdownLatex:
          'Cho Max-Heap xuất phát có mảng 1-based: `- 9 8 7 2 4 3`. Lưu ý câu 3a và 3b đều bắt đầu **độc lập** từ heap gốc này.',
        subparts: [
          {
            id: 'INT2210-DE02-q3-a',
            label: '3a',
            points: 0.5,
            prompt: 'Thực hiện `insert(10)` vào heap gốc `- 9 8 7 2 4 3`. Trình bày quá trình `swim` và mảng kết quả.',
            solutionMarkdownLatex:
              'Gắn `10` ở `[7]`: `[-, 9, 8, 7, 2, 4, 3, 10]`. Đổi `[7]` với `[3]=7` $\\to$ đổi `[3]` với `[1]=9`. Mảng kết quả: **`- 10 8 9 2 4 3 7`**.',
            gradingNotes: '0.5đ đúng hai bước `swim` và mảng `- 10 8 9 2 4 3 7`.',
          },
          {
            id: 'INT2210-DE02-q3-b',
            label: '3b',
            points: 0.5,
            prompt: 'Từ bản sao độc lập `- 9 8 7 2 4 3`, thực hiện `delMax()`. Trình bày quá trình `sink` và mảng kết quả.',
            solutionMarkdownLatex:
              'Lấy `9` ra, đưa `[6]=3` lên `[1]`: `[-, 3, 8, 7, 2, 4]`. Đổi `3` với con lớn `[2]=8`, rồi đổi tiếp `3` với con lớn `[5]=4`. Mảng kết quả: **`- 8 4 7 2 3`**.',
            gradingNotes: '0.5đ đúng mảng `- 8 4 7 2 3` (tránh nhầm lấy từ kết quả câu 3a).',
          },
        ],
      },
      {
        id: 'INT2210-DE02-q4',
        title: 'Câu 4 · Cây AVL 2024: Xoay đơn & Xoay kép trung gian',
        topicTag: 'Cây AVL',
        totalPoints: 1.5,
        contextMarkdownLatex:
          'Chèn lần lượt dãy khóa `80, 20, 40, 30, 10, 100, 70, 90, 50` vào một cây AVL rỗng ban đầu.',
        subparts: [
          {
            id: 'INT2210-DE02-q4-a',
            label: '4a',
            points: 0.75,
            prompt:
              'Vẽ/mô tả trạng thái cây sau khi chèn 3 khóa đầu `80, 20, 40`, chỉ rõ nút mất cân bằng và hai phép xoay đơn trong phép xoay kép **LR**.',
            solutionMarkdownLatex:
              'Sau chèn `40` (con phải của `20`), nút `80` lệch `+2` dạng **LR**:\n1. `rotateLeft(20)`: đưa `40` lên thay chỗ `20` (con trái của `40` là `20`).\n2. `rotateRight(80)`: đưa **`40`** lên làm gốc, con trái `20`, con phải `80`.',
            gradingNotes: '0.25đ nhận diện đúng dạng LR tại `80`; 0.5đ tách đúng 2 ảnh trung gian xoay trái rồi xoay phải.',
          },
          {
            id: 'INT2210-DE02-q4-b',
            label: '4b',
            points: 0.75,
            prompt:
              'Tiếp tục chèn lần lượt `30, 10, 100, 70, 90, 50` (kiểm tra hệ số cân bằng sau mỗi lần chèn). Nêu nhận xét về số phép xoay phát sinh thêm, mô tả cấu trúc cây AVL cuối cùng và ghi thứ tự duyệt Inorder.',
            solutionMarkdownLatex:
              'Xuất phát từ cây sau câu 4a: gốc `40`, trái `20`, phải `80` (đã cân bằng sau cặp xoay LR duy nhất lúc chèn `40`).\n- Chèn `30` (phải `20`) $\\to$ `bf(20)=-1, bf(40)=+1` (cân bằng).\n- Chèn `10` (trái `20`) $\\to$ `20(10, 30)`, `bf(40)=+1` (cân bằng).\n- Chèn `100` (phải `80`) $\\to$ `bf(40)=0`; chèn `70` (trái `80`) $\\to$ `80(70, 100)`, `bf(40)=0` (cân bằng).\n- Chèn `90` (trái `100`) $\\to$ `bf(100)=+1, bf(80)=1-2=-1, bf(40)=2-3=-1` (cân bằng).\n- Chèn `50` (trái `70`) $\\to$ `bf(70)=+1, bf(80)=2-2=0, bf(40)=2-3=-1` (vẫn cân bằng!).\n\nVậy **không phát sinh thêm bất kỳ phép xoay nào sau khóa `40`** (cả dãy chỉ có đúng 1 cặp xoay LR).\n- **Cấu trúc cây AVL cuối cùng**: gốc `40`; nhánh trái `20` (trái `10`, phải `30`); nhánh phải `80` (trái `70 -> trái 50`, phải `100 -> trái 90`).\n- **Inorder**: **`10 20 30 40 50 70 80 90 100`**.',
            gradingNotes:
              '0.25đ kiểm chứng đúng hệ số cân bằng $|bf| \\le 1$ cho thấy không có phép xoay nào sau `40`; 0.25đ mô tả đúng cây AVL cuối cùng gốc `40`; 0.25đ ghi đúng Inorder 9 khóa.',
          },
        ],
      },
      {
        id: 'INT2210-DE02-q5',
        title: 'Câu 5 · Bảng băm Linear Probing đầy 11/11 ô (Đề 2024)',
        topicTag: 'Bảng băm',
        totalPoints: 1.5,
        contextMarkdownLatex:
          'Cho bảng băm kích thước $M = 11$ dùng **Linear Probing** với $h(k) = k \\bmod 11$ và dãy khóa `34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33`.',
        subparts: [
          {
            id: 'INT2210-DE02-q5-a',
            label: '5a',
            points: 0.75,
            prompt: 'Điền toàn bộ 11 khóa vào bảng chỉ số `0..10` và cho biết bảng còn ô trống nào không.',
            solutionMarkdownLatex:
              'Bảng kết quả `0..10`: **`[11, 34, 45, 14, 0, 22, 28, 78, 5, 20, 33]`**. Không còn ô trống nào ($11/11$ ô đều kín, $\\alpha = 1$).',
            gradingNotes: '0.75đ điền đúng vị trí cả 11 khóa.',
          },
          {
            id: 'INT2210-DE02-q5-b',
            label: '5b',
            points: 0.75,
            prompt:
              'Đếm số lần thăm dò khi tìm khóa `11`, khi tìm khóa `1` (không có trong bảng), và nêu điều gì xảy ra nếu cố chèn thêm khóa `99`.',
            solutionMarkdownLatex:
              '- Tìm `11` ($11 \\bmod 11 = 0$): thấy ngay tại ô `0` $\\Rightarrow$ **`1`** lần dò.\n- Tìm `1` ($1 \\bmod 11 = 1$): vì bảng kín toàn bộ (không có ô `null`), thuật toán quét đủ vòng $M = 11$ ô rồi dừng và kết luận `missing` (**`11`** lần dò).\n- Chèn thêm `99`: quét đủ **`11`** ô không có chỗ trống $\\to$ báo trạng thái bảng đầy (`full`).',
            gradingNotes: '0.25đ cho mỗi kết quả `1`, `11 (missing)`, và `11 (full)`.',
          },
        ],
      },
      {
        id: 'INT2210-DE02-q6',
        title: 'Câu 6 · Tìm thí sinh hạng k từ trên xuống khi có điểm trùng (0–30)',
        topicTag: 'Chọn lọc & Counting Sort',
        totalPoints: 1,
        contextMarkdownLatex:
          'Có $N = 500{,}000$ thí sinh dự thi, tổng điểm mỗi thí sinh thuộc đoạn $[0.0, 30.0]$ được làm tròn đến $0.1$. Cần tìm mức điểm của thí sinh đứng thứ $k$ từ cao xuống thấp.',
        subparts: [
          {
            id: 'INT2210-DE02-q6-a',
            label: '6a',
            points: 0.5,
            prompt:
              'Đề xuất thuật toán dùng **Counting Sort** đạt thời gian $O(N)$ xác định và xử lý chính xác trường hợp nhiều thí sinh đồng điểm ở cả 2 biên `0.0` và `30.0`.',
            solutionMarkdownLatex:
              'Quy đổi mỗi điểm sang số nguyên phần mười $t = \\text{round}(10 \\times \\text{score}) \\in [0, 300]$ (`301` thùng). Đếm tần suất `freq[t]`. Sau đó duyệt ngược từ `t = 300` về `0`: nếu `k <= freq[t]` thì trả về `t / 10`, ngược lại trừ `k -= freq[t]`. Thời gian $O(N + 301) = O(N)$, bộ nhớ phụ $O(1)$ (`301` số nguyên).',
            gradingNotes: '0.25đ cho ánh xạ `0..300`; 0.25đ cho phép duyệt ngược trừ `k`.',
          },
          {
            id: 'INT2210-DE02-q6-b',
            label: '6b',
            points: 0.5,
            prompt:
              'Nếu không biết trước miền giá trị bị chặn `[0..30]`, thuật toán dựa trên so sánh nào đạt $O(N)$ kỳ vọng và phải thiết kế phân hoạch ra sao để không chậm $O(N^2)$ khi điểm trùng nhiều?',
            solutionMarkdownLatex:
              'Dùng **Quickselect ngẫu nhiên với phân hoạch 3 nhánh (3-way partition)**: chia đoạn hiện tại thành `> pivot` (`[lo..lt-1]`), `== pivot` (`[lt..gt]`), `< pivot` (`[gt+1..hi]`). Nếu `k - 1` lọt vào `[lt..gt]` thì trả về ngay mà không đệ quy tiếp vào các phần tử bằng nhau.',
            gradingNotes: '0.25đ nêu Quickselect; 0.25đ nhấn mạnh 3-way partition xử lý đồng điểm.',
          },
        ],
      },
      {
        id: 'INT2210-DE02-q7',
        title: 'Câu 7 · Bài toán 6 đảo Đề 2024: BFS khoảng cách ít chặng nhất',
        topicTag: 'Đồ thị & BFS',
        totalPoints: 1.25,
        contextMarkdownLatex:
          'Cho mạng 6 hòn đảo `0..5` liên kết bởi 10 tuyến cầu hai chiều đơn vị: `0-3, 0-5, 1-2, 1-4, 1-5, 2-3, 2-4, 3-4, 3-5, 4-5`.',
        subparts: [
          {
            id: 'INT2210-DE02-q7-a',
            label: '7a',
            points: 0.75,
            prompt: 'Chạy **BFS** từ đảo `0` (duyệt các đỉnh kề theo thứ tự tăng dần). Lập bảng `distTo[]` và `edgeTo[]` cho cả 6 đảo.',
            solutionMarkdownLatex:
              '- Xuất phát `0`: `dist[0] = 0`.\n- Lớp 1 (kề `0`): `dist[3] = 1 (edgeTo=0)`, `dist[5] = 1 (edgeTo=0)`.\n- Lớp 2: từ `3` thăm `2, 4` (`dist[2] = 2, dist[4] = 2, edgeTo = 3`); từ `5` thăm `1` (`dist[1] = 2, edgeTo = 5`).\n\nKết quả `distTo`: `{0:0, 1:2, 2:2, 3:1, 4:2, 5:1}`.',
            gradingNotes: '0.5đ đúng mảng `distTo[]`; 0.25đ đúng `edgeTo[]` nhất quán theo Queue.',
          },
          {
            id: 'INT2210-DE02-q7-b',
            label: '7b',
            points: 0.5,
            prompt: 'Liệt kê mọi tuyến đường đi ít chặng nhất hợp lệ từ đảo `0` tới đảo `4`.',
            solutionMarkdownLatex:
              'Số chặng tối thiểu là `2`. Có hai tuyến ngắn nhất hợp lệ: **`0 -> 3 -> 4`** và **`0 -> 5 -> 4`** (mọi tuyến hợp lệ dài đúng 2 cạnh đều được tính trọn điểm).',
            gradingNotes: 'Chấp nhận mọi tuyến đi hợp lệ đạt độ dài tối thiểu 2 chặng (`0-3-4` và `0-5-4`).',
          },
        ],
      },
      {
        id: 'INT2210-DE02-q8',
        title: 'Câu 8 · Đường bay đa nguồn & Nhiên liệu lượt về (Đề 2024)',
        topicTag: 'Dijkstra đa nguồn',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Mạng bay vô hướng gồm 2 sân bay nguồn `{A, B}` và 3 đảo đích `{X, Y, Z}` với thời gian bay (trọng số dương): `A-X: 1`, `X-Y: 1`, `X-Z: 2`, `A-Y: 9`, `B-Z: 10`.',
        subparts: [
          {
            id: 'INT2210-DE02-q8-a',
            label: '8a',
            points: 1,
            prompt:
              'Dùng **Dijkstra đa nguồn** (ý tưởng đỉnh giả `0 (ảo)` nối trọng số 0 tới `A` và `B`) để tìm lộ trình nhanh nhất từ tập nguồn `{A, B}` đến từng đảo `X, Y, Z`.',
            solutionMarkdownLatex:
              '- Đưa `A(0)` và `B(0)` vào Min-PQ.\n- Rút `A(0)`: nới lỏng `dist[X] = 1 (cha A)`, `dist[Y] = 9 (cha A)`.\n- Rút `B(0)`: nới lỏng `dist[Z] = 10 (cha B)`.\n- Rút `X(1)`: nới lỏng `dist[Y] = min(9, 1+1) = 2 (cha X)` và `dist[Z] = min(10, 1+2) = 3 (cha X)`.\n\nLộ trình nhanh nhất: `X: A -> X` (1); `Y: A -> X -> Y` (2); `Z: A -> X -> Z` (3).',
            gradingNotes: '0.5đ trình bày đúng ý tưởng 1 lần chạy Dijkstra đa nguồn; 0.5đ ra đúng 3 tuyến `A->X`, `A->X->Y`, `A->X->Z`.',
          },
          {
            id: 'INT2210-DE02-q8-b',
            label: '8b',
            points: 0.75,
            prompt:
              'Mỗi chuyến bay đến đích phải bay ngược **theo từng chặng** về đúng sân bay nguồn xuất phát của nó; mỗi lần cất cánh tại một đảo tiêu thụ 1 đơn vị nhiên liệu ở đảo đó. Tính lượng nhiên liệu cần dự trữ tại `X, Y, Z` và nêu điều gì xảy ra nếu đồ thị có cạnh âm.',
            solutionMarkdownLatex:
              '- Các chặng bay về: từ `X` (`X->A`), từ `Y` (`Y->X, X->A`), từ `Z` (`Z->X, X->A`).\n- Tổng lượt cất cánh theo từng đảo (tính từ tuyến nhanh nhất của học viên về đúng nguồn gốc): **`X: 3`**, **`Y: 1`**, **`Z: 1`** (lưu ý nếu tuyến tối ưu thay đổi thì nhiên liệu phải tính nhất quán theo tuyến đã chọn).\n- Nếu xuất hiện cạnh trọng số **âm**, Dijkstra **mất tính đúng đắn** (do khóa cứng đỉnh sớm) và phải thay bằng **Bellman-Ford** $O(VE)$.',
            gradingNotes:
              '0.5đ tính đúng lượng nhiên liệu `{X:3, Y:1, Z:1}` theo tuyến hợp lệ về đúng sân bay nguồn; 0.25đ nêu đúng giới hạn cạnh âm & Bellman-Ford.',
          },
        ],
      },
    ],
  },
];
