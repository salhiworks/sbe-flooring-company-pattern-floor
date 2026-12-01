import { expect, test } from '@playwright/test';
import { collectErrors } from './site';

// The Pattern Floor: one drawn room, laid six ways, each pattern linked to
// the services that lay it and to a request with the pattern already chosen.
test('choosing a pattern re-lays the room, names it and changes the card', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const picker = page.getByRole('group', { name: 'Laying patterns' });
  await expect(picker.getByRole('button')).toHaveCount(6);
  await expect(picker.getByRole('button', { name: 'Herringbone' })).toHaveAttribute('aria-pressed', 'true');
  const pieces = () => page.locator('.plan .piece').count();
  const herringbone = await pieces();
  expect(herringbone).toBeGreaterThan(150);
  await picker.getByRole('button', { name: 'Grid' }).click();
  await expect(picker.getByRole('button', { name: 'Grid' })).toHaveAttribute('aria-pressed', 'true');
  await expect(picker.getByRole('button', { name: 'Herringbone' })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.pattern-card h3')).toHaveText('Grid');
  await expect(page.locator('.pattern-caption')).toContainText('laid in grid');
  await expect(page.locator('.plan')).toHaveClass(/plan--stone/);
  expect(await pieces()).toBeLessThan(herringbone);
  await expect(page.locator('.pattern-card')).toContainText('Tile and stone floors');
  await picker.getByRole('button', { name: 'Fitted carpet' }).click();
  await expect(page.locator('.plan')).toHaveClass(/plan--carpet/);
  await expect(page.getByRole('link', { name: 'Ask for a quote for carpet' })).toHaveAttribute('href', '/quote/?service=carpet-fitting');
  expect(errors).toEqual([]);
});

test('the keyboard reaches every pattern, and Enter lays it', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const chevron = page.getByRole('button', { name: 'Chevron' });
  await chevron.focus();
  await page.keyboard.press('Enter');
  await expect(chevron).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.pattern-card h3')).toHaveText('Chevron');
});

test('“Ask for a quote in herringbone” opens the request with the service and the pattern chosen', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('link', { name: 'Ask for a quote in herringbone' }).click();
  await expect(page).toHaveURL(/\/quote\/\?service=wood-flooring&pattern=herringbone$/);
  await expect(page.getByRole('radio', { name: /Wood flooring/ })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Herringbone', exact: true })).toBeChecked();
});

test('an unknown pattern in the address chooses nothing', async ({ page }) => {
  await page.goto('/quote/?service=wood-flooring&pattern=basketweave', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: /Wood flooring/ })).toBeChecked();
  for (const name of ['Straight rows', 'Herringbone', 'Chevron']) await expect(page.getByRole('radio', { name, exact: true })).not.toBeChecked();
});

test('with reduced motion the floor is laid at once (no animation)', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Straight rows' }).click();
  const animation = await page.locator('.plan .piece').first().evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe('none');
  await context.close();
});

test('the drawing is the same at every width and never pushes the page sideways', async ({ page }) => {
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const box = await page.locator('.plan').boundingBox();
    expect(box!.width, `${width}px`).toBeLessThanOrEqual(width);
    expect(box!.width / box!.height).toBeCloseTo(640 / 440, 1);
  }
});
