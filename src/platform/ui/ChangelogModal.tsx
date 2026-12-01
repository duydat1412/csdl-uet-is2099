import React from 'react';
import {
  BackpackIcon,
  CheckCircledIcon,
  ClipboardIcon,
  DesktopIcon,
  HomeIcon,
  LightningBoltIcon,
  MagnifyingGlassIcon,
  MixIcon,
  MoonIcon,
  ReaderIcon,
  SunIcon,
} from '@radix-ui/react-icons';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogDismiss,
  DialogTitle,
} from '@/components/ui/liqui/dialog';
import { Surface } from '@/components/common/Surface';
import { RichText } from '../../components/common/RichText';
import { APP_VERSION, CHANGELOG_ENTRIES } from '../version';
import { CommandPalette, type CommandPaletteAction, type CommandPaletteProps } from './CommandPalette';

export { CommandPalette, type CommandPaletteAction, type CommandPaletteProps };

export interface ChangelogModalProps {
  open: boolean;
  onClose: () => void;
}

export const ChangelogModal: React.FC<ChangelogModalProps> = ({ open, onClose }) => {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent
        aria-label="Nhật ký cập nhật phiên bản STUDYHUB"
        className="lq-shell-dialog w-[min(42rem,calc(100vw-2rem))] max-h-[84vh] flex flex-col"
        glass={{ elevated: true, radius: 26, blur: 1, refraction: 100, bezel: 26 }}
      >
        <div className="relative flex flex-col max-h-[78vh]">
          <DialogDismiss aria-label="Đóng nhật ký cập nhật" className="!top-0 !right-0" />

          <div
            className="pb-3 pr-9 border-b space-y-1.5"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent-primary)',
                border: '1px solid var(--accent-border)',
              }}
            >
              STUDYHUB · {APP_VERSION}
            </div>
            <DialogTitle className="text-lg">Nhật ký Cập nhật (Change Logs)</DialogTitle>
            <DialogDescription className="!mt-0.5">
              Lịch sử phát triển và nâng cấp nền tảng học tập đa môn
            </DialogDescription>
          </div>

          <div className="mt-4 overflow-y-auto pr-1 space-y-3.5">
            {CHANGELOG_ENTRIES.map((entry) => (
              <Surface key={entry.version} className="p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor:
                          entry.tag === 'beta' ? 'var(--lq-accent)' : 'var(--bg-subtle)',
                        color: entry.tag === 'beta' ? 'var(--lq-accent-fg)' : 'var(--text-primary)',
                      }}
                    >
                      {entry.version}
                    </span>
                    <span className="text-sm font-bold">{entry.headline}</span>
                  </div>
                  <span className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    {entry.date}
                  </span>
                </div>

                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {entry.highlights.map((item, i) => (
                    <li key={i}>
                      <RichText content={item} />
                    </li>
                  ))}
                </ul>
              </Surface>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const FloatingGlassDockIcons = {
  Home: HomeIcon,
  LayoutDashboard: CheckCircledIcon,
  BookOpen: ReaderIcon,
  FlaskConical: MixIcon,
  ClipboardCheck: ClipboardIcon,
  GraduationCap: BackpackIcon,
  Flame: LightningBoltIcon,
  Search: MagnifyingGlassIcon,
  Sun: SunIcon,
  Moon: MoonIcon,
  Monitor: DesktopIcon,
};
