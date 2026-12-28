'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { PhoneOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

type QuickstartConversationLayoutProps = {
  statusPanel: ReactNode;
  transcriptPanel: ReactNode;
  visualizer: ReactNode;
  controls: ReactNode;
  onEndConversation: () => void;
};

export function QuickstartConversationLayout({
  statusPanel,
  transcriptPanel,
  visualizer,
  controls,
  onEndConversation,
}: QuickstartConversationLayoutProps) {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[#f4ead8] text-left">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/marwar-hero-banner.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f4ead8]/40 via-[#f4ead8]/85 to-[#f4ead8]" />
      </div>

      <header className="relative z-10 flex shrink-0 items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-md">
            <Image
              src="/images/manager-sa.jpg"
              alt=""
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-bold leading-none text-[#1e1710]">मैनेजर सा</p>
            <p className="mt-1 text-xs font-semibold text-[#0f6b4b]">ग्रामीण बैंक सहायक</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {statusPanel}
          <Button
            variant="destructive"
            size="sm"
            className="h-10 rounded-full bg-[#b42318] px-4 text-sm font-bold text-white hover:bg-[#8f1d14]"
            onClick={onEndConversation}
            aria-label="कॉल बंद करो"
            title="कॉल बंद करो"
          >
            <PhoneOff className="h-4 w-4" />
            बंद करो
          </Button>
        </div>
      </header>

      <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col gap-3 px-4 pb-4 sm:px-6 lg:flex-row lg:gap-6">
        <main className="flex min-h-0 flex-1 flex-col">
          <div className="flex min-h-0 flex-1 items-center justify-center">{visualizer}</div>
          <div className="shrink-0 pb-2 pt-3">{controls}</div>
        </main>

        <aside className="h-44 shrink-0 lg:h-auto lg:w-[22rem] lg:self-stretch">
          {transcriptPanel}
        </aside>
      </div>
    </div>
  );
}
