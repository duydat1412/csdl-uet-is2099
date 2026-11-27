import { FormulaSectionSpec, ReferenceTabSpec } from '../../platform/types';

export const EPN1096_FORMULAS: FormulaSectionSpec[] = [
  {
    id: 'epn-ref-electrostatics',
    title: 'Chặng 1 · Điện tĩnh & Tụ điện môi (Ch. 1–4)',
    markdownLatex: [
      '- **Chồng chất Coulomb**: $\\vec{E} = \\sum \\frac{k q_i(\\vec{r}-\\vec{r}_i)}{|\\vec{r}-\\vec{r}_i|^3}$; $V = \\sum \\frac{k q_i}{|\\vec{r}-\\vec{r}_i|}$ (với mốc $V(\\infty)=0$, $k = 8.9875517923\\times 10^9$ SI).',
      '- **Định luật Gauss**: $\\Phi_E = \\frac{Q_{\\text{trong}}}{\\varepsilon_0} = 4\\pi k Q_{\\text{trong}}$. Mặt cầu đối xứng: $E_r = \\frac{k Q_{\\text{trong}}}{r^2}$.',
      '- **Công lực điện**: $A_{AB} = q(V_A - V_B) = -\\Delta W_t$ (giữ nguyên dấu $q$).',
      '- **Tụ điện lấp kín điện môi $\\kappa \\ge 1$**: $C = \\kappa C_0$. Ngắt nguồn (giữ $Q$): $V = V_0/\\kappa, W = W_0/\\kappa$. Nối nguồn (giữ $V$): $Q = \\kappa Q_0, W = \\kappa W_0$.',
    ].join('\n'),
  },
  {
    id: 'epn-ref-circuits',
    title: 'Chặng 2 · Mạch DC/RC & Quá độ RL (Ch. 5–6, 10)',
    markdownLatex: [
      '- **Điện trở & nguồn có nội trở**: $R = \\rho\\frac{L}{S}$, $J = \\frac{I}{S}$, $I = \\frac{\\mathcal{E}}{R+r}$, $U = \\mathcal{E} - I r$.',
      '- **Kirchhoff 2 vòng (chiều kim đồng hồ)**: $I_{\\text{chung}} = I_1 - I_2$; nguồn dương đẩy dòng xuôi vòng ($+$ trên ở nhánh trái, $+$ dưới ở nhánh phải).',
      '- **Quá độ một hằng số thời gian**: RC có $\\tau = RC$, $v_C(t) = V_s + (V_0 - V_s)e^{-t/\\tau}$; RL có $\\tau = L/R$, $i(t) = I_\\infty + (I_0 - I_\\infty)e^{-t/\\tau}$, $v_L = V_s - i R$.',
    ].join('\n'),
  },
  {
    id: 'epn-ref-em',
    title: 'Chặng 3–4 · Từ trường, Cảm ứng, AC & Sóng EM (Ch. 7–12)',
    markdownLatex: [
      '- **Lorentz & Dây thẳng dài**: $\\vec{F} = q(\\vec{v}\\times\\vec{B})$ ($F_y = -q v_x B_z$, $R = \\frac{m|v_x|}{|q B_z|}$); $B_\\varphi = \\frac{\\mu_0 I}{2\\pi r}$.',
      '- **Faraday–Lenz**: $\\mathcal{E} = -N\\frac{\\Delta\\Phi}{\\Delta t}$ với từ thông $\\Phi$ đo theo cùng pháp tuyến dương cố định.',
      '- **RLC nối tiếp xác lập**: $\\omega = 2\\pi f$, $X_L = \\omega L$, $X_C = \\frac{1}{\\omega C}$, $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, $\\varphi = \\operatorname{atan2}(X_L - X_C, R)$, $P = I_{\\mathrm{rms}}^2 R$.',
      '- **Sóng phẳng chân không**: $E_0 = c B_0$, $I = \\frac{1}{2}\\varepsilon_0 c E_0^2$; áp suất bức xạ vuông góc $p_{\\text{hấp thụ}} = I/c$, $p_{\\text{phản xạ}} = 2I/c$.',
    ].join('\n'),
  },
  {
    id: 'epn-ref-optics-modern',
    title: 'Chặng 5–6 · Quang học & Lượng tử (Ch. 13–17)',
    markdownLatex: [
      '- **Snell & PXTP**: $n_1\\sin\\theta_i = n_2\\sin\\theta_t$ (góc đo từ pháp tuyến); PXTP khi $\\frac{n_1}{n_2}\\sin\\theta_i > 1$.',
      '- **Young & Một khe & Màng mỏng**: $i = \\frac{\\lambda L}{d}$ (góc nhỏ); tối 1 khe $a\\sin\\theta = m\\lambda$ ($m \\ge 1$), $y_m = L\\tan\\theta$; màng mỏng phản xạ từ thấp sang cao đảo pha $+\\pi$.',
      '- **Quang điện, Compton, de Broglie, Bất định**: $K_{\\max} = hf - A = eV_h$ (khi $hf \\ge A$); $\\Delta\\lambda = \\frac{h}{m_e c}(1-\\cos\\theta)$; $\\lambda = h/p$; $\\Delta x\\Delta p_x \\ge \\hbar/2$.',
    ].join('\n'),
  },
];

export const EPN1096_REFERENCE_TABS: ReferenceTabSpec[] = [
  {
    id: 'units-and-formulas',
    label: 'Đổi đơn vị & Chọn công thức',
    sections: [
      {
        id: 'epn-ref-prefixes',
        title: 'Bảng 1 · Quy đổi tiền tố SI, Năng lượng & Giá trị RMS',
        markdownLatex: [
          '| Đại lượng / Tiền tố | Hệ số đổi sang SI chuẩn | Ví dụ áp dụng & Lỗi hay gặp |',
          '| --- | --- | --- |',
          '| `m` (milli) | $\\times 10^{-3}$ | $1\\,\\mathrm{mm} = 10^{-3}\\,\\mathrm{m}$, nhưng $1\\,\\mathrm{mm^2} = 10^{-6}\\,\\mathrm{m^2}$ |',
          '| $\\mu$ (micro) | $\\times 10^{-6}$ | $1\\,\\mu\\mathrm{F} = 10^{-6}\\,\\mathrm{F}$, $1\\,\\mu\\mathrm{C} = 10^{-6}\\,\\mathrm{C}$ |',
          '| `n` (nano) | $\\times 10^{-9}$ | $\\lambda = 600\\,\\mathrm{nm} = 6\\times 10^{-7}\\,\\mathrm{m}$ |',
          '| `p` (pico) | $\\times 10^{-12}$ | $1\\,\\mathrm{pm} = 10^{-12}\\,\\mathrm{m}$ (Compton, tia X) |',
          '| `k` (kilo) | $\\times 10^{3}$ | $1\\,\\mathrm{k\\Omega}\\cdot 1\\,\\mathrm{mF} = 1\\,\\mathrm{s}$ |',
          '| `eV` $\\leftrightarrow$ `J` | $1\\,\\mathrm{eV} = e \\cdot 1\\,\\mathrm{J} = 1.602176634\\times 10^{-19}\\,\\mathrm{J}$ | Khi dùng $K_{\\max}(\\text{eV})$ thì $V_h(\\text{V})$ có trị số bằng $K_{\\max}(\\text{eV})$ |',
          '| Đỉnh (peak) $\\leftrightarrow$ RMS | $V_{\\mathrm{rms}} = V_0/\\sqrt{2},\\ I_{\\mathrm{rms}} = I_0/\\sqrt{2}$ | Công suất $P = I_{\\mathrm{rms}}^2 R$ dùng giá trị RMS |',
        ].join('\n'),
      },
      {
        id: 'epn-ref-conventions',
        title: 'Bảng 2 · Quy ước dấu & Điều kiện áp dụng mô hình',
        markdownLatex: [
          '| Mô hình | Quy ước dấu bắt buộc | Giới hạn & điều kiện áp dụng |',
          '| --- | --- | --- |',
          '| Kirchhoff 2 vòng | Hai dòng vòng thuận chiều kim đồng hồ; $I_{\\text{chung}} = I_1 - I_2$ | Nguồn dương là độ tăng thế thuận chiều vòng; chặn $\\Delta \\le 0$ |',
          '| Lorentz ($\\vec{v} \\parallel +x, \\vec{B} \\parallel \\pm z$) | $F_y = -q v_x B_z$ (giữ nguyên dấu $q, v_x, B_z$) | $R = m\\lvert v_x\\rvert / \\lvert q B_z\\rvert$ chỉ tồn tại khi $q v_x B_z \\ne 0$ |',
          '| Faraday–Lenz | $\\mathcal{E} = -N\\Delta\\Phi/\\Delta t$ theo cùng pháp tuyến dương | Từ thông tăng ($\\Delta\\Phi > 0$) cho suất điện động âm |',
          '| Giao thoa Young & Một khe | Young: sáng bậc $m$; Một khe: tối bậc $m \\ge 1$ | Young cần góc nhỏ $d \\ll L$; một khe yêu cầu $m\\lambda/a < 1$ để cắt màn |',
          '| Quang điện & de Broglie | Ngưỡng lý tưởng $hf \\ge A$; de Broglie $\\lambda = h/p$ | Chỉ dùng $p = \\sqrt{2mK}$ khi $K \\ll mc^2$ (electron $\\ll 511\\,\\mathrm{keV}$) |',
        ].join('\n'),
      },
    ],
  },
];
