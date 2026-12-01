import React, { useState } from 'react';
import { BookOpen, Compass, Layers } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { AuroraBackground } from '@/components/ui/glin/aurora-background';
import { BlurFade } from '@/components/ui/glin/blur-fade';
import { DotPattern } from '@/components/ui/glin/dot-pattern';
import { Button } from '@/components/ui/liqui/button';
import {
  Dialog,
  DialogActions,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDismiss,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/liqui/dialog';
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
import { Slider, SliderControl, SliderLabel, SliderThumb, SliderTrack, SliderValue } from '@/components/ui/liqui/slider';
import { Switch, SwitchLabel } from '@/components/ui/liqui/switch';
import { TabBar, TabBarItem } from '@/components/ui/liqui/tab-bar';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import { Toolbar, ToolbarButton, ToolbarGroup } from '@/components/ui/liqui/toolbar';

/**
 * Isolated component verification fixture route (`?liqui-fixtures=1`, DEV-only).
 * Never included in production chunks; exercised by Playwright smoke & reduced-prefs gates.
 */
export const LiquiFixturesPage: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState('cnxhkh');
  const [tabValue, setTabValue] = useState('t1');
  const [dockTab, setDockTab] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [focusEnabled, setFocusEnabled] = useState(false);
  const [sprintMinutes, setSprintMinutes] = useState(25);
  const [ctaCount, setCtaCount] = useState(0);

  return (
    <div
      data-testid="liqui-fixtures-root"
      className="min-h-screen p-8 space-y-8 relative overflow-x-clip"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      {/* Decorative Aurora hero check + CTA contrast */}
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

      {/* Toolbar roving focus + Select open/close trajectory */}
      <section className="space-y-4">
        <Toolbar aria-label="Thanh công cụ kiểm thử" data-testid="fixture-toolbar">
          <ToolbarGroup>
            <ToolbarButton
              data-testid="fixture-toolbar-btn-1"
              onClick={() => setCtaCount((c) => c + 1)}
            >
              Nút một
            </ToolbarButton>
            <ToolbarButton
              data-testid="fixture-toolbar-btn-2"
              onClick={() => setCtaCount((c) => c + 2)}
            >
              Nút hai
            </ToolbarButton>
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

      {/* Floating TabBar spring pill check */}
      <section className="max-w-md space-y-2">
        <div data-testid="fixture-tabbar">
          <TabBar
            value={dockTab}
            onValueChange={(v) => { if (typeof v === 'string') setDockTab(v); }}
          >
            <TabBarItem value="home" data-testid="fixture-tabbar-1" icon={<Compass className="size-[19px]" />}>
              Trang chủ
            </TabBarItem>
            <TabBarItem value="lesson" data-testid="fixture-tabbar-2" icon={<BookOpen className="size-[19px]" />}>
              Bài học
            </TabBarItem>
            <TabBarItem value="arena" data-testid="fixture-tabbar-3" icon={<Layers className="size-[19px]" />}>
              Phòng thi
            </TabBarItem>
          </TabBar>
        </div>
      </section>

      {/* Switch & Slider individual lens refraction controls */}
      <section className="max-w-sm space-y-4">
        <SwitchLabel>
          <span>Chế độ tập trung</span>
          <Switch
            data-testid="fixture-switch-root"
            checked={focusEnabled}
            onCheckedChange={setFocusEnabled}
            aria-label="Bật chế độ tập trung"
          />
        </SwitchLabel>

        <Slider
          data-testid="fixture-slider-root"
          value={sprintMinutes}
          onValueChange={(v) => {
            if (typeof v === 'number') setSprintMinutes(v);
          }}
          min={5}
          max={45}
          step={5}
        >
          <div className="mb-1 flex items-center justify-between text-xs font-medium">
            <SliderLabel>Nhịp học Sprint</SliderLabel>
            <SliderValue>{(v) => `${v} phút`}</SliderValue>
          </div>
          <SliderControl>
            <SliderTrack>
              <SliderThumb aria-label="Thời lượng Sprint" />
            </SliderTrack>
          </SliderControl>
        </Slider>
      </section>

      {/* Drawer & Dialog enter/exit + Escape focus return */}
      <section className="flex flex-wrap items-center gap-4">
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

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger data-testid="fixture-dialog-trigger" className="lq-squircle inline-flex items-center rounded-[14px] px-4 py-2 text-sm font-medium border" style={{ borderColor: 'var(--border-subtle)' }}>
            Mở Hộp thoại thử
          </DialogTrigger>
          <DialogContent data-testid="fixture-dialog-popup">
            <DialogDismiss />
            <DialogTitle>Xác nhận thử</DialogTitle>
            <DialogDescription>Kiểm tra Dialog scale + opacity và trả focus.</DialogDescription>
            <DialogActions>
              <DialogClose nativeButton={false} render={<Button variant="glass">Hủy</Button>} />
            </DialogActions>
          </DialogContent>
        </Dialog>
      </section>
    </div>
  );
};

export default LiquiFixturesPage;
