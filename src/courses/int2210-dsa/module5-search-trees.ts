import { ModuleSpec } from '../../domain/types';
import {
  DSA_AVL_2024,
  DSA_BST_DELETE_2023,
  DSA_BST_TRAVERSAL_2022,
  DSA_LLRB_EXAMPLE,
} from './presets';

export const INT2210_MODULE_5: ModuleSpec = {
  id: 'dsa-m5',
  order: 5,
  title: 'Bảng ký hiệu & Cây tìm kiếm cân bằng',
  sourceFile:
    '31ElementarySymbolTables.pdf · 32BinarySearchTrees.pdf · 33BalancedSearchTrees.pdf · 33Z_AVLTrees.ppt',
  description:
    'Nắm vững Ordered Symbol Table, phép duyệt Pre/In/Postorder trên BST, xóa Hibbard bằng nút kế nhiệm, bốn phép xoay đơn/kép của AVL và cây Đỏ-Đen LLRB.',
  lessons: [
    {
      id: 'dsa-l5-1',
      moduleId: 'dsa-m5',
      orderLabel: '5.1',
      title: 'Ordered Symbol Table, BST & Ba phép duyệt Pre/In/Postorder',
      subtitle: '31ElementarySymbolTables.pdf · 32BinarySearchTrees.pdf · Đề CK 2022–2023',
      slideRange: '31ElementarySymbolTables.pdf & 32BinarySearchTrees.pdf (tr. 1–35)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'dsa-l5-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Bất biến BST, số phép so sánh tối đa và thứ tự Preorder / Inorder / Postorder',
          narrative:
            'Trong **Bảng ký hiệu có thứ tự (Ordered Symbol Table)**, **Cây tìm kiếm nhị phân (BST)** bảo đảm mọi khóa ở cây con trái **nhỏ hơn hẳn** nút cha và mọi khóa ở cây con phải **lớn hơn hẳn** nút cha.\n\n- **Duyệt Tiền thứ tự (Preorder)**: Gốc $\\to$ Trái $\\to$ Phải (tái dựng lại đúng cấu trúc cây khi chèn lại!).\n- **Duyệt Trung thứ tự (Inorder)**: Trái $\\to$ Gốc $\\to$ Phải (luôn cho dãy khóa **tăng dần**).\n- **Duyệt Hậu thứ tự (Postorder)**: Trái $\\to$ Phải $\\to$ Gốc.\n- **Số phép so sánh tối đa khi tìm kiếm** = chiều cao tính theo số nút từ gốc tới nút sâu nhất.',
          workedExamples: [
            {
              id: 'dsa-we-bst-2022',
              title: 'Ví dụ mẫu · Chèn C B A F G H D E (Đề CK 2022)',
              problemStatement:
                'Chèn lần lượt `C, B, A, F, G, H, D, E` vào BST rỗng ban đầu và viết dãy duyệt Preorder.',
              steps: [
                {
                  label: 'Dựng hình cây theo thứ tự chèn',
                  markdownLatex:
                    '`C` là gốc; `B < C` (trái `C`), `A < B` (trái `B`); `F > C` (phải `C`), `G > F` (phải `F`), `H > G` (phải `G`); `D` nằm trái `F`, `E` nằm phải `D`.',
                },
                {
                  label: 'Đọc theo Preorder (Gốc -> Trái -> Phải)',
                  markdownLatex:
                    'Từ `C` xuống nhánh trái `B, A`, rồi sang nhánh phải `F`, vào trái `F` đọc `D, E`, sang phải `F` đọc `G, H` $\\Rightarrow$ **`C B A F D E G H`** (Đề CK 2022).',
                },
              ],
              conclusion: 'Preorder của cây 2022 là `C B A F D E G H`.',
            },
          ],
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Lab BST: Dựng cây & Ba phép duyệt 2022',
            caption: 'Tua từng bước chèn để xem Preorder, Inorder, Postorder và Max Comparisons cập nhật trực tiếp.',
            dsaPreset: DSA_BST_TRAVERSAL_2022,
          },
        },
        {
          id: 'dsa-l5-1-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm chứng thứ tự duyệt Preorder của cây BST 2022',
          narrative:
            'Dùng hình cây BST ở bàn bên phải để kiểm tra lại thứ tự `Gốc -> Trái -> Phải` trên từng cây con trước khi nhập dãy duyệt.',
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Thực hành duyệt BST 2022',
            dsaPreset: DSA_BST_TRAVERSAL_2022,
          },
          challenge: {
            type: 'dsa-trace',
            prompt:
              'Sau khi chèn lần lượt `C B A F G H D E` vào BST rỗng, hãy nhập dãy khóa theo thứ tự duyệt **Preorder**:',
            hints: [
              'Preorder luôn in nút gốc trước, sau đó toàn bộ cây con trái, rồi mới tới cây con phải.',
              'Ở cây con gốc `F`, nhánh trái có `D` và con phải của `D` là `E`.',
            ],
            solutionSummary: 'C B A F D E G H',
            grading: {
              kind: 'sequence',
              expected: 'C B A F D E G H',
            },
          },
        },
      ],
    },
    {
      id: 'dsa-l5-2',
      moduleId: 'dsa-m5',
      orderLabel: '5.2',
      title: 'Xóa Hibbard (Successor) & Hiện tượng lệch cây O(N)',
      subtitle: '32BinarySearchTrees.pdf · Đề CK 2023 Câu 3 · Xóa gốc M khỏi M B D C A S H P E',
      slideRange: '32BinarySearchTrees.pdf (tr. 36–52) & Đề CK 2023 Câu 3',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'dsa-l5-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Quy tắc xóa nút 2 con Hibbard & Lý do BST bị lệch về độ cao √N',
          narrative:
            'Khi xóa một nút `x` khỏi BST bằng **thuật toán Hibbard**:\n- Nếu `x` có 0 hoặc 1 con: trả về nhánh con còn lại.\n- Nếu `x` có **2 con**: tìm **nút kế nhiệm theo Inorder** $t = \\min(x.\\text{right})$ (đi rẽ trái hết cỡ từ `x.right`), thay khóa `x` bằng `t`, rồi gán `t.right = deleteMin(x.right)` và `t.left = x.left`.\n\n**Bất đối xứng của Hibbard**: Luôn ưu tiên kéo nút từ nhánh phải lên làm BST mất cân đối dần $\\Rightarrow$ chiều cao trung bình trượt từ $\\Theta(\\log N)$ lên $\\Theta(\\sqrt{N})$!',
          workedExamples: [
            {
              id: 'dsa-we-bst-del-2023',
              title: 'Ví dụ mẫu · Chèn M B D C A S H P E và xóa gốc M (Đề CK 2023)',
              problemStatement:
                'Dựng BST từ dãy `M, B, D, C, A, S, H, P, E`, xác định số lần so sánh tối đa trước khi xóa và gốc mới sau khi xóa `M`.',
              steps: [
                {
                  label: 'Chiều sâu trước khi xóa M',
                  markdownLatex:
                    'Đường dài nhất đi qua $M \\to B \\to D \\to H \\to E$ gồm đúng **5** nút $\\Rightarrow$ `maxComparisons = 5`.',
                },
                {
                  label: 'Xóa gốc M theo Hibbard',
                  markdownLatex:
                    'Cây con phải của `M` có gốc là `S`, đi sang trái của `S` gặp lá/nút trái nhất là **`P`**. Vì vậy **`P`** trở thành gốc mới của toàn cây (Đề CK 2023).',
                },
              ],
              conclusion: 'Trước khi xóa `maxComparisons = 5`; sau khi xóa `M`, gốc mới là `P`.',
            },
          ],
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Lab Xóa Hibbard: M B D C A S H P E -> Xóa M',
            caption: 'Tua đến bước cuối để quan sát bước rút nút kế nhiệm `P` lên thay thế gốc `M`.',
            dsaPreset: DSA_BST_DELETE_2023,
          },
        },
        {
          id: 'dsa-l5-2-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm chứng số lần so sánh tối đa trước khi xóa M',
          narrative:
            'Tua về bước áp chót (trước bước `delete M`) trên bảng bên phải để đọc giá trị `So sánh tối đa` trên BST `M B D C A S H P E`.',
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Kiểm chứng chiều cao BST 2023',
            dsaPreset: DSA_BST_DELETE_2023,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Trên cây BST dựng từ `M B D C A S H P E` (trước khi xóa `M`), thao tác tìm kiếm một khóa bất kỳ cần tối đa bao nhiêu lần so sánh với các nút trên đường đi?',
            targetValue: 5,
            tolerance: 0,
            hints: [
              'Đếm số nút trên đường đi dài nhất từ gốc `M` xuống đến nút `E`.',
            ],
            commonMistakeHints: [
              {
                wrongValue: 4,
                coachMessage: '4 là số cạnh; đề hỏi số nút phải thăm (gồm cả nút gốc `M`) nên là $4 + 1 = 5$.',
              },
            ],
            solutionSummary: '5 lần so sánh (nhánh M -> B -> D -> H -> E).',
            solutionLatex: '\\text{Số so sánh tối đa} = \\text{độ sâu theo số nút}(E) = 5',
          },
        },
      ],
    },
    {
      id: 'dsa-l5-3',
      moduleId: 'dsa-m5',
      orderLabel: '5.3',
      title: 'Cây AVL & Bốn phép xoay đơn / kép',
      subtitle: '33Z_AVLTrees.ppt · Đề CK 2024 · Chèn 80 20 40 30 10 100 70 90 50',
      slideRange: '33Z_AVLTrees.ppt (tr. 1–36) & Đề CK 2024',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'dsa-l5-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Hệ số cân bằng |hL - hR| ≤ 1 và Phân biệt 4 dạng mất cân bằng',
          narrative:
            '**Cây AVL** giữ chiều cao luôn ở $O(\\log N)$ nhờ bất biến: tại mọi nút $v$, $|h(v.\\text{left}) - h(v.\\text{right})| \\le 1$.\n\nNgay khi chèn làm tổ tiên gần nhất $z$ bị lệch $\\pm 2$:\n1. **LL (Trái-Trái)**: `rotateRight(z)`.\n2. **RR (Phải-Phải)**: `rotateLeft(z)`.\n3. **LR (Trái-Phải)**: `rotateLeft(z.left)` TRƯỚC, rồi `rotateRight(z)` SAU.\n4. **RL (Phải-Trái)**: `rotateRight(z.right)` TRƯỚC, rồi `rotateLeft(z)` SAU.',
          workedExamples: [
            {
              id: 'dsa-we-avl-lr',
              title: 'Ví dụ mẫu · Giải phẫu trường hợp LR trên 3 khóa [80, 20, 40]',
              problemStatement:
                'Chèn `80`, `20`, `40` (ba khóa đầu của dãy 2024 `80 20 40 30 10 100 70 90 50`). Quan sát cách xoay kép LR đưa `40` lên đỉnh và kiểm chứng vì sao các khóa `30..50` sau đó đều giữ cân bằng không cần xoay thêm.',
              steps: [
                {
                  label: 'Mất cân bằng tại 80 theo hướng Trái -> Phải (LR)',
                  markdownLatex:
                    'Sau khi chèn `40` làm con phải của `20`, `80` có $h_L = 2, h_R = 0 \\Rightarrow \\text{bf} = +2$.',
                },
                {
                  label: 'Hai bước xoay tách biệt & Phần còn lại',
                  markdownLatex:
                    'Bước 1: `rotateLeft(20)`; Bước 2: `rotateRight(80)` đưa **`40`** lên làm gốc `(20, 40, 80)`. Khi chèn tiếp `30, 10, 100, 70, 90, 50`, mọi nút đều duy trì $|bf| \\le 1$ nên không cần xoay thêm (33Z_AVLTrees.ppt).',
                },
              ],
              conclusion:
                'Dãy 2024 `[80, 20, 40, 30, 10, 100, 70, 90, 50]` chỉ xoay đúng 1 cặp LR tại khóa `40` và kết thúc với Inorder `10 20 30 40 50 70 80 90 100`.',
            },
          ],
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Lab AVL 2024: Cây gốc 40 sau 9 khóa',
            dsaPreset: DSA_AVL_2024,
          },
        },
        {
          id: 'dsa-l5-3-s2',
          phaseLabel: 'Thực hành',
          title: 'Dự đoán chuỗi phép xoay đơn rồi tua từng nhịp AVL 2024',
          narrative:
            'Chọn dự đoán cho tình huống chèn `30 -> 10 -> 20` để mở khóa bàn mô phỏng AVL và tua từng phép xoay trung gian trên bộ số `80 20 40 30 10 100 70 90 50`.',
          predictionPrompt: {
            question:
              'Khi chèn lần lượt `30`, `10`, `20` vào cây AVL rỗng, trình tự các phép xoay đơn diễn ra theo thứ tự nào?',
            options: [
              'Xoay trái tại con (rotate-left) rồi xoay phải tại gốc (rotate-right)',
              'Chỉ cần xoay phải một lần tại gốc 30',
            ],
            revealNote:
              'Chính xác là chuỗi hai bước `rotate-left -> rotate-right` (dạng LR)! Nếu chỉ xoay phải một lần tại `30`, nhánh `20` vẫn bị kẹt về bên phải của `10`.',
          },
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Lab Cây AVL: Theo dõi từng phép xoay đơn & xoay kép',
            caption: 'Mỗi bước trong xoay kép LR/RL đều có snapshot riêng để đối chiếu cây trung gian.',
            dsaPreset: DSA_AVL_2024,
            revealAfterPrediction: true,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Trong dãy AVL `80 20 40 30 10 100 70 90 50`, thao tác nào phục hồi cân bằng khi ba khóa đầu `80, 20, 40` vừa được chèn xong?',
            options: [
              {
                id: 'a',
                label: 'Xoay kép LR: xoay trái ở 20 rồi xoay phải ở 80, đưa 40 lên làm gốc tạm',
                explanation:
                  'Đúng! Khóa `40` nằm ở nhánh trái rồi rẽ phải, nên phải dùng LR để đẩy `40` lên giữa `20` và `80`.',
              },
              {
                id: 'b',
                label: 'Xoay kép RL: xoay phải ở 20 rồi xoay trái ở 80',
                explanation: 'Cây lệch sang nhánh trái (`20 < 80`) chứ không phải nhánh phải.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'dsa-l5-4',
      moduleId: 'dsa-m5',
      orderLabel: '5.4',
      title: 'Cây 2–3 & Đẳng cấu Cây Đỏ-Đen nghiêng trái (LLRB)',
      subtitle: '33BalancedSearchTrees.pdf · 3 bất biến màu & rotateLeft / rotateRight / flipColors',
      slideRange: '33BalancedSearchTrees.pdf (tr. 1–48)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'dsa-l5-4-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Biểu diễn nút 3-node bằng cạnh đỏ nghiêng trái & Thứ tự 3 phép sửa',
          narrative:
            '**Left-Leaning Red-Black Tree (LLRB)** ánh xạ 1–1 từ **Cây 2–3** hoàn hảo sang cây nhị phân chuẩn bằng cách gắn màu `RED` cho liên kết nối với cha:\n1. **Không bao giờ có cạnh đỏ nghiêng phải**.\n2. **Không có hai cạnh đỏ liên tiếp** nối xuống bên trái.\n3. **Cân bằng đen tuyệt đối**: mọi đường đi từ gốc tới `null` đi qua **cùng số cạnh đen** (và **nút gốc luôn mang màu ĐEN**).\n\nSau mỗi bước chèn cạnh `RED`, LLRB sửa ngược từ dưới lên đúng theo **thứ tự 3 dòng lệnh kinh điển**: `rotateLeft` $\\to$ `rotateRight` $\\to$ `flipColors`.',
          workedExamples: [
            {
              id: 'dsa-we-llrb-sea',
              title: 'Ví dụ mẫu · Chèn S, E, A vào LLRB minh họa cả 3 phép sửa',
              problemStatement:
                'Chèn lần lượt `S`, `E`, `A` vào LLRB rỗng để thấy sự phối hợp giữa `rotateRight` và `flipColors`.',
              steps: [
                {
                  label: 'Chèn S rồi chèn E (< S)',
                  markdownLatex:
                    '`S` là gốc ĐEN. Chèn `E` thành con trái cạnh **ĐỎ** của `S` (nghiêng trái hợp lệ).',
                },
                {
                  label: 'Chèn A (< E) -> Hai cạnh đỏ liên tiếp',
                  markdownLatex:
                    'Cả `(S-E)` và `(E-A)` đều **ĐỎ** liên tiếp bên trái $\\Rightarrow$ `rotateRight(S)` đưa `E` lên đỉnh có 2 con `A` (ĐỎ) và `S` (ĐỎ) $\\Rightarrow$ `flipColors(E)` biến cả 2 con thành **ĐEN**, còn gốc `E` ép về **ĐEN** (33BalancedSearchTrees.pdf)!',
                },
              ],
              conclusion: 'Thứ tự chuẩn `rotateLeft -> rotateRight -> flipColors` luôn đưa cây 2–3 về trạng thái cân bằng đen hoàn hảo.',
            },
          ],
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Lab LLRB: Theo dõi từng phép xoay & đảo màu',
            caption: 'Quan sát cạnh đỏ (màu đỏ đậm) luôn nghiêng trái và gốc luôn chuyển về ĐEN sau mỗi lần chèn.',
            dsaPreset: DSA_LLRB_EXAMPLE,
          },
        },
        {
          id: 'dsa-l5-4-s2',
          phaseLabel: 'Thực hành',
          title: 'Kiểm chứng chặn trên chiều cao 2 lg N của cây LLRB',
          narrative:
            'Tua hết dãy chèn `S E A R C H X M P L` ở bàn mô phỏng LLRB và kiểm tra số cạnh đen từ gốc tới mọi nút `null`.',
          workbench: {
            kind: 'dsa-tree-hash',
            title: 'Kiểm chứng bất biến Đỏ-Đen LLRB',
            dsaPreset: DSA_LLRB_EXAMPLE,
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Vì sao chiều cao tối đa của cây LLRB gồm $N$ nút không vượt quá $2 \\log_2 N$?',
            options: [
              {
                id: 'a',
                label: 'Cân bằng đen giới hạn số cạnh đen tối đa là log₂ N, và trên mỗi đường không thể có 2 cạnh đỏ liên tiếp',
                explanation:
                  'Chuẩn xác! Xen kẽ tối đa 1 cạnh đỏ cho mỗi cạnh đen dẫn tới độ dài đường đi dài nhất $\\le 2 \\log_2 N$.',
              },
              {
                id: 'b',
                label: 'Vì LLRB không bao giờ chứa bất kỳ cạnh đỏ nào',
                explanation: 'Cây LLRB chứa các cạnh đỏ nghiêng trái tương ứng với các nút 3-node của cây 2–3.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
  ],
};
