import { expect, test, type Page } from '@playwright/test';
import { carpetToCheck, collectErrors } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The floor/ })).toBeVisible();
}

test('from a service to a receipt: five steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The floor' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Wood flooring/ }).check();
  await page.getByRole('checkbox', { name: 'Hall, stairs and landing' }).check();
  await page.getByRole('radio', { name: 'Engineered boards', exact: true }).check();
  await page.getByRole('radio', { name: 'Herringbone', exact: true }).check();
  await page.getByRole('radio', { name: 'Please supply and fit', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /The room as it is/ })).toBeFocused();
  await page.getByLabel('Roughly how much floor, in total?').fill('18.5');
  await page.getByRole('radio', { name: 'Carpet', exact: true }).check();
  await page.getByRole('radio', { name: 'Timber floorboards', exact: true }).check();
  await page.getByRole('group', { name: /old floor tiles or black adhesive/ }).getByRole('radio', { name: 'Not sure', exact: true }).check();
  await page.getByRole('group', { name: 'Is there underfloor heating?' }).getByRole('radio', { name: 'No', exact: true }).check();
  await page.getByLabel(/How many stairs/).fill('13');
  await page.getByRole('radio', { name: 'We’d like help moving furniture', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Where and when/ })).toBeFocused();
  await page.getByRole('radio', { name: 'In one to three months', exact: true }).check();
  await page.getByLabel('Area or neighbourhood').fill('Golden Triangle');
  await page.getByLabel(/Postcode/).fill('NR2 2AA');
  await page.getByLabel(/Anything else we should know/).fill('The hall has a tiled porch we want to keep.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@strake-visitor.example');
  await page.getByRole('radio', { name: 'Email', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  const review = page.locator('.review');
  await expect(review).toContainText('Wood flooring');
  await expect(review).toContainText('Herringbone');
  await expect(review).toContainText('18.5 m²');
  await expect(review).toContainText('Timber floorboards');
  await expect(review).toContainText('Golden Triangle, NR2 2AA');
  await expect(review).toContainText('In one to three months');
  await expect(page.getByText('This asks for a quotation — it is not a booking.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).toContainText('Demo request recorded');
  await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is booked unless you accept the quotation.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The floor/ })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Herringbone', exact: true })).not.toBeChecked();
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Wood flooring/ })).toBeFocused();
  await page.getByRole('radio', { name: /Laminate and luxury vinyl/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText(/Choose/);
  const group = page.getByRole('group', { name: 'Which rooms?' });
  await expect(group).toHaveAttribute('aria-describedby', /error/);
});

test('the form asks what a fitter needs — and never for codes, when the home is empty or bank details', async ({ page }) => {
  await openForm(page, '?service=subfloor-preparation');
  await page.getByRole('checkbox', { name: 'Kitchen' }).check();
  await page.getByRole('checkbox', { name: 'Creaking or springy boards' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('group', { name: 'What is underneath, if you know?' })).toBeVisible();
  await expect(page.getByText(/laid before 2000 can contain asbestos/)).toBeVisible();
  const words = (await page.locator('form').innerText()).toLowerCase();
  for (const never of ['alarm code', 'key safe', 'away on', 'bank account', 'sort code']) expect(words).not.toContain(never);
});

test('room by room: the area helper adds up the rooms and fills in the answer', async ({ page }) => {
  await openForm(page, '?service=laminate-and-vinyl');
  await page.getByRole('checkbox', { name: 'Kitchen' }).check();
  await page.getByRole('radio', { name: 'Luxury vinyl, click-together', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('Work it out room by room').click();
  await page.getByLabel('Room 1 length').fill('4.2');
  await page.getByLabel('Room 1 width').fill('3');
  await page.getByRole('button', { name: 'Add a room' }).click();
  await page.getByLabel('Room 2 length').fill('2,5');
  await page.getByLabel('Room 2 width').fill('2');
  await expect(page.locator('.area-total')).toContainText('17.6 m²');
  await page.getByRole('button', { name: 'Use this total' }).click();
  await expect(page.getByLabel('Roughly how much floor, in total?')).toHaveValue('17.6');
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await openForm(page, '?service=floor-sanding');
  await expect(page.getByRole('radio', { name: /Floor sanding and finishing/ })).toBeChecked();
  await page.getByRole('checkbox', { name: 'Living or dining room' }).check();
  await page.getByRole('radio', { name: 'Pine floorboards', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or neighbourhood').fill('Hellesdon');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call', exact: true }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@strake-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('01632 960 999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the floor/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The floor/ })).toBeFocused();
});

test('carpet: the shortest way through, and the done steps can be revisited', async ({ page }) => {
  await carpetToCheck(page);
  await page.getByRole('button', { name: /The room as it is.*change/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The room as it is/ })).toBeFocused();
  await expect(page.getByLabel('Roughly how much floor, in total?')).toHaveValue('28');
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '01632 960 512' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
