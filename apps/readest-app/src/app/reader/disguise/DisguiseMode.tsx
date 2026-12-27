'use client';

import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';

const ChatGPTSkin = lazy(() => import('./ChatGPTSkin'));

export default function DisguiseMode({
  children,
  bookTitle,
}: {
  children: ReactNode;
  bookTitle?: string;
}) {
  const [active, setActive] = useState(false);
  const [showReader, setShowReader] = useState(false);

  useEffect(() => {
    if (!active) return;
    const previousTitle = document.title;
    document.title = 'ChatGPT';
    return () => {
      document.title = bookTitle || previousTitle;
    };
  }, [active, bookTitle]);

  useEffect(() => {
    if (!active) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowReader(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [active]);

  const toggleMode = () => {
    setShowReader(false);
    setActive((current) => !current);
  };

  return (
    <section
      className='relative h-full min-w-0 grow overflow-hidden'
      data-disguise-mode={active ? 'chatgpt' : undefined}
    >
      {active && (
        <Suspense fallback={null}>
          <ChatGPTSkin
            showReader={showReader}
            onToggleReader={() => setShowReader((value) => !value)}
          />
        </Suspense>
      )}
      <div
        className={
          active
            ? 'absolute inset-y-14 right-0 left-0 z-10 md:left-[260px] bottom-20! overflow-hidden'
            : 'flex h-full'
        }
        aria-hidden={active && !showReader ? 'true' : 'false'}
        inert={active && !showReader}
        style={active && !showReader ? { visibility: 'hidden' } : undefined}
      >
        {children}
      </div>
      <button
        type='button'
        onClick={toggleMode}
        aria-label={active ? 'Normal mode' : 'ChatGPT mode'}
        className='absolute right-3 bottom-4 z-30 rounded-full border border-base-300 bg-base-100 px-4 py-2 text-sm text-base-content shadow-sm hover:bg-base-200'
      >
        {active ? '...' : 'ChatGPT'}
      </button>
    </section>
  );
}
