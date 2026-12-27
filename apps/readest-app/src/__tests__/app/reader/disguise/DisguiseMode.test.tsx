import { fireEvent, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import DisguiseMode from '@/app/reader/disguise/DisguiseMode';

afterEach(() => {
  document.title = '';
});

it('keeps the same viewer mounted while hiding and revealing it', async () => {
  const mounted = vi.fn();
  const unmounted = vi.fn();
  const Viewer = () => {
    useEffect(() => {
      mounted();
      return unmounted;
    }, []);
    return <div data-testid='original-viewer'>Reader engine</div>;
  };

  document.title = 'My Book';
  render(
    <DisguiseMode>
      <Viewer />
    </DisguiseMode>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'ChatGPT mode' }));
  expect(await screen.findByText('New chat')).toBeTruthy();
  expect(document.title).toBe('ChatGPT');
  expect(screen.getByTestId('original-viewer').parentElement?.getAttribute('aria-hidden')).toBe(
    'true',
  );

  fireEvent.click(screen.getByRole('button', { name: 'Show book' }));
  expect(screen.getByTestId('original-viewer').parentElement?.getAttribute('aria-hidden')).toBe(
    'false',
  );
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.getByTestId('original-viewer').parentElement?.getAttribute('aria-hidden')).toBe(
    'true',
  );
  expect(mounted).toHaveBeenCalledTimes(1);
  expect(unmounted).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole('button', { name: 'Normal mode' }));
  expect(document.title).toBe('My Book');
  expect(mounted).toHaveBeenCalledTimes(1);
  expect(unmounted).not.toHaveBeenCalled();
});
