import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('typeprose.mode', 'custom');
    localStorage.setItem('typeprose.customText', 'type these words');
  });
  await page.goto('/');
  await expect(page.getByTestId('passage')).toHaveText('type these words');
});

test('composition keystrokes leave the run and dialogs alone', async ({ page }) => {
  const stage = page.getByRole('textbox', { name: 'Type the passage' });
  await page.keyboard.type('t');
  await stage.dispatchEvent('compositionstart');
  for (const key of ['Backspace', 'Tab', 'Escape']) {
    await stage.dispatchEvent('keydown', { key, isComposing: true });
  }
  await stage.dispatchEvent('compositionend');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByTestId('passage').locator('span.text-bone')).toHaveText('t');

  await page.keyboard.press('Escape');
  const search = page.getByRole('textbox', { name: 'Search commands' });
  await search.fill('custom');
  await search.dispatchEvent('keydown', { key: 'Enter', isComposing: true });
  await expect(search).toBeFocused();
  await page.keyboard.press('Enter');
  const paste = page.getByRole('textbox', { name: 'Custom text to type' });
  await expect(paste).toHaveValue('type these words');
  for (const key of ['Enter', 'Escape']) {
    await paste.dispatchEvent('keydown', { key, isComposing: true });
  }
  await expect(paste).toBeFocused();
});

test('arrow navigation keeps the active command visible and identified', async ({ page }) => {
  await page.keyboard.press('Escape');
  const search = page.getByRole('textbox', { name: 'Search commands' });
  await search.press('ArrowUp');
  const last = page.getByText('Music · ambient', { exact: true });
  await expect(last).toBeInViewport();
  const selected = page.getByRole('option', { selected: true });
  await expect(selected).toContainText('Music · ambient');
  await expect(search).toHaveAttribute('aria-activedescendant', 'command-music-ambient');
  await search.press('ArrowDown');
  await expect(selected).toContainText('Restart passage');
  await expect(selected).toBeInViewport();
});
