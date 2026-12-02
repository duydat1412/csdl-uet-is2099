import { CourseManifest } from '../../platform/types';
import { INT2210_EXAMS } from './exams';
import { INT2210_MODULE_1 } from './module1-analysis-union-find';
import { INT2210_MODULE_2 } from './module2-lists-stack-queue';
import { INT2210_MODULE_3 } from './module3-sorting-selection';
import { INT2210_MODULE_4 } from './module4-priority-queues';
import { INT2210_MODULE_5 } from './module5-search-trees';
import { INT2210_MODULE_6 } from './module6-hashing';
import { INT2210_MODULE_7 } from './module7-graphs';
import { INT2210_FORMULAS, INT2210_REFERENCE_TABS } from './references';
import {
  DSA_BFS_2024,
  DSA_HASH_2024,
  DSA_HEAP_INSERT_2024,
  DSA_LINEAR_QUEUE_2024,
} from './presets';

export const INT2210_COURSE: CourseManifest = {
  id: 'int2210',
  code: 'UET · INT2210 / CS1058',
  title: 'Cấu trúc Dữ liệu & Giải thuật (DSA)',
  shortTitle: 'CTDL & Giải thuật',
  faculty: 'Khoa Công nghệ Thông tin · VNU-UET',
  semesterTag: '2026–2027 · HK1 (Luyện thi Tự luận 100%)',
  accentHex: '#10B981',
  status: 'active',
  catalog: {
    color: '#A8EBCF',
    icon: 'network',
    summary: 'Theo dấu thuật toán, từ sắp xếp và cây tìm kiếm đến đồ thị.',
  },
  summary:
    'Lộ trình tự luận 100% theo chuẩn giáo trình Sedgewick/UET & đề thi thật 2022–2024: Đếm chính xác thao tác mảng, Union-Find, Stack/Queue, Sắp xếp & Tính ổn định, Binary Max-Heap, BST/AVL/LLRB, Bảng băm và Đồ thị (BFS, DFS, Tô-pô, MST, Dijkstra đa nguồn).',
  modules: [
    INT2210_MODULE_1,
    INT2210_MODULE_2,
    INT2210_MODULE_3,
    INT2210_MODULE_4,
    INT2210_MODULE_5,
    INT2210_MODULE_6,
    INT2210_MODULE_7,
  ],
  labs: [
    {
      id: 'dsa-lab-linear',
      title: 'Stack, Queue & Độ phức tạp',
      subtitle:
        'Trace Stack/Queue (đầu hàng bên phải), đếm read/write thực tế và Union-Find có nén đường.',
      badge: 'Chặng 1–2',
      engineKind: 'dsa-linear',
      dsaPreset: DSA_LINEAR_QUEUE_2024,
    },
    {
      id: 'dsa-lab-sort-heap',
      title: 'Sắp xếp & Binary Heap',
      subtitle:
        'Kiểm chứng tính ổn định, Quickselect/Counting Sort 0–30 và Insert/DelMax/Heapify 1-based.',
      badge: 'Chặng 3–4',
      engineKind: 'dsa-sort-heap',
      dsaPreset: DSA_HEAP_INSERT_2024,
    },
    {
      id: 'dsa-lab-tree-hash',
      title: 'Cây & Bảng băm',
      subtitle:
        'Duyệt BST, xóa Hibbard, từng phép xoay đơn/kép AVL, LLRB và Chaining vs Linear Probing.',
      badge: 'Chặng 5–6',
      engineKind: 'dsa-tree-hash',
      dsaPreset: DSA_HASH_2024,
    },
    {
      id: 'dsa-lab-graph',
      title: 'Đồ thị',
      subtitle:
        'BFS ít chặng, DFS, Sắp xếp Tô-pô, Prim/Kruskal MST và Dijkstra đa nguồn kèm nhiên liệu lượt về.',
      badge: 'Chặng 7',
      engineKind: 'dsa-graph',
      dsaPreset: DSA_BFS_2024,
    },
  ],
  exams: INT2210_EXAMS,
  formulaTabLabel: 'Công thức & Bất biến cốt lõi',
  formulaSections: INT2210_FORMULAS,
  referenceTabs: INT2210_REFERENCE_TABS,
};
