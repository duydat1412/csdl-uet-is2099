import { FormulaSectionSpec, ReferenceTabSpec } from '../../platform/types';

export const INT2210_FORMULAS: FormulaSectionSpec[] = [
  {
    id: 'int2210-ref-c12',
    title: 'Chặng 1–2 · Phân tích Thuật toán, Union-Find & Tuyến tính',
    markdownLatex: [
      '- **Merge 2024**: Tổng lượt truy cập mảng $= 4N + 2C$ với $C$ là số lần so sánh khi cả hai nửa đều còn phần tử.',
      '- **Binary Search**: Chuẩn tốn $\\le \\lfloor \\log_2 N \\rfloor + 1$ bước; đọc kỹ nhánh `cmp < 0` vs bẫy `cmp < 1`.',
      '- **Weighted Quick-Union + Path Compression**: Chiều cao không vượt $\\lfloor \\log_2 N \\rfloor$; chi phí thực tế $O(\\alpha(N))$.',
      '- **Mảng động & Stack/Queue**: Nhân đôi dung lượng cho amortized $O(1)$. Quy ước đề UET: Queue `enqueue` bên trái, `dequeue` bên phải.',
    ].join('\n'),
  },
  {
    id: 'int2210-ref-c34',
    title: 'Chặng 3–4 · Sắp xếp, Chọn hạng k & Binary Max-Heap',
    markdownLatex: [
      '- **Mảng gần như đã sắp ($M$ phần tử cuối)**: Chép & sắp $M$ phần tử rồi **trộn lùi $O(N)$** $\\Rightarrow O(N + M \\log M)$ time, $O(M)$ aux space.',
      '- **Đa tiêu chí ổn định**: Sắp theo khóa phụ trước $\\to$ sắp theo khóa chính bằng thuật toán **ổn định** (Insertion / Mergesort).',
      '- **Counting Sort 0–30 (bước 0.1)**: Dùng 301 thùng `0..300`, duyệt ngược trừ tần suất cho hạng $k$ trong $O(N)$.',
      '- **Binary Heap 1-based**: `a[0] = -`; cha $\\lfloor k/2 \\rfloor$, con $2k, 2k+1$; hòa giữa 2 con ưu tiên con trái; Bottom-up Heapify chạy từ $\\lfloor N/2 \\rfloor$ về `1` trong $O(N)$.',
    ].join('\n'),
  },
  {
    id: 'int2210-ref-c567',
    title: 'Chặng 5–7 · Cây, Bảng băm & Đồ thị',
    markdownLatex: [
      '- **BST & Hibbard**: Preorder tái dựng cây; xóa nút 2 con thay bằng $\\min(\\text{right})$. **AVL**: LR = `left` rồi `right`; RL = `right` rồi `left`.',
      '- **LLRB**: Không có cạnh đỏ phải, không 2 đỏ liên tiếp, black-height đều, gốc luôn ĐEN.',
      '- **Bảng băm**: Chuẩn hóa số âm `((k % M) + M) % M`; Linear Probing tra cứu/chèn trên bảng đầy tối đa $M$ lần dò.',
      '- **Đồ thị**: BFS cho số cạnh ít nhất; DAG dùng `reverse(postorder)` (kiểm tra chu trình bằng `onStack[]`); Prim/Kruskal dựa trên Cut Property; Dijkstra đa nguồn dùng `0 (ảo)` (cấm cạnh âm — dùng Bellman-Ford khi có cạnh âm).',
    ].join('\n'),
  },
];

export const INT2210_REFERENCE_TABS: ReferenceTabSpec[] = [
  {
    id: 'big-o',
    label: 'Bảng tra Big-O & Chọn Cấu trúc dữ liệu UET',
    sections: [
      {
        id: 'int2210-bigo-sorts',
        title: 'Bảng 1 · Độ phức tạp Thời gian, Không gian phụ & Tính ổn định',
        markdownLatex: [
          '| Thuật toán / CTDL | Tốt nhất (Best) | Trung bình (Avg) | Xấu nhất (Worst) | Bộ nhớ phụ | Ổn định | Ghi chú & Giả định |',
          '| --- | --- | --- | --- | --- | --- | --- |',
          '| Insertion Sort | $\\sim N$ | $\\sim N^2 / 4$ | $\\sim N^2 / 2$ | $O(1)$ | Có | Đổi khi `>` nghiêm ngặt |',
          '| Selection Sort | $\\sim N^2 / 2$ | $\\sim N^2 / 2$ | $\\sim N^2 / 2$ | $O(1)$ | Không | Hoán đổi xa làm đảo khóa bằng |',
          '| Mergesort | $O(N \\log N)$ | $O(N \\log N)$ | $\\le 6N\\log_2 N$ | $O(N)$ | Có | Trộn lấy nửa trái khi `<=` |',
          '| Quicksort (Hoare + Shuffle) | $O(N \\log N)$ | $\\sim 1.39 N\\log_2 N$ | $O(N^2)$ | $O(\\log N)$ | Không | Xáo trộn trước khi phân hoạch |',
          '| 3-Way Quicksort | $O(N)$ | $O(N \\log N)$ | $O(N^2)$ | $O(\\log N)$ | Không | Tuyến tính khi ít giá trị khóa |',
          '| Heapsort | $O(N)$ (bằng hết) | $O(N \\log N)$ | $2N\\log_2 N$ | $O(1)$ | Không | Heapify $O(N)$ + Sortdown |',
          '| Counting Sort (`0..300`) | $O(N + K)$ | $O(N + K)$ | $O(N + K)$ | $O(K)$ | Có | $K = 301$ mức điểm bội $0.1$ |',
          '| Weighted UF + Compression | $O(1)$ | $O(\\alpha(N))$ | $O(\\log N)$ | $O(N)$ | — | Gắn cây nhỏ vào cây lớn |',
          '| BST chuẩn | $O(\\log N)$ | $O(\\log N)$ | $O(N)$ | $O(N)$ | — | Giả định khóa so sánh nhất quán |',
          '| AVL / LLRB | $O(\\log N)$ | $O(\\log N)$ | $O(\\log N)$ | $O(N)$ | — | Cân bằng chiều cao / đen tuyệt đối |',
          '| Hash Chaining / Probing | $O(1)$ | $O(1)$ | $O(N)$ / $O(M)$ | $O(M+N)$ | — | Giả định hàm băm đều, $\\alpha < 1$ |',
          '| DFS / BFS / Topological | $O(V+E)$ | $O(V+E)$ | $O(V+E)$ | $O(V)$ | — | Biểu diễn danh sách kề `adj[]` |',
          '| Prim / Kruskal MST | $O(E\\log V)$ | $O(E\\log E)$ | $O(E\\log E)$ | $O(V+E)$ | — | Đồ thị vô hướng có trọng số |',
          '| Dijkstra / Bellman-Ford | $O(E\\log V)$ | $O(E\\log V)$ | $O(E\\log V)$ / $O(VE)$ | $O(V)$ | — | Dijkstra cấm cạnh trọng số âm |',
        ].join('\n'),
      },
      {
        id: 'int2210-bigo-decision',
        title: 'Bảng 2 · Khung chọn Cấu trúc dữ liệu cho Bài thiết kế tự luận (Câu 7 / Câu 8)',
        markdownLatex: [
          '| Yêu cầu truy vấn trong đề | Cấu trúc đề xuất | Độ phức tạp | Tránh bẫy |',
          '| --- | --- | --- | --- |',
          '| Tìm / cập nhật theo `ID` duy nhất | **Hash Table** (Chaining/Probing) | $O(1)$ kỳ vọng | Bất lực với truy vấn khoảng `[a, b]` |',
          '| Truy vấn khoảng điểm `[a, b]` khi nhiều đối tượng **trùng điểm** | **Balanced BST (AVL/LLRB)** theo cặp `(score, ID)` | $O(\\log N + K)$ (xuất nhạy) | Khóa đơn `score` sẽ ghi đè bản ghi trùng |',
          '| Top-$k$ liên tục khi dữ liệu đến theo luồng | **Binary Min-Heap** kích thước $k$ | $O(N \\log k)$, $O(k)$ RAM | Không cần giữ toàn bộ $N$ trong RAM |',
          '| Tìm hạng $k$ tĩnh trên miền điểm `[0..30]` bước `0.1` | **Counting Sort** (`301` ô) hoặc **Quickselect 3-nhánh** | $O(N + 301)$ / $O(N)$ | Xử lý đúng các khóa trùng ở 2 biên `0` và `30` |',
          '| Đường đi ít chặng vs Chi phí nhỏ nhất đa nguồn | **BFS** (không trọng số) / **Dijkstra đa nguồn** (`0 ảo`) | $O(V+E)$ / $O(E\\log V)$ | Cấm cộng bù dương biến cạnh âm cho Dijkstra |',
        ].join('\n'),
      },
    ],
  },
];
