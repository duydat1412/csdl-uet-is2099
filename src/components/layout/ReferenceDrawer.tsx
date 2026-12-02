import React, { useEffect, useRef, useState } from 'react';
import {
  Component1Icon,
  Cross2Icon,
  FileTextIcon,
  LayersIcon,
  ReaderIcon,
  TableIcon,
} from '@radix-ui/react-icons';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerHandle,
} from '@/components/ui/liqui/drawer';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import { findCourseById } from '../../courses/registry';
import { useHub } from '../../platform/store/hubStore';
import { CourseManifest } from '../../platform/types';
import { MathFormula } from '../common/MathFormula';
import { RichText } from '../common/RichText';
import { Surface } from '../common/Surface';

export interface ReferenceDrawerProps {
  open: boolean;
  onClose: () => void;
  course?: CourseManifest;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

type RefTab = 'algebra' | 'norm-sql' | 'er' | 'mapping';

const UET_CRITICAL_TABLE_MARKDOWN = [
  '| Độ tin cậy | Hai đuôi $\\alpha$ | Một đuôi $\\alpha/2$ | $Z_{\\text{crit}}$ | $t_{df=5}$ | $t_{df=10}$ | $t_{df=20}$ | $t_{df=30}$ |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  '| $80\\%$ | $0.20$ | $0.10$ | $1.282$ | $1.476$ | $1.372$ | $1.325$ | $1.310$ |',
  '| $90\\%$ | $0.10$ | $0.05$ | $1.645$ | $2.015$ | $1.812$ | $1.725$ | $1.697$ |',
  '| $95\\%$ | $0.05$ | $0.025$ | $1.960$ | $2.571$ | $2.228$ | $2.086$ | $2.042$ |',
  '| $98\\%$ | $0.02$ | $0.01$ | $2.326$ | $3.365$ | $2.764$ | $2.528$ | $2.457$ |',
  '| $99\\%$ | $0.01$ | $0.005$ | $2.576$ | $4.032$ | $3.169$ | $2.845$ | $2.750$ |',
].join('\n');

const UET_NORMAL_PHI_MARKDOWN = [
  '| $z$ | $\\Phi(z) = P(Z \\le z)$ | $z$ | $\\Phi(z) = P(Z \\le z)$ |',
  '| --- | --- | --- | --- |',
  '| $-2.50$ | $0.0062$ | $0.50$ | $0.6915$ |',
  '| $-2.00$ | $0.0228$ | $1.00$ | $0.8413$ |',
  '| $-1.96$ | $0.0250$ | $1.28$ | $0.8997$ |',
  '| $-1.645$ | $0.0500$ | $1.645$ | $0.9500$ |',
  '| $-1.00$ | $0.1587$ | $1.96$ | $0.9750$ |',
  '| $-0.50$ | $0.3085$ | $2.00$ | $0.9772$ |',
  '| $0.00$ | $0.5000$ | $2.576$ | $0.9950$ |',
].join('\n');

export const ReferenceDrawer: React.FC<ReferenceDrawerProps> = ({
  open,
  onClose,
  course,
  returnFocusRef,
}) => {
  const { state: hubState } = useHub();
  const activeCourse = course ?? findCourseById(hubState.activeCourseId);
  const isIs2099 = activeCourse.id === 'is2099';

  const [tab, setTab] = useState<RefTab>('algebra');
  const [courseTab, setCourseTab] = useState<string>('formulas');
  const [isNarrow, setIsNarrow] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  const capturedTriggerRef = useRef<HTMLElement | null>(null);
  const prevOpenRef = useRef<boolean>(false);

  if (open && !prevOpenRef.current && typeof document !== 'undefined') {
    const active = document.activeElement;
    if (active instanceof HTMLElement && active !== document.body) {
      capturedTriggerRef.current = active;
    }
  }
  prevOpenRef.current = open;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsNarrow(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const extraTabs = activeCourse.referenceTabs ?? [];
  const hasValidTab =
    courseTab === 'formulas' ||
    (courseTab === 'tables' && activeCourse.id === 'mat1052') ||
    extraTabs.some((t) => t.id === courseTab);
  const effectiveCourseTab = hasValidTab ? courseTab : 'formulas';

  useEffect(() => {
    setCourseTab('formulas');
  }, [activeCourse.id]);

  const nonIs2099Tabs = [
    {
      id: 'formulas',
      label: activeCourse.formulaTabLabel ?? 'Công thức cốt lõi (LaTeX)',
      Icon: FileTextIcon,
    },
    ...(activeCourse.id === 'mat1052'
      ? [{ id: 'tables', label: 'Bảng tra Z & Student-t (UET)', Icon: TableIcon }]
      : []),
    ...extraTabs.map((t) => ({ id: t.id, label: t.label, Icon: LayersIcon })),
  ];

  const is2099Tabs: Array<{ id: RefTab; label: string; Icon: React.FC<{ className?: string }> }> = [
    { id: 'algebra', label: 'Đại số QH (C3_2)', Icon: FileTextIcon },
    { id: 'norm-sql', label: 'Chuẩn hóa & SQL (C4_1)', Icon: Component1Icon },
    { id: 'er', label: 'ER & EER (C2)', Icon: LayersIcon },
    { id: 'mapping', label: 'Ánh xạ ER → Bảng (C3_1)', Icon: TableIcon },
  ];

  return (
    <Drawer
      open={open}
      swipeDirection={isNarrow ? 'down' : 'right'}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      onOpenChangeComplete={(nextOpen) => {
        if (!nextOpen && typeof document !== 'undefined' && document.activeElement === document.body) {
          const target =
            returnFocusRef?.current && returnFocusRef.current.isConnected
              ? returnFocusRef.current
              : capturedTriggerRef.current && capturedTriggerRef.current.isConnected
                ? capturedTriggerRef.current
                : null;
          target?.focus({ preventScroll: true });
        }
      }}
    >
      <DrawerContent
        side={isNarrow ? 'bottom' : 'right'}
        aria-label="Sổ tay Ký hiệu và Công thức chuẩn UET"
        finalFocus={() => {
          const explicit = returnFocusRef?.current;
          if (explicit && explicit.isConnected) return explicit;
          const captured = capturedTriggerRef.current;
          if (captured && captured.isConnected) return captured;
          return true;
        }}
        className={
          isNarrow
            ? 'max-w-[calc(100vw-0.75rem)]'
            : 'w-[35rem] max-w-[calc(100vw-2rem)]'
        }
      >
        {isNarrow && <DrawerHandle />}

        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ReaderIcon
              className="w-4 h-4 shrink-0"
              style={{ color: 'var(--accent-primary)' }}
              aria-hidden
            />
            <div className="min-w-0">
              <h2 className="text-sm font-bold leading-tight truncate">
                {isIs2099
                  ? 'Sổ tay Ký hiệu & Công thức UET'
                  : `${activeCourse.code} · Sổ tay Công thức & Tra cứu`}
              </h2>
              <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                {isIs2099
                  ? 'Chuẩn bài giảng Nhập môn Cơ sở dữ liệu (C1 → C4_1 & SQL)'
                  : activeCourse.title}
              </p>
            </div>
          </div>

          <DrawerClose
            render={
              <button
                type="button"
                aria-label="Đóng sổ tay"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-xl border transition-colors cursor-pointer shrink-0"
                style={{
                  backgroundColor: 'var(--bg-surface-solid)',
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-strong)',
                }}
              />
            }
          >
            <Cross2Icon className="w-4 h-4" aria-hidden />
          </DrawerClose>
        </div>

        {/* Liqui Tabs wrapping strip + DrawerBody so TabsTab <-> TabsPanel ARIA pairs stay valid across all courses */}
        {!isIs2099 ? (
          <Tabs
            key={activeCourse.id}
            value={effectiveCourseTab}
            onValueChange={(nextId) => {
              if (typeof nextId === 'string') setCourseTab(nextId);
            }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div
              className="px-4 py-2.5 border-b overflow-x-auto shrink-0"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <TabsList aria-label="Danh mục tra cứu theo học phần" className="min-w-max">
                {nonIs2099Tabs.map(({ id, label, Icon }) => (
                  <TabsTab
                    key={id}
                    value={id}
                    className="min-h-[36px] px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden />
                    <span>{label}</span>
                  </TabsTab>
                ))}
                <TabsIndicator />
              </TabsList>
            </div>

            <DrawerBody
              data-testid="reference-drawer-scroll"
              className="p-5 space-y-4 text-sm leading-relaxed"
            >
              <TabsPanel keepMounted value="formulas" className="pt-0 space-y-4">
                {activeCourse.formulaSections.length > 0 ? (
                  activeCourse.formulaSections.map((sec) => (
                    <Surface
                      key={sec.id}
                      className="rounded-xl p-3.5 border space-y-2"
                      style={{
                        backgroundColor: 'var(--bg-surface-solid)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <h3
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {sec.title}
                      </h3>
                      <div className="overflow-x-auto">
                        <RichText content={sec.markdownLatex} />
                      </div>
                    </Surface>
                  ))
                ) : (
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Môn học này chưa khai báo mục công thức riêng.
                  </p>
                )}
              </TabsPanel>

              {extraTabs.map((extra) => (
                <TabsPanel key={extra.id} keepMounted value={extra.id} className="pt-0 space-y-4">
                  {extra.sections.map((sec) => (
                    <Surface
                      key={sec.id}
                      className="rounded-xl p-3.5 border space-y-2"
                      style={{
                        backgroundColor: 'var(--bg-surface-solid)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <h3
                        className="text-xs font-bold tracking-wide"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {sec.title}
                      </h3>
                      <div className="overflow-x-auto">
                        <RichText content={sec.markdownLatex} />
                      </div>
                    </Surface>
                  ))}
                </TabsPanel>
              ))}

              {activeCourse.id === 'mat1052' && (
                <TabsPanel keepMounted value="tables" className="pt-0 space-y-4">
                  <Surface
                    className="rounded-xl p-3.5 border space-y-2"
                    style={{
                      backgroundColor: 'var(--bg-surface-solid)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <h3
                      className="text-xs font-bold tracking-wide"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <RichText content={'Bảng 1 · Giá trị tới hạn $Z_{\\alpha/2}$ và Student-$t_{\\alpha/2, df}$ thường dùng'} />
                    </h3>
                    <div className="overflow-x-auto">
                      <RichText content={UET_CRITICAL_TABLE_MARKDOWN} />
                    </div>
                  </Surface>

                  <Surface
                    className="rounded-xl p-3.5 border space-y-2"
                    style={{
                      backgroundColor: 'var(--bg-surface-solid)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <h3
                      className="text-xs font-bold tracking-wide"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <RichText content={'Bảng 2 · Phân phối Chuẩn Tắc $\\Phi(z) = P(Z \\le z)$ nhanh'} />
                    </h3>
                    <div className="overflow-x-auto">
                      <RichText content={UET_NORMAL_PHI_MARKDOWN} />
                    </div>
                    <div className="text-xs pt-1" style={{ color: 'var(--text-muted)' }}>
                      <RichText content={'Ghi nhớ: $P(Z > z) = 1 - \\Phi(z)$ và $\\Phi(-z) = 1 - \\Phi(z)$. Trong bài thi UET, bạn có thể mở **Phòng Lab Phân phối** để tra $\\Phi(z)$ tới 4 chữ số thập phân.'} />
                    </div>
                  </Surface>
                </TabsPanel>
              )}
            </DrawerBody>
          </Tabs>
        ) : (
          <Tabs
            key="is2099"
            value={tab}
            onValueChange={(nextId) => {
              if (typeof nextId === 'string') setTab(nextId as RefTab);
            }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div
              className="px-4 py-2.5 border-b overflow-x-auto shrink-0"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <TabsList aria-label="Danh mục ký hiệu Cơ sở dữ liệu" className="min-w-max">
                {is2099Tabs.map(({ id, label, Icon }) => (
                  <TabsTab
                    key={id}
                    value={id}
                    className="min-h-[36px] px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden />
                    <span>{label}</span>
                  </TabsTab>
                ))}
                <TabsIndicator />
              </TabsList>
            </div>

            <DrawerBody
              data-testid="reference-drawer-scroll"
              className="p-5 space-y-4 text-sm leading-relaxed"
            >
              <TabsPanel keepMounted value="algebra" className="pt-0 space-y-4">
                  <section className="space-y-2">
                    <h3
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      1. Phép toán một ngôi &amp; Đổi tên (C3_2 tr. 26–49)
                    </h3>
                    <Surface
                      className="rounded-xl p-3.5 space-y-2.5 border"
                      style={{ backgroundColor: 'var(--bg-surface-solid)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div>
                        <div className="font-semibold text-xs mb-1">Phép chọn (Selection — lọc ngang các bộ)</div>
                        <MathFormula tex="\sigma_{F}(R) = \{ t \in R \mid F(t) = \text{true} \}" displayMode />
                      </div>
                      <div>
                        <div className="font-semibold text-xs mb-1">Phép chiếu (Projection — trích cột &amp; tự động khử trùng tập hợp)</div>
                        <MathFormula tex="\pi_{A_1, A_2, \dots, A_k}(R)" displayMode />
                      </div>
                      <div>
                        <div className="font-semibold text-xs mb-1">Phép gán &amp; Phép đổi tên (Assignment &amp; Rename)</div>
                        <MathFormula tex="T \leftarrow E \quad;\quad \rho_{S(B_1, \dots, B_n)}(R)" displayMode />
                      </div>
                    </Surface>
                  </section>

                  <section className="space-y-2">
                    <h3
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      2. Tập hợp, Đề-các &amp; Các phép Nối (C3_2 tr. 18–67, 100–106)
                    </h3>
                    <Surface
                      className="rounded-xl p-3.5 space-y-2.5 border"
                      style={{ backgroundColor: 'var(--bg-surface-solid)', borderColor: 'var(--border-subtle)' }}
                    >
                      <RichText
                        content={[
                          '- **Khả hợp (Union Compatibility)**: $R(A_1,\\dots,A_n)$ và $S(B_1,\\dots,B_m)$ khả hợp khi $n = m$ và $\\Dom(A_i) = \\Dom(B_i)$ với mọi $1 \\le i \\le n$.',
                          '- **Hợp, Giao, Trừ**: $R \\cup S$, $R \\cap S$, $R - S$ (chú ý $R - S \\ne S - R$).',
                          '- **Tích Đề-các & Nối có điều kiện**: $R \\times S$ và $R \\bowtie_{F} S = \\sigma_{F}(R \\times S)$.',
                          '- **Nối tự nhiên (Natural Join)**: $R * S$ tự động bằng trên mọi thuộc tính trùng tên và **giữ lại 1 cột chung** (làm rơi bộ có `null` ở cột nối).',
                          '- **Nối ngoài (Outer Joins)**: Trái $R \\lojoin S$, Phải $R \\rojoin S$, Đầy đủ $R \\fojoin S$ (giữ bộ lẻ đôi bằng `null`).',
                        ].join('\n')}
                      />
                    </Surface>
                  </section>

                  <section className="space-y-2">
                    <h3
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      3. Phép chia 4 bước &amp; Hàm gộp nhóm (C3_2 tr. 79–98)
                    </h3>
                    <Surface
                      className="rounded-xl p-3.5 space-y-2 border"
                      style={{ backgroundColor: 'var(--bg-surface-solid)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="text-xs font-semibold">
                        <RichText content={'Phép chia $R(Z) \\div S(X)$ với $X \\subseteq Z$ và $Y = Z - X$:'} />
                      </div>
                      <MathFormula
                        tex="T_1 \leftarrow \pi_Y(R) \;;\; T_2 \leftarrow \pi_Y((S \times T_1) - R) \;;\; T \leftarrow T_1 - T_2"
                        displayMode
                      />
                      <div className="text-xs font-semibold pt-1">
                        <RichText content={'Gom nhóm & Hàm tập hợp ($\\text{COUNT}(A)$ bỏ qua `null`, còn $\\text{COUNT}(*)$ đếm mọi bộ):'} />
                      </div>
                      <MathFormula
                        tex="{}_{G_1, \dots, G_k}\mathcal{F}_{f_1(A_1), \dots, f_m(A_m)}(R)"
                        displayMode
                      />
                    </Surface>
                  </section>
              </TabsPanel>

              <TabsPanel keepMounted value="er" className="pt-0 space-y-4">
                <section className="space-y-3">
                  <Surface
                    className="rounded-xl p-3.5 border space-y-2"
                    style={{ backgroundColor: 'var(--bg-surface-solid)', borderColor: 'var(--border-subtle)' }}
                  >
                    <h3
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      Ký hiệu sơ đồ ER / EER chuẩn bài giảng UET
                    </h3>
                    <div className="overflow-x-auto">
                      <RichText
                        content={[
                          '| Khái niệm | Ký hiệu trên slide UET | Ví dụ tiêu biểu |',
                          '| --- | --- | --- |',
                          '| Kiểu thực thể mạnh | Hình chữ nhật nét đơn | `NHANVIEN`, `PHONGBAN` |',
                          '| Kiểu thực thể yếu | Hình chữ nhật **nét đôi** + liên kết xác định **thoi nét đôi** | `THANNHAN` phụ thuộc `NHANVIEN` |',
                          '| Thuộc tính khóa | Hình bầu dục, tên **gạch chân nét liền** | $\\underline{\\text{MANV}}$ |',
                          '| Khóa bộ phận (Partial Key) | Hình bầu dục, tên **gạch chân nét đứt** | `TEN_TN` của `THANNHAN` |',
                          '| Thuộc tính đa trị | Hình bầu dục **nét đôi** | `DIADIEM` của `PHONGBAN`, `BANGCAP` |',
                          '| Thuộc tính dẫn xuất | Hình bầu dục **nét đứt** | `TUOI`, `TONG_NV` |',
                          '| Ràng buộc $(\\min, \\max)$ | Đặt **ngay sát thực thể đang xét** (ngược phía với $1:N$ cổ điển) | `NV (1,1) — Lam_viec — (1,n) PB` |',
                          '| Chuyên biệt hóa EER | Vòng tròn `(d)` rời rạc / `(o)` chồng lấn / `(u)` hội + ký hiệu $\\subset$ trên nhánh con | `NHANVIEN` $\\to$ `THUKY`, `KYSU` |',
                        ].join('\n')}
                      />
                    </div>
                  </Surface>
                </section>
              </TabsPanel>

              <TabsPanel keepMounted value="mapping" className="pt-0 space-y-4">
                <section className="space-y-3">
                  <Surface
                    className="rounded-xl p-3.5 border space-y-2"
                    style={{ backgroundColor: 'var(--bg-surface-solid)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="text-xs font-semibold">
                      <RichText content={'7 Quy tắc vàng chuyển ER/EER sang Lược đồ Quan hệ (C3_1 tr. 26–40)'} />
                    </div>
                    <RichText
                      content={[
                        '1. **Thực thể mạnh**: Tạo bảng mới, giữ các thuộc tính đơn; tách thuộc tính phức hợp thành các thuộc tính thành phần đơn.',
                        '2. **Thực thể yếu $W$ (chủ $E$)**: Tạo bảng cho $W$, đưa khóa chính của $E$ vào làm khóa ngoại, **khóa chính của $W$ = $\\text{PK}(E) \\cup \\text{PartialKey}(W)$**.',
                        '3. **Liên kết $1:1$**: Đưa khóa chính bên tham gia bộ phận $(0,1)$ sang bên tham gia toàn bộ $(1,1)$ làm khóa ngoại (hoặc gộp bảng nếu cả hai đều $(1,1)$).',
                        '4. **Liên kết $1:N$**: **Luôn lấy khóa chính của phía $1$ chép sang phía $N$** làm khóa ngoại (kèm các thuộc tính riêng của liên kết). Tuyệt đối không chép ngược lại!',
                        '5. **Liên kết $N:M$**: Bắt buộc tách thành **bảng liên kết mới** có khóa chính là cặp khóa ngoại từ hai thực thể.',
                        '6. **Thuộc tính đa trị $A$**: Tách thành bảng mới có khóa chính gồm $(\\text{PK}(E), A)$.',
                        '7. **Liên kết bậc $n \\ge 3$ & Kế thừa EER**: Liên kết $n$-ngôi tách bảng mới; lớp con EER nhận lại khóa chính của lớp cha làm cả `PK` lẫn `FK` (hoặc gộp theo tùy chọn 8A–8D).',
                      ].join('\n')}
                    />
                  </Surface>
                </section>
              </TabsPanel>

              <TabsPanel keepMounted value="norm-sql" className="pt-0 space-y-4">
                <section className="space-y-3">
                  <Surface
                    className="rounded-xl p-3.5 border space-y-2.5"
                    style={{ backgroundColor: 'var(--bg-surface-solid)', borderColor: 'var(--border-subtle)' }}
                  >
                    <h3
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      Phụ thuộc hàm &amp; Các Dạng chuẩn 1NF → BCNF (C4_1.pdf)
                    </h3>
                    <RichText
                      content={[
                        '- **Tiên đề Armstrong**: Phản xạ ($Y \\subseteq X \\implies X \\to Y$), Gia tăng ($X \\to Y \\implies XZ \\to YZ$), Bắc cầu ($X \\to Y, Y \\to Z \\implies X \\to Z$).',
                        '- **Tìm khóa theo $(L, M, R)$**: Nhóm chỉ ở vế trái/cô lập ($L$) bắt buộc nằm trong mọi khóa; ghép dần các phần tử ở nhóm hai vế ($M$) đến khi $K^+ = R$.',
                        '- **Tách nhị phân Bảo toàn thông tin**: $(R_1 \\cap R_2)^+ \\supseteq R_1$ hoặc $(R_1 \\cap R_2)^+ \\supseteq R_2$.',
                        '- **Chuẩn 3NF vs BCNF**: Với mọi $X \\to A$ không tầm thường, **3NF** cho phép $X$ là siêu khóa *hoặc* $A$ là thuộc tính khóa; **BCNF** bắt buộc **$X$ phải là siêu khóa**.',
                      ].join('\n')}
                    />
                  </Surface>

                  <Surface
                    className="rounded-xl p-3.5 border space-y-2"
                    style={{ backgroundColor: 'var(--bg-surface-solid)', borderColor: 'var(--border-subtle)' }}
                  >
                    <h3
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      Quy đổi Chuẩn sang SQL Cuối kỳ
                    </h3>
                    <RichText
                      content={[
                        '- **Phép chiếu $\\pi$**: `SELECT DISTINCT ...` (SQL không tự khử trùng).',
                        '- **Thứ tự 6 mệnh đề SQL**: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.',
                        '- **Phép chia $R \\div S$**: Dùng hai tầng **`WHERE NOT EXISTS (... AND NOT EXISTS (...))`**.',
                      ].join('\n')}
                    />
                  </Surface>
                </section>
              </TabsPanel>
            </DrawerBody>
          </Tabs>
        )}
      </DrawerContent>
    </Drawer>
  );
};
