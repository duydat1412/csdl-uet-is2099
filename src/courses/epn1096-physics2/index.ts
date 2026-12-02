import { CourseManifest } from '../../platform/types';
import { EPN1096_EXAMS } from './exams';
import { EPN1096_MODULE_1 } from './module1-electrostatics';
import { EPN1096_MODULE_2 } from './module2-dc-circuits';
import { EPN1096_MODULE_3 } from './module3-magnetism-induction';
import { EPN1096_MODULE_4 } from './module4-ac-em-waves';
import { EPN1096_MODULE_5 } from './module5-optics';
import { EPN1096_MODULE_6 } from './module6-modern-physics';
import { EPN_FIELD_SYMMETRY, EPN_LORENTZ, EPN_SNELL_REFRACT, EPN_TWO_MESH } from './presets';
import { EPN1096_FORMULAS, EPN1096_REFERENCE_TABS } from './references';

export const EPN1096_COURSE: CourseManifest = {
  id: 'epn1096',
  code: 'UET · EPN1096',
  title: 'Vật lí đại cương 2',
  shortTitle: 'Vật lí ĐC 2',
  faculty: 'Vật lý Kỹ thuật · VNU-UET',
  semesterTag: '2026–2027 · Ch. 1–17 · Luyện thi Tự luận',
  accentHex: '#0EA5E9',
  status: 'active',
  catalog: {
    color: '#ACE8FC',
    icon: 'atom',
    summary: 'Mô phỏng điện, từ và quang học. Luyện giải bài tập với đơn vị SI.',
  },
  summary:
    'Lộ trình 6 chặng · 24 bài học micro-step từ Điện tĩnh, Mạch DC/AC, Từ trường, Sóng điện từ đến Quang học và Vật lí hiện đại, kèm 4 Lab tính chuẩn SI và 2 đề luyện tự luận.',
  modules: [
    EPN1096_MODULE_1,
    EPN1096_MODULE_2,
    EPN1096_MODULE_3,
    EPN1096_MODULE_4,
    EPN1096_MODULE_5,
    EPN1096_MODULE_6,
  ],
  labs: [
    {
      id: 'epn-lab-electrostatics',
      title: 'Điện tĩnh (Coulomb · Gauss · Tụ)',
      subtitle: 'Chồng chất vectơ E và thế V, thông lượng Gauss cầu, tụ có điện môi giữ Q hay V.',
      badge: 'Chặng 1',
      engineKind: 'physics-electrostatics',
      physicsPreset: EPN_FIELD_SYMMETRY,
    },
    {
      id: 'epn-lab-circuits',
      title: 'Mạch điện DC/AC & Quá độ',
      subtitle: 'Kirchhoff hai vòng có dấu, nạp/xả RC, quá độ RL và cộng hưởng/pha RLC nối tiếp.',
      badge: 'Chặng 2 & 4',
      engineKind: 'physics-circuits',
      physicsPreset: EPN_TWO_MESH,
    },
    {
      id: 'epn-lab-electromagnetism',
      title: 'Từ trường, Cảm ứng & Sóng EM',
      subtitle: 'Lực Lorentz theo dấu q, từ trường dây thẳng dài, Faraday–Lenz có dấu và sóng phẳng EM.',
      badge: 'Chặng 3 & 4',
      engineKind: 'physics-electromagnetism',
      physicsPreset: EPN_LORENTZ,
    },
    {
      id: 'epn-lab-optics',
      title: 'Quang học & Hiệu ứng Quang điện',
      subtitle: 'Snell & PXTP, Young, màng mỏng đếm đảo pha, một khe Fraunhofer và ngưỡng quang điện.',
      badge: 'Chặng 5 & 6',
      engineKind: 'physics-optics',
      physicsPreset: EPN_SNELL_REFRACT,
    },
  ],
  exams: EPN1096_EXAMS,
  formulaTabLabel: 'Công thức Điện–Từ–Quang–Lượng tử',
  formulaSections: EPN1096_FORMULAS,
  referenceTabs: EPN1096_REFERENCE_TABS,
};
