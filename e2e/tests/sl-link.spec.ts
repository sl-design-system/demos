import { expect, test } from '@playwright/test';

test.describe('sl-link', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/sl-link');
  });

  test('should render all links', async ({ page }) => {
    await expect(page.locator('sl-link')).toHaveCount(6);
    await expect(
      page.getByRole('link', { name: 'Internal link', exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Back to accordion' }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /Internal link in new tab/ }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /External link/ }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Email link' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Telephone link' }),
    ).toBeVisible();
  });

  test('should show the indicator icon matching the link type', async ({
    page,
  }) => {
    const iconFor = (text: string) =>
      page
        .locator('sl-link')
        .filter({ hasText: text })
        .locator('[part="icon"]');

    await expect(iconFor('Internal link').first()).toHaveAttribute(
      'name',
      'arrow-right',
    );
    await expect(iconFor('Back to accordion')).toHaveAttribute(
      'name',
      'arrow-left',
    );
    await expect(iconFor('Internal link in new tab')).toHaveAttribute(
      'name',
      'square-arrow-up-right',
    );
    await expect(iconFor('External link')).toHaveAttribute(
      'name',
      'arrow-up-right-from-square',
    );
    await expect(iconFor('Email link')).toHaveAttribute('name', 'envelope');
    await expect(iconFor('Telephone link')).toHaveAttribute('name', 'mobile');
  });

  test('should navigate to internal link in the same tab', async ({ page }) => {
    await page
      .getByRole('link', { name: 'Internal link', exact: true })
      .click();
    await expect(page).toHaveURL(/\/sl-button$/);
  });

  test('should open internal link with target="_blank" in a new tab', async ({
    page,
  }) => {
    const link = page.getByRole('link', { name: /Internal link in new tab/ });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');

    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      link.click(),
    ]);
    await expect(newPage).toHaveURL(/\/sl-button$/);
    await expect(page).toHaveURL(/\/sl-link$/);
  });

  test('should open external link in a new tab', async ({ page, context }) => {
    await context.route('https://sanomalearning.design/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<p>External</p>' }),
    );

    const link = page.getByRole('link', { name: /External link/ });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      link.click(),
    ]);
    await expect(newPage).toHaveURL('https://sanomalearning.design/');
    await expect(page).toHaveURL(/\/sl-link$/);
  });

  test('should not open email and telephone links in a new tab', async ({
    page,
  }) => {
    const email = page.getByRole('link', { name: 'Email link' });
    const tel = page.getByRole('link', { name: 'Telephone link' });

    await expect(email).toHaveAttribute(
      'href',
      'mailto:team@sanomalearning.design',
    );
    await expect(email).not.toHaveAttribute('target');
    await expect(tel).toHaveAttribute('href', 'tel:+31201234567');
    await expect(tel).not.toHaveAttribute('target');
  });

  test('should reflect the styling attributes', async ({ page }) => {
    const link = (text: string) =>
      page.locator('sl-link').filter({ hasText: text });

    await expect(link('Back to accordion')).toHaveAttribute(
      'variant',
      'primary',
    );
    await expect(link('Internal link in new tab')).toHaveAttribute(
      'fill',
      'outline',
    );
    await expect(link('External link')).toHaveAttribute('fill', 'ghost');
    await expect(link('Email link')).toHaveAttribute('shape', 'pill');
    await expect(link('Telephone link')).toHaveAttribute('size', 'sm');
  });
});
