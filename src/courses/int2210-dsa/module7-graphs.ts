import { ModuleSpec } from '../../domain/types';
import {
  DSA_BFS_2024,
  DSA_DAG_TOPO,
  DSA_FUEL_2024_STYLE,
  DSA_MST_2023,
} from './presets';

const BFS_2024_EDGE_PAIRS = [
  ['0', '3'],
  ['0', '5'],
  ['1', '2'],
  ['1', '4'],
  ['1', '5'],
  ['2', '3'],
  ['2', '4'],
  ['3', '4'],
  ['3', '5'],
  ['4', '5'],
] as const;

export const INT2210_MODULE_7: ModuleSpec = {
  id: 'dsa-m7',
  order: 7,
  title: 'Đồ thị: Duyệt, Tô-pô, Cây khung nhỏ nhất & Đường đi ngắn nhất',
  sourceFile:
    '41UndirectedGraphs.pdf – 44ShortestPaths.pdf · Đề CK 2023 Câu 6–7 · Đề CK 2024 Câu 7–8',
  description:
    'Làm chủ danh sách kề, BFS đường đi ít chặng nhất (chấp nhận mọi tuyến ngắn nhất hợp lệ), sắp xếp Tô-pô trên DAG, MST Prim/Kruskal, Dijkstra đa nguồn với đỉnh giả và giới hạn cạnh âm.',
  lessons: [
    {
      id: 'dsa-l7-1',
      moduleId: 'dsa-m7',
      orderLabel: '7.1',
      title: 'Danh sách kề, DFS liên thông & BFS ít chặng nhất (Đề 2024)',
      subtitle: '41UndirectedGraphs.pdf · Đề CK 2024 Câu 7 · BFS theo từng lớp distTo[]',
      slideRange: '41UndirectedGraphs.pdf (tr. 1–46) & Đề CK 2024 Câu 7',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'dsa-l7-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Biểu diễn danh sách kề O(V + E) và sự khác biệt DFS vs BFS',
          narrative:
            'Với đồ thị thưa ($E \\ll V^2$), biểu diễn bằng **danh sách kề `adj[]`** chỉ tốn bộ nhớ $O(V + E)$.\n- **DFS (Duyệt theo chiều sâu)**: đánh dấu thành phần liên thông (`cc[]`), tìm chu trình vô hướng.\n- **BFS (Duyệt theo chiều rộng dùng Queue)**: thăm các đỉnh theo từng vòng tròn khoảng cách $0, 1, 2, \\dots$, **luôn tìm được đường đi ít cạnh nhất** trên đồ thị không trọng số.',
          workedExamples: [
            {
              id: 'dsa-we-bfs-2024',
              title: 'Ví dụ mẫu · Mạng 6 đảo Đề CK 2024 xuất phát từ đảo 0',
              problemStatement:
                'Đồ thị 6 đảo `0..5` có các cạnh vô hướng `0-3, 0-5, 1-2, 1-4, 1-5, 2-3, 2-4, 3-4, 3-5, 4-5`. Tìm khoảng cách ít chặng nhất `distTo[]` từ đảo `0` tới mọi đảo.',
              steps: [
                {
                  label: 'Lớp 0 và Lớp 1 (kề trực tiếp đảo 0)',
                  markdownLatex:
                    '`dist[0] = 0`. Các đỉnh kề `0` là `3` và `5` $\\Rightarrow$ `dist[3] = 1, dist[5] = 1`.',
                },
                {
                  label: 'Lớp 2 (mở rộng từ 3 và 5)',
                  markdownLatex:
                    'Từ `3` đi tới `2, 4` (`dist = 2`); từ `5` đi tới `1` (và `4` cũng nối từ `5`!). Kết quả `distTo = {0:0, 1:2, 2:2, 3:1, 4:2, 5:1}` (Đề CK 2024 Câu 7).',
                },
              ],
              conclusion:
                'Đảo `4` cách đảo `0` đúng `2` chặng theo cả hai tuyến hợp lệ `0 3 4` và `0 5 4`.',
            },
          ],
          workbench: {
            kind: 'dsa-graph',
            title: 'Lab Đồ thị: BFS & DFS trên 6 đảo (2024)',
            caption: 'Bấm "Bước tiếp" để xem hàng đợi BFS mở rộng theo từng lớp khoảng cách từ đỉnh 0.',
            dsaPreset: DSA_BFS_2024,
          },
        },
        {
          id: 'dsa-l7-1-s2',
          phaseLabel: 'Thực hành',
          title: 'Tìm đường đi ít chặng nhất từ đảo 0 đến đảo 4',
          narrative:
            'Chạy BFS ở đồ thị bên phải và nhập bất kỳ tuyến hợp lệ nào đi từ `0` đến `4` với số chặng tối thiểu (`2` cạnh).',
          workbench: {
            kind: 'dsa-graph',
            title: 'Thực hành BFS 6 đảo 2024',
            dsaPreset: DSA_BFS_2024,
          },
          challenge: {
            type: 'dsa-trace',
            prompt:
              'Trên đồ thị 6 đảo 2024 xuất phát từ đảo `0`, hãy nhập **một tuyến đường đi ít chặng nhất** tới đảo `4` (các đỉnh cách nhau bằng dấu cách, ví dụ `0 ... 4`):',
            hints: [
              'Đảo `0` kề trực tiếp với `3` và `5`, không kề trực tiếp `4`.',
              'Cả `3` và `5` đều nối trực tiếp tới `4` nên có nhiều tuyến 2 chặng hợp lệ.',
            ],
            solutionSummary: '0 3 4 (hoặc 0 5 4)',
            grading: {
              kind: 'shortest-path',
              source: '0',
              target: '4',
              edges: BFS_2024_EDGE_PAIRS,
              directed: false,
              minimumHops: 2,
            },
          },
        },
      ],
    },
    {
      id: 'dsa-l7-2',
      moduleId: 'dsa-m7',
      orderLabel: '7.2',
      title: 'Đồ thị có hướng, Phát hiện chu trình & Sắp xếp Tô-pô (DAG)',
      subtitle: '42DirectedGraphs.pdf · Ngăn xếp onStack[] và reverse(postorder) trong O(V + E)',
      slideRange: '42DirectedGraphs.pdf (tr. 1–42)',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'dsa-l7-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Vì sao Đồ thị không chu trình có hướng (DAG) mới có thứ tự Tô-pô?',
          narrative:
            'Trong đồ thị có hướng (**Digraph**), để phát hiện **chu trình có hướng**, ta duy trì mảng `onStack[v]` đánh dấu các đỉnh đang nằm trên **đường đi đệ quy DFS hiện tại** — gặp cung `v -> w` mà `onStack[w] === true` mới kết luận có chu trình! (Gặp `marked[w]` nhưng `!onStack[w]` chỉ là cung chéo/cung xuôi).\n\nKhi đồ thị là **DAG**, thứ tự **Sắp xếp Tô-pô** chính là **`reverse(postorder)`** trong DFS: mọi cung `u -> v` đều đảm bảo `u` đứng trước `v`.',
          workedExamples: [
            {
              id: 'dsa-we-dag-topo',
              title: 'Ví dụ mẫu · Tính reverse(postorder) trên DAG 6 đỉnh',
              problemStatement:
                'Cho đồ thị có hướng 6 đỉnh `0..5` với các cung `0->1, 0->5, 2->0, 2->3, 3->5, 4->2`. Tìm thứ tự Tô-pô bằng DFS từ `4` (duyệt kề tăng dần).',
              steps: [
                {
                  label: 'Ghi postorder khi quay lui khỏi mỗi đỉnh',
                  markdownLatex:
                    'Từ `4 -> 2 -> 0 -> 1` (hết đường, ghi `1`) $\\to 5$ (ghi `5`), quay lui xong `0` (ghi `0`); tiếp `2 -> 3 -> 5` (`5` đã `marked` và không nằm trên `onStack`, KHÔNG phải chu trình!) $\\to$ ghi `3`, `2`, `4`. Vậy `postorder = [1, 5, 0, 3, 2, 4]`.',
                },
                {
                  label: 'Đảo ngược postorder',
                  markdownLatex:
                    'Lấy `reverse(postorder)` thu được thứ tự Tô-pô **`4 -> 2 -> 3 -> 0 -> 5 -> 1`** (42DirectedGraphs.pdf).',
                },
              ],
              conclusion: 'Mọi cung `u -> v` đều có `u` nằm bên trái `v` trong dãy `4 2 3 0 5 1`.',
            },
          ],
          workbench: {
            kind: 'dsa-graph',
            title: 'Lab Đồ thị có hướng & Tô-pô',
            caption: 'Theo dõi thứ tự `postorder` rồi đảo ngược thành thứ tự Tô-pô `order`.',
            dsaPreset: DSA_DAG_TOPO,
          },
        },
        {
          id: 'dsa-l7-2-s2',
          phaseLabel: 'Gỡ bẫy',
          title: 'Phân biệt onStack[] vs marked[] khi phát hiện chu trình có hướng',
          narrative:
            'Trong đồ thị có hướng, chỉ khi gặp một cung trỏ ngược về đỉnh đang dở trên ngăn xếp đệ quy mới khép kín chu trình.',
          workbench: {
            kind: 'dsa-graph',
            title: 'Kiểm chứng Tô-pô trên DAG',
            dsaPreset: DSA_DAG_TOPO,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Trong DFS kiểm tra chu trình trên đồ thị **có hướng**, điều kiện nào khẳng định chắc chắn vừa phát hiện một chu trình có hướng?',
            options: [
              {
                id: 'a',
                label: 'Gặp cạnh `v -> w` tới đỉnh `w` đang nằm trong `onStack` (ngăn xếp đệ quy hiện hành)',
                explanation:
                  'Chính xác! Đỉnh `w` là tổ tiên của `v` trên chính nhánh đang duyệt nên cạnh `v -> w` khép kín thành chu trình có hướng.',
              },
              {
                id: 'b',
                label: 'Gặp cạnh `v -> w` tới bất kỳ đỉnh `w` nào có `marked[w] === true`',
                explanation:
                  'Sai bẫy kinh điển! Ở đồ thị có hướng không chu trình `A -> C` và `A -> B -> C`, khi duyệt `B -> C`, đỉnh `C` đã `marked` từ nhánh trước nhưng không hề tạo chu trình.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'dsa-l7-3',
      moduleId: 'dsa-m7',
      orderLabel: '7.3',
      title: 'Cây khung nhỏ nhất (MST): Tính chất Lát cắt, Prim & Kruskal',
      subtitle: '43MinimumSpanningTrees.pdf · Đề CK 2023 Câu 6 · Prim & Kruskal tổng trọng số 17',
      slideRange: '43MinimumSpanningTrees.pdf (tr. 1–48) & Đề CK 2023 Câu 6',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'dsa-l7-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Cut Property và hai chiến lược tham lam Prim vs Kruskal (O(E log E))',
          narrative:
            'Mọi thuật toán tìm **Cây khung nhỏ nhất (MST)** trên **đồ thị vô hướng** đều đứng trên **Tính chất Lát cắt (Cut Property)**: cạnh nhẹ nhất băng qua bất kỳ lát cắt nào luôn thuộc về MST.\n- **Prim (Lazy Min-PQ)**: mở rộng dần một cây từ đỉnh gốc, chi phí $O(E \\log E)$.\n- **Kruskal**: sắp xếp cạnh tăng dần $O(E \\log E)$ và dùng **Union-Find** loại cạnh tạo chu trình cho tới khi đủ $V - 1$ cạnh.',
          workedExamples: [
            {
              id: 'dsa-we-mst-2023',
              title: 'Ví dụ mẫu · Đề CK 2023 Câu 6 trên 6 đỉnh 0..5 (MST = 17)',
              problemStatement:
                'Tìm tập 5 cạnh MST của đồ thị trọng số `(0,3,5),(0,5,9),(1,2,7),(1,4,3),(1,5,4),(2,3,2),(2,4,8),(3,4,8),(3,5,6),(4,5,1)`.',
              steps: [
                {
                  label: 'Theo Kruskal (sắp cạnh từ nhỏ đến lớn)',
                  markdownLatex:
                    'Chọn `(4,5,1)` (1) $\\to$ `(2,3,2)` (2) $\\to$ `(1,4,3)` (3) $\\to$ bỏ `(1,5,4)` vì `1` và `5` đã cùng nhóm `{1,4,5}` $\\to$ chọn `(0,3,5)` (5) $\\to$ chọn `(3,5,6)` (6) nối hai cụm `{0,2,3}` và `{1,4,5}`.',
                },
                {
                  label: 'Kiểm chứng với Prim từ 0',
                  markdownLatex:
                    'Prim từ `0` chọn tuần tự `(0,3,5) -> (3,2,2) -> (3,5,6) -> (5,4,1) -> (4,1,3)` — cùng tạo ra đúng 5 cạnh với tổng trọng số $5 + 2 + 6 + 1 + 3 = 17$ (Đề CK 2023 Câu 6).',
                },
              ],
              conclusion: 'Cả Prim và Kruskal đều cho cây khung nhỏ nhất gồm 5 cạnh với tổng trọng số bằng **17**.',
            },
          ],
          workbench: {
            kind: 'dsa-graph',
            title: 'Lab MST 2023: Đối chiếu Prim & Kruskal (tổng 17)',
            caption: 'Chuyển thuật toán giữa Prim và Kruskal trên đồ thị 2023 để thấy thứ tự kết nạp cạnh khác nhau nhưng cùng tổng 17.',
            dsaPreset: DSA_MST_2023,
          },
        },
        {
          id: 'dsa-l7-3-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm chứng tổng trọng số MST của đồ thị Đề CK 2023',
          narrative:
            'Chạy đến bước cuối của Prim hoặc Kruskal ở bên phải để kiểm chứng tổng trọng số của 5 cạnh MST.',
          workbench: {
            kind: 'dsa-graph',
            title: 'Thực hành Prim & Kruskal 2023',
            dsaPreset: DSA_MST_2023,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Tổng trọng số Cây khung nhỏ nhất (MST) của đồ thị Đề CK 2023 gồm 6 đỉnh `0..5` là bao nhiêu?',
            targetValue: 17,
            tolerance: 0,
            hints: [
              'Xếp các cạnh theo trọng số tăng dần rồi ghép dần 5 cạnh không tạo chu trình: `1 + 2 + 3 + 5 + 6`.',
            ],
            commonMistakeHints: [
              {
                wrongValue: 15,
                coachMessage: 'Chú ý cạnh `(1,5,4)` tạo chu trình trên `{1,4,5}` nên bị loại! Cần cạnh `(3,5,6)` để nối sang cụm `{0,2,3}`.',
              },
            ],
            solutionSummary: '17 (= 1 + 2 + 3 + 5 + 6).',
            solutionLatex: 'w(\\text{MST}) = 1 + 2 + 3 + 5 + 6 = 17',
          },
        },
      ],
    },
    {
      id: 'dsa-l7-4',
      moduleId: 'dsa-m7',
      orderLabel: '7.4',
      title: 'Dijkstra đa nguồn (Đỉnh giả 0), Nhiên liệu lượt về & Bẫy cạnh âm',
      subtitle: '44ShortestPaths.pdf · Đề CK 2023–2024 · Đa nguồn bằng PQ, Đếm chặng & Bellman-Ford',
      slideRange: '44ShortestPaths.pdf (tr. 1–50) & Đề CK 2024 Câu 8',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'dsa-l7-4-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Chiến lược Đỉnh giả đa nguồn, Đếm nhiên liệu theo chặng & Khi nào Dijkstra sụp đổ',
          narrative:
            'Bài toán đường đi ngắn nhất từ **tập nhiều sân bay/trạm nguồn $S = \\{A, B\\}$**: thêm ý tưởng **đỉnh giả `0 (ảo)`** nối trọng số `0` tới mọi nguồn trong $S$ — khởi tạo tất cả `distTo[s] = 0` và đưa vào `Min-PQ` để giải trong **1 lần chạy $O(E \\log V)$** mà không trùng với đỉnh thật ID `"0"`!\n\n**Giới hạn tuyệt đối của Dijkstra**: KHÔNG hoạt động khi đồ thị có cạnh trọng số **âm**. Khi gặp cạnh âm (nhưng không có chu trình âm), phải chuyển sang **Bellman-Ford** $O(VE)$.',
          workedExamples: [
            {
              id: 'dsa-we-dijkstra-fuel',
              title: 'Ví dụ mẫu · Dijkstra đa nguồn {A, B} & Nhiên liệu lượt về',
              problemStatement:
                'Hai sân bay nguồn `{A, B}` với mạng đường bay `A-X:1, X-Y:1, X-Z:2, A-Y:9, B-Z:10`. Tìm tuyến nhanh nhất đến `X, Y, Z` và tính nhiên liệu lượt về tại từng đảo.',
              steps: [
                {
                  label: 'Khởi tạo đa nguồn và nới lỏng cạnh',
                  markdownLatex:
                    '`dist[A] = dist[B] = 0`. Từ `A`, `dist[X] = 1` (thắng đường thẳng `A-Y:9`); từ `X` relax được `dist[Y] = 1 + 1 = 2` (`A -> X -> Y`) và `dist[Z] = 1 + 2 = 3` (`A -> X -> Z`).',
                },
                {
                  label: 'Đếm lượt xuất phát trên các tuyến quay về A',
                  markdownLatex:
                    '3 tuyến lượt về tương ứng là `X -> A`, `Y -> X -> A`, `Z -> X -> A`. Tổng hợp lượt cất cánh cần tiếp nhiên liệu: **`X: 3`**, **`Y: 1`**, **`Z: 1`** (Đề CK 2024 Câu 8).',
                },
              ],
              conclusion:
                'Tuyến nhanh nhất đến `Y` là `A -> X -> Y` (chi phí `2`), và tổng nhiên liệu lượt về phân bổ tại các đảo là `{X: 3, Y: 1, Z: 1}`.',
            },
          ],
          workbench: {
            kind: 'dsa-graph',
            title: 'Lab Dijkstra Đa nguồn & Nhiên liệu lượt về',
            caption: 'Tua từng bước lấy đỉnh khỏi PQ và từng lần Relax cạnh để quan sát PQ rút sạch về cuối.',
            dsaPreset: DSA_FUEL_2024_STYLE,
          },
        },
        {
          id: 'dsa-l7-4-s2',
          phaseLabel: 'Gỡ bẫy',
          title: 'Tại sao không thể "cộng bù số dương" để dùng Dijkstra cho cạnh âm?',
          narrative:
            'Hiểu rõ nguyên lý tham lam của Dijkstra để tránh bẫy trả lời sai lý do và cách xử lý khi trọng số cạnh mang dấu âm.',
          workbench: {
            kind: 'dsa-graph',
            title: 'Theo dõi Relax và hàng đợi ưu tiên Dijkstra',
            dsaPreset: DSA_FUEL_2024_STYLE,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Trên mạng đường bay có cạnh mang trọng số **âm** (nhưng không chứa chu trình âm), vì sao thuật toán Dijkstra có thể cho kết quả SAI, và giải pháp thay thế chuẩn là gì?',
            options: [
              {
                id: 'a',
                label: 'Dijkstra khóa cứng đỉnh ngay khi rút khỏi PQ (không nới lỏng lại khi thấy đường vòng âm rẻ hơn); phải dùng **Bellman-Ford** $O(VE)$',
                explanation:
                  'Chính xác! Cạnh âm có thể làm một đường đi qua nhiều đỉnh hơn lại có tổng trọng số nhỏ hơn sau khi đỉnh đích đã bị đánh dấu cố định.',
              },
              {
                id: 'b',
                label: 'Chỉ cần cộng một hằng số dương vào tất cả cạnh để hết âm rồi chạy Dijkstra',
                explanation:
                  'Sai kinh điển! Cộng $+C$ vào mỗi cạnh sẽ phạt nặng những tuyến có nhiều chặng hơn (ví dụ tuyến 3 cạnh bị cộng $+3C$, còn tuyến 1 cạnh chỉ cộng $+1C$), làm sai lệch đường đi ngắn nhất!',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
  ],
};
