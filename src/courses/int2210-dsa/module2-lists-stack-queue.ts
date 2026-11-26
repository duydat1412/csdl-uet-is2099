import { ModuleSpec } from '../../domain/types';
import { DSA_LINEAR_QUEUE_2024 } from './presets';

export const INT2210_MODULE_2: ModuleSpec = {
  id: 'dsa-m2',
  order: 2,
  title: 'Danh sách, Ngăn xếp & Hàng đợi',
  sourceFile: 'list.pdf · 13StacksAndQueues.pdf · Đề CK 2024 Câu 2',
  description:
    'Phân biệt chi phí mảng động gấp đôi (amortized O(1)) với danh sách liên kết đơn/đôi, làm chủ Stack/Postfix và giải trọn vẹn dạng bài Trace Queue + Đảo ngược Queue bằng 1 Stack.',
  lessons: [
    {
      id: 'dsa-l2-1',
      moduleId: 'dsa-m2',
      orderLabel: '2.1',
      title: 'Mảng động (Amortized Cost) & Danh sách liên kết',
      subtitle: 'list.pdf · 13StacksAndQueues.pdf · Nhân đôi dung lượng vs Nối con trỏ',
      slideRange: 'list.pdf (tr. 1–35) & 13StacksAndQueues.pdf (tr. 1–28)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'dsa-l2-1-s1',
          phaseLabel: 'Vấn đề',
          title: 'Tại sao mảng động tăng kích thước x2 mà không cộng thêm +10?',
          narrative:
            'Khi mảng đầy và ta cần chèn thêm phần tử mới:\n- **Cấp phát cộng thêm hằng số** (mỗi lần đầy cộng thêm $c$ ô): chèn $N$ phần tử đòi hỏi $c + 2c + \\dots + N \\approx \\frac{N^2}{2c} = O(N^2)$ phép chép!\n- **Chiến lược nhân đôi** (gấp đôi $2 \\times \\text{capacity}$ khi đầy, và thu hẹp một nửa khi dùng dưới $25\\%$): để đạt kích thước $N$, tổng số lần chép ở các mốc $1, 2, 4, \\dots, N$ chỉ là $1 + 2 + 4 + \\dots + N < 2N$. Chia đều cho $N$ phần tử $\\Rightarrow$ **chi phí khấu hao (amortized) $O(1)$ mỗi lần chèn**.',
          workedExamples: [
            {
              id: 'dsa-we-list-amortized',
              title: 'Ví dụ mẫu · Đếm tổng lượt truy cập mảng khi thêm N = 8 phần tử',
              problemStatement:
                'Mảng động bắt đầu từ `capacity = 1` và luôn nhân đôi khi đầy. Đếm tổng số lần ghi phần tử (gồm ghi phần tử mới + chép phần tử cũ sang mảng mới) khi `push` liên tiếp 8 phần tử.',
              steps: [
                {
                  label: 'Ghi trực tiếp 8 phần tử mới',
                  markdownLatex: 'Mỗi phép `push` ghi phần tử mới đúng 1 lần $\\Rightarrow 8$ lượt ghi.',
                },
                {
                  label: 'Chi phí chép khi mở rộng dung lượng',
                  markdownLatex:
                    'Đầy ở mốc $1 \\to 2$ (chép $1$), mốc $2 \\to 4$ (chép $2$), mốc $4 \\to 8$ (chép $4$). Tổng chép $= 1 + 2 + 4 = 7$ lượt.',
                },
              ],
              conclusion:
                'Tổng cộng $8 + 7 = 15 < 2 \\times 8$ lượt ghi, tức trung bình dưới $2$ lượt ghi/phần tử — cơ sở của chi phí khấu hao $O(1)$ (13StacksAndQueues.pdf tr. 20–26).',
            },
          ],
          workbench: {
            kind: 'dsa-linear',
            title: 'Lab Danh sách & Stack/Queue',
            caption: 'Quan sát trực quan chuỗi thao tác cấp phát và truy cập hai cấu trúc tuyến tính.',
            dsaPreset: DSA_LINEAR_QUEUE_2024,
          },
        },
        {
          id: 'dsa-l2-1-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Danh sách liên kết đơn vs đôi: Đánh đổi bộ nhớ và thao tác O(1)',
          narrative:
            '**Danh sách liên kết (Linked List)** dùng nút `Node(data, next[, prev])` cấp phát rời rạc:\n- Thêm/xóa ở đầu danh sách đơn (`addFirst`, `removeFirst`) và thêm cuối khi giữ con trỏ `tail` (`addLast`) luôn tốn **$O(1)$** thực sự ở mọi bước.\n- Tuy nhiên, truy cập ngẫu nhiên `get(i)` tốn **$O(N)$**, và thao tác **`removeLast()`** trên danh sách liên kết **đơn** vẫn tốn $O(N)$ nếu không có con trỏ `prev` (vì không thể lùi về nút đứng trước `tail`).',
          challenge: {
            type: 'quiz',
            prompt:
              'Trong danh sách liên kết **đơn** chỉ lưu hai con trỏ `head` và `tail` (không có `prev`), thao tác nào sau đây KHÔNG thể thực hiện trong thời gian $O(1)$?',
            options: [
              {
                id: 'a',
                label: 'Chèn một nút mới vào đầu danh sách (`addFirst`)',
                explanation: '`newNode.next = head; head = newNode;` chạy ngay trong $O(1)$.',
              },
              {
                id: 'b',
                label: 'Xóa nút cuối cùng (`removeLast`)',
                explanation:
                  'Chính xác! Dù có `tail`, để cập nhật `tail` trỏ về nút kế cuối và đặt `next = null`, ta vẫn phải duyệt từ `head` mất $O(N)$ vì không có con trỏ `prev`.',
              },
              {
                id: 'c',
                label: 'Chèn một nút mới vào cuối danh sách (`addLast`)',
                explanation: 'Có `tail` sẵn nên chỉ cần `tail.next = newNode; tail = newNode;` trong $O(1)$.',
              },
            ],
            correctOptionId: 'b',
          },
        },
      ],
    },
    {
      id: 'dsa-l2-2',
      moduleId: 'dsa-m2',
      orderLabel: '2.2',
      title: 'Ngăn xếp (Stack LIFO) & Tính biểu thức hậu tố',
      subtitle: '13StacksAndQueues.pdf · Vào sau ra trước & Giải mã RPN bằng 1 Stack',
      slideRange: '13StacksAndQueues.pdf (tr. 1–18)',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'dsa-l2-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Quy tắc LIFO và bẫy thứ tự toán hạng khi gặp dấu trừ / chia',
          narrative:
            'Ngăn xếp (**Stack**) tuân theo nguyên tắc **LIFO** (Last-In, First-Out): mọi thao tác `push` và `pop` đều diễn ra ở một đầu duy nhất gọi là `top`.\n\nKhi đánh giá biểu thức hậu tố (**Reverse Polish Notation**):\n- Gặp **số**: `push(val)` vào stack.\n- Gặp **toán tử** $\\diamond$: `b = pop()` (toán hạng **phải** lấy ra trước!), `a = pop()` (toán hạng **trái** lấy ra sau!), rồi `push(a \\diamond b)`.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Đảo thứ tự a - b thành b - a khi pop Stack',
              body: 'Với chuỗi hậu tố `5 3 -`, số `5` vào trước nằm dưới, `3` vào sau nằm ở đỉnh (`top`). Khi gặp `-`, lần `pop()` đầu tiên lấy ra `b = 3`, lần hai lấy ra `a = 5` $\\Rightarrow$ phép tính đúng là $5 - 3 = 2$, KHÔNG phải $3 - 5 = -2$.',
              slideSource: '13StacksAndQueues.pdf (tr. 30–36)',
            },
          ],
          workedExamples: [
            {
              id: 'dsa-we-rpn',
              title: 'Ví dụ mẫu · Tính biểu thức hậu tố 5 1 2 + 4 * + 3 -',
              problemStatement: 'Mô phỏng trạng thái Stack sau từng token của biểu thức `5 1 2 + 4 * + 3 -`.',
              steps: [
                {
                  label: 'Đẩy 5, 1, 2 rồi gặp +',
                  markdownLatex:
                    'Stack từ đáy lên đỉnh: `[5, 1, 2]`. Gặp `+`: `pop()` lấy `2` và `1`, đẩy `1 + 2 = 3` $\\Rightarrow$ `[5, 3]`.',
                },
                {
                  label: 'Đẩy 4 rồi gặp *, +, 3, -',
                  markdownLatex:
                    'Đẩy `4` $\\to [5, 3, 4]$. Gặp `*`: tính $3 \\times 4 = 12 \\to [5, 12]$. Gặp `+`: tính $5 + 12 = 17 \\to [17]$. Đẩy `3` $\\to [17, 3]$. Gặp `-`: tính $17 - 3 = 14$.',
                },
              ],
              conclusion: 'Kết quả cuối cùng nằm ở đỉnh Stack là **14** (13StacksAndQueues.pdf).',
            },
          ],
          workbench: {
            kind: 'dsa-linear',
            title: 'Lab Stack & Queue',
            caption: 'Theo dõi từng thao tác push/pop hoặc enqueue/dequeue trên cấu trúc tuyến tính.',
            dsaPreset: DSA_LINEAR_QUEUE_2024,
          },
        },
        {
          id: 'dsa-l2-2-s2',
          phaseLabel: 'Thực hành',
          title: 'Theo dõi trạng thái Stack khi đan xen push và pop',
          narrative:
            'Hãy chạy tay dãy lệnh `push(5), push(2), pop(), push(7), push(9), pop()` với đỉnh Stack ở bên phải.',
          workbench: {
            kind: 'dsa-linear',
            title: 'Kiểm chứng Stack (Đáy trái → Đỉnh phải)',
            dsaPreset: {
              kind: 'dsa-linear',
              input: {
                mode: 'stack-queue',
                operations: [
                  { kind: 'push', value: 5 },
                  { kind: 'push', value: 2 },
                  { kind: 'pop' },
                  { kind: 'push', value: 7 },
                  { kind: 'push', value: 9 },
                  { kind: 'pop' },
                ],
              },
            },
          },
          challenge: {
            type: 'dsa-trace',
            prompt:
              'Cho Stack rỗng ban đầu (đáy bên trái, đỉnh bên phải). Sau dãy lệnh `push(5), push(2), pop(), push(7), push(9), pop()`, các phần tử còn lại từ đáy đến đỉnh là gì (viết cách nhau bởi dấu cách)?',
            hints: [
              '`push(5), push(2)` $\\to$ `[5, 2]`. Sau `pop()` đầu $\\to$ `[5]`.',
              'Tiếp tục `push(7), push(9)` $\\to$ `[5, 7, 9]`, rồi `pop()` bỏ số `9` ở đỉnh.',
            ],
            solutionSummary: '5 7',
            grading: {
              kind: 'sequence',
              expected: '5 7',
            },
          },
        },
      ],
    },
    {
      id: 'dsa-l2-3',
      moduleId: 'dsa-m2',
      orderLabel: '2.3',
      title: 'Hàng đợi (Queue FIFO) & Đảo ngược Queue bằng 1 Stack',
      subtitle: '13StacksAndQueues.pdf · Đề CK 2024 Câu 2 · Quy ước Đầu hàng bên phải',
      slideRange: '13StacksAndQueues.pdf & Đề CK 2024 Câu 2',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'dsa-l2-3-s1',
          phaseLabel: 'Khám phá',
          title: 'Quy ước Đầu hàng bên phải (back → … → front) & Ý tưởng đảo ngược bằng 1 Stack',
          narrative:
            'Trong **Câu 2 Đề thi Cuối kỳ 2024**, đề bài dùng quy ước rất hay gặp ở UET: **đầu hàng (front — nơi `dequeue`) nằm ở bên PHẢI**, còn **đuôi hàng (back — nơi `enqueue`) nằm ở bên TRÁI**. Ví dụ khi `enqueue(2)` rồi `enqueue(1)`, trạng thái Queue là `[1, 2]`; gọi `dequeue()` sẽ rút phần tử bên phải là `2`, còn lại `[1]`.\n\n**Bài toán đảo ngược Queue**: Làm thế nào đảo ngược thứ tự toàn bộ Queue `q` khi chỉ được cấp thêm **duy nhất 1 Stack phụ `s`**?\n1. Chừng nào `!q.isEmpty()`, đẩy `s.push(q.dequeue())` — phần tử ra trước của Queue bị dìm xuống đáy Stack, phần tử vào sau cùng trồi lên đỉnh Stack.\n2. Chừng nào `!s.isEmpty()`, trả ngược `q.enqueue(s.pop())` — thứ tự FIFO bị lật hoàn toàn thành đảo ngược!',
          workedExamples: [
            {
              id: 'dsa-we-queue-2024',
              title: 'Ví dụ mẫu · Trace chuẩn Câu 2 Đề CK 2024',
              problemStatement:
                'Bắt đầu từ Queue rỗng `q` (đầu hàng bên phải). Thực hiện lần lượt: `enqueue(3)`, `dequeue()`, `isEmpty()`, `enqueue(2)`, `enqueue(1)`, `dequeue()`.',
              steps: [
                {
                  label: '3 bước đầu: enqueue(3) -> dequeue() -> isEmpty()',
                  markdownLatex:
                    '`enqueue(3)` $\\to [3]$; `dequeue()` rút `3` $\\to []$; `isEmpty()` trả về `true`, hàng đợi vẫn rỗng `[]`.',
                },
                {
                  label: '3 bước sau: enqueue(2) -> enqueue(1) -> dequeue()',
                  markdownLatex:
                    '`enqueue(2)` $\\to [2]$; `enqueue(1)` thêm vào đuôi bên trái $\\to [1, 2]$; `dequeue()` rút phần tử đầu bên phải là **`2`**, hàng đợi còn lại **`[1]`**.',
                },
              ],
              conclusion: 'Giá trị trả về cuối cùng là `2` và Queue còn lại đúng phần tử `1` (Đề CK 2024 Câu 2).',
            },
          ],
          workbench: {
            kind: 'dsa-linear',
            title: 'Lab Queue 2024 & Đảo ngược bằng 1 Stack',
            caption: 'Bấm "Bước tiếp" để xem trạng thái từng bước với đầu hàng bên phải, sau đó thử chế độ Đảo Queue.',
            dsaPreset: DSA_LINEAR_QUEUE_2024,
          },
        },
        {
          id: 'dsa-l2-3-s2',
          phaseLabel: 'Thực hành',
          title: 'Tự nhập lại trạng thái Queue sau dãy thao tác Câu 2 (2024)',
          narrative:
            'Sau khi chạy hết 6 thao tác `enqueue(3), dequeue(), isEmpty(), enqueue(2), enqueue(1), dequeue()`, hãy kiểm chứng kết quả cuối cùng của Queue `q` và giá trị `returned`.',
          workbench: {
            kind: 'dsa-linear',
            title: 'Kiểm chứng Queue 2024',
            dsaPreset: DSA_LINEAR_QUEUE_2024,
          },
          challenge: {
            type: 'dsa-trace',
            prompt:
              'Sau dãy lệnh `enqueue(3), dequeue(), isEmpty(), enqueue(2), enqueue(1), dequeue()`, hãy nhập dòng trạng thái cuối gồm: phần tử còn lại trong Queue và giá trị `dequeue()` cuối vừa lấy ra (cách nhau bằng dấu cách, ví dụ `... ...`):',
            hints: [
              'Sau `enqueue(2)` và `enqueue(1)`, đầu hàng bên phải giữ `2`, đuôi hàng bên trái giữ `1`.',
              '`dequeue()` cuối cùng lấy ra `2` ở đầu hàng bên phải, trong Queue chỉ còn duy nhất `1`.',
            ],
            solutionSummary: '1 2',
            grading: {
              kind: 'sequence',
              expected: '1 2',
            },
          },
        },
      ],
    },
  ],
};
