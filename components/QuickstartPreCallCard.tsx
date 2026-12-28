'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Loader2, PhoneCall, Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ModelSelect } from './ModelSelect';
import { ThinkingLevelChoice } from './ThinkingLevelChoice';
import { VISUAL_TOPIC_CARDS } from '@/lib/banking-topics';
import {
  MODEL_OPTIONS,
  supportsThinkingLevel,
  type SupportedModel,
  type ThinkingLevel,
} from '@/lib/gemini-live-models';

type QuickstartPreCallCardProps = {
  isLoading: boolean;
  error: string | null;
  onStartConversation: () => void;
  model: SupportedModel;
  onModelChange: (model: SupportedModel) => void;
  thinkingLevel: ThinkingLevel | undefined;
  onThinkingLevelChange: (level: ThinkingLevel | undefined) => void;
};

export function QuickstartPreCallCard({
  isLoading,
  error,
  onStartConversation,
  model,
  onModelChange,
  thinkingLevel,
  onThinkingLevelChange,
}: QuickstartPreCallCardProps) {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="relative flex min-h-0 w-full flex-1 flex-col overflow-y-auto">
      <div className="relative h-40 w-full shrink-0 sm:h-48">
        <Image
          src="/images/marwar-hero-banner.jpg"
          alt="जोधपुर मारवाड़ का सूर्यास्त"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-[#f4ead8]" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between px-4 py-4 sm:px-6">
          <div className="rounded-full border border-white/35 bg-[#fffdf9]/90 px-3.5 py-1.5 text-xs font-bold text-[#0b4f38] shadow-md backdrop-blur-md">
            मारवाड़ ग्रामीण बैंक
          </div>
          <button
            type="button"
            onClick={() => setShowSettings((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-[#fffdf9]/90 text-[#0b4f38] shadow-md backdrop-blur-md"
            aria-expanded={showSettings}
            aria-label="आवाज़ सेटिंग"
          >
            <Settings2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <main className="relative z-10 mx-auto -mt-16 flex w-full max-w-3xl flex-1 flex-col items-center px-4 pb-6 sm:-mt-20 sm:px-6">
        <section className="animate-fade-up flex w-full flex-col items-center">
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-[#fffdf9] bg-[#f5e7cf] shadow-[0_18px_40px_rgba(11,79,56,0.22)] sm:h-36 sm:w-36">
            <Image
              src="/images/manager-sa.jpg"
              alt="मारवाड़ी ग्रामीण बैंक मैनेजर सा"
              fill
              priority
              sizes="176px"
              className="object-cover object-top"
            />
          </div>
          <p className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#1e1710] sm:text-3xl">
            मैनेजर सा
          </p>
          <p className="mt-1 text-base font-semibold text-[#0f6b4b]">खम्मा घणी सा</p>
        </section>

        <div className="mt-5 grid w-full grid-cols-2 gap-3 sm:gap-4">
          {VISUAL_TOPIC_CARDS.map((card, index) => (
            <button
              key={card.id}
              type="button"
              onClick={onStartConversation}
              disabled={isLoading}
              className={`animate-fade-up group overflow-hidden rounded-[1.4rem] border border-[#d9c4a0] bg-[#fffdf9] text-left shadow-[0_10px_24px_rgba(80,48,16,0.12)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(80,48,16,0.16)] disabled:opacity-70 ${index === 0 ? 'animate-fade-up-d1' : 'animate-fade-up-d2'}`}
            >
              <span className="relative block aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 50vw, 360px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="block px-3 py-3 text-center text-base font-bold text-[#1e1710] sm:text-lg">
                {card.title}
              </span>
            </button>
          ))}
        </div>

        <Button
          onClick={onStartConversation}
          disabled={isLoading}
          className="animate-fade-up-d3 mt-5 h-14 w-full max-w-md rounded-full bg-[#0f6b4b] text-lg font-bold text-[#fffdf9] shadow-[0_12px_28px_rgba(15,107,75,0.32)] hover:bg-[#0b4f38] hover:text-[#fffdf9] disabled:hover:bg-[#0f6b4b]"
          aria-label={isLoading ? 'कॉल लग रयी है' : 'मैनेजर सा सूं बात करें'}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-6 w-6 animate-spin" />
              लग रयी है...
            </>
          ) : (
            <>
              <PhoneCall className="h-6 w-6" />
              बात करें
            </>
          )}
        </Button>
        {error && (
          <p className="mt-3 max-w-md text-center text-sm font-medium text-destructive">
            कॉल नहीं लगी सा. फेर सूं कोशिश करो.
          </p>
        )}

        {showSettings && (
          <div className="mt-6 w-full max-w-md rounded-2xl border border-[#d9c4a0] bg-[#fffdf9] px-5 py-5 shadow-sm">
            <ModelSelect
              label="आवाज़ मॉडल"
              options={MODEL_OPTIONS}
              value={model}
              onChange={onModelChange}
              disabled={isLoading}
            />
            {supportsThinkingLevel(model) && (
              <ThinkingLevelChoice
                thinkingLevel={thinkingLevel}
                onThinkingLevelChange={onThinkingLevelChange}
                disabled={isLoading}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
