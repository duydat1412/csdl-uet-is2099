import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Surface } from '@/components/common/Surface';
import { AuroraBackground } from '@/components/ui/glin/aurora-background';
import { BlurFade } from '@/components/ui/glin/blur-fade';
import { DotPattern } from '@/components/ui/glin/dot-pattern';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';

describe('Liqui + GlinUI Task 1 Foundations', () => {
  it('renders flat Surface tones cleanly', () => {
    render(
      <Surface tone="coach" data-testid="surface-box">
        Nội dung đọc phẳng
      </Surface>,
    );
    const el = screen.getByTestId('surface-box');
    expect(el).toHaveTextContent('Nội dung đọc phẳng');
    expect(el.style.backgroundColor).toContain('--coach-bg');
  });

  it('guards BlurFade cleanly when IntersectionObserver is absent and keeps Aurora/Dot decorative layers non-interactive', () => {
    render(
      <div className="relative">
        <AuroraBackground data-testid="test-aurora" blobCount={2} duration={18} />
        <DotPattern data-testid="test-dot" />
        <BlurFade data-testid="test-blur" once duration={240} blur={2} yOffset={6}>
          <span>Công thức mẫu</span>
        </BlurFade>
      </div>,
    );

    expect(screen.getByTestId('test-aurora')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('test-aurora').className).toContain('pointer-events-none');
    expect(screen.getByTestId('test-dot')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('test-blur').style.opacity).toBe('1');
  });

  it('renders upstream Liqui Select and Tabs cleanly in jsdom', () => {
    render(
      <div>
        <Select defaultValue="cnxhkh">
          <SelectTrigger aria-label="Chọn môn">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="is2099">IS2099</SelectItem>
            <SelectItem value="cnxhkh">PHI1002</SelectItem>
          </SelectContent>
        </Select>

        <Tabs defaultValue="a">
          <TabsList>
            <TabsTab value="a">Tab A</TabsTab>
            <TabsTab value="b">Tab B</TabsTab>
            <TabsIndicator />
          </TabsList>
          <TabsPanel value="a">Panel A</TabsPanel>
          <TabsPanel value="b">Panel B</TabsPanel>
        </Tabs>
      </div>,
    );

    expect(screen.getByRole('combobox', { name: 'Chọn môn' })).toBeInTheDocument();
    expect(screen.getByText('Panel A')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Tab B' }));
    expect(screen.getByText('Panel B')).toBeInTheDocument();
  });
});
