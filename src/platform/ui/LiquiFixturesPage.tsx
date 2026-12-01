import React, { useState } from 'react';
import { Surface } from '@/components/common/Surface';
import { AuroraBackground } from '@/components/ui/glin/aurora-background';
import { BlurFade } from '@/components/ui/glin/blur-fade';
import { DotPattern } from '@/components/ui/glin/dot-pattern';
import { Button } from '@/components/ui/liqui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/liqui/drawer';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import { Toolbar, ToolbarButton, ToolbarGroup } from '@/components/ui/liqui/toolbar';

/**
 * Isolated component verification fixture route (`?liqui-fixtures=1`).
 * Never imported eagerly by the main bundle; used by Playwright smoke gates.
 */
export const LiquiFixturesPage: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState('cnxhkh');
  const [tabValue, setTabValue] = useState('t1');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ctaCount, setCtaCount] = useState(0);

  return (
    <div
      data-testid="liqui-fixtures-root"
      className="min-h-screen p-8 space-y-8 relative overflow-x-clip"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      {/* Decorative Aurora hero check */}
      <section className="relative rounded-3xl border p-8 overflow-hidden" style={{ borderColor: 'var(--border-subtle)' }}>
        <AuroraBackground
          data-testid="fixture-glin-aurora"
          blobCount={2}
          duration={18}
          colors={['#2563eb', '#38bdf8']}
          intensity={0.35}
        />
        <DotPattern
          data-testid="fixture-glin-dot"
          dotOpacity={0.22}
          gap={20}
        />
        <div className="relative z-10 space-y-4">
          <h1 className="text-xl font-bold">STUDYHUB Liqui + GlinUI Component Fixtures</h1>
          <div className="flex flex-wrap items-center gap-4">
            <Button
              variant="accent"
              data-testid="fixture-primary-cta"
              onClick={() => setCtaCount((c) => c + 1)}
            >
              Thao tác chính (<span data-testid="fixture-cta-count">{ctaCount}</span>)
            </Button>

            <BlurFade data-testid="fixture-glin-blurfade" once duration={240} blur={2} yOffset={6}>
              <Surface className="px-4 py-2 text-sm font-semibold">
                Khung công thức BlurFade
              </Surface>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Toolbar + Select check */}
      <section className="space-y-3">
        <Toolbar aria-label="Thanh công cụ kiểm thử">
          <ToolbarGroup>
            <ToolbarButton onClick={() => setCtaCount((c) => c + 1)}>Nút Toolbar</ToolbarButton>
          </ToolbarGroup>
        </Toolbar>

        <div>
          <Select value={selectedCourse} onValueChange={(v) => { if (v) setSelectedCourse(v); }}>
            <SelectTrigger data-testid="fixture-select-trigger" aria-label="Chọn môn thử">
              <SelectValue />
            </SelectTrigger>
            <SelectContent data-testid="fixture-select-popup">
              <SelectGroup>
                <SelectGroupLabel>Học phần</SelectGroupLabel>
                <SelectItem value="is2099">Cơ sở dữ liệu</SelectItem>
                <SelectItem value="mat1052">Xác suất thống kê</SelectItem>
                <SelectItem value="cnxhkh">Chủ nghĩa xã hội khoa học</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </section>

      {/* Tabs + sliding TabsIndicator check */}
      <section className="max-w-lg space-y-3">
        <Tabs value={tabValue} onValueChange={(v) => { if (typeof v === 'string') setTabValue(v); }}>
          <TabsList>
            <TabsTab value="t1" data-testid="fixture-tab-1">Chặng 1</TabsTab>
            <TabsTab value="t2" data-testid="fixture-tab-2">Chặng 2</TabsTab>
            <TabsTab value="t3" data-testid="fixture-tab-3">Chặng 3</TabsTab>
            <TabsIndicator data-testid="fixture-tabs-indicator" />
          </TabsList>
          <TabsPanel value="t1" className="pt-3">
            <Surface className="p-4 text-sm">Nội dung Chặng 1</Surface>
          </TabsPanel>
          <TabsPanel value="t2" className="pt-3">
            <Surface className="p-4 text-sm">Nội dung Chặng 2</Surface>
          </TabsPanel>
          <TabsPanel value="t3" className="pt-3">
            <Surface className="p-4 text-sm">Nội dung Chặng 3</Surface>
          </TabsPanel>
        </Tabs>
      </section>

      {/* Drawer check */}
      <section>
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerTrigger data-testid="fixture-drawer-trigger">
            Mở Sổ tay thử
          </DrawerTrigger>
          <DrawerContent side="right" data-testid="fixture-drawer-popup">
            <div className="p-5 space-y-3">
              <DrawerTitle>Sổ tay thử</DrawerTitle>
              <DrawerDescription>Kiểm tra Drawer enter/exit và trả focus.</DrawerDescription>
              <DrawerClose>Đóng</DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      </section>
    </div>
  );
};

export default LiquiFixturesPage;
