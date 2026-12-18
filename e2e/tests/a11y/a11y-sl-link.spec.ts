import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { getFocusedElement } from '../../utils/getFocusedElement.js';
import { hasMainHorizontalOverflow } from '../../utils/checkForHorizontalScroll.js';

const WCAG_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22a',
  'wcag22aa',
];

test.describe('sl-link accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/sl-link');
  });

  test('should have no accessibility violations in standard viewport', async ({
    page,
  }) => {
    const results = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('should have no accessibility violations in 320px width of <main>', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 376, height: 667 }); // 320px width + 56px collapsed navigation
    await page.goto('/sl-link'); // for Firefox to properly apply the viewport size before page load
    await page.getByRole('button', { name: 'Collapse navigation' }).click();

    const results = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('component fits without horizontal scroll', async ({ page }) => {
    await page.setViewportSize({ width: 376, height: 667 }); // 320px width + 56px collapsed navigation
    await page.goto('/sl-link'); // for Firefox to properly apply the viewport size before page load
    await page.getByRole('button', { name: 'Collapse navigation' }).click();

    const hasOverflow = await hasMainHorizontalOverflow(page);
    expect(hasOverflow).toBe(false);
  });

  test('should have correct tab order', async ({ page, browserName }) => {
    // WebKit on macOS skips links on Tab unless "Press Tab to highlight each item" is enabled.
    test.skip(
      browserName === 'webkit',
      'WebKit does not tab to links by default',
    );

    const activeElements = [
      'Internal link',
      'Back to accordion',
      'Internal link in new tab (opens in a new tab)',
      'External link (opens in a new tab)',
      'Email link',
      'Telephone link',
      'Focus me',
    ] as const;

    await page.getByRole('button', { name: 'Collapse navigation' }).click();

    for (const activeElement of activeElements) {
      await page.keyboard.press('Tab');
      const focusedOn = await getFocusedElement(page);
      expect(focusedOn?.replace(/\s+/g, ' ')).toBe(activeElement);
    }
  });

  test('should announce that a link opens in a new tab', async ({ page }) => {
    await expect(
      page.getByRole('link', {
        name: 'Internal link in new tab (opens in a new tab)',
      }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'External link (opens in a new tab)' }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Email link', exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Telephone link', exact: true }),
    ).toBeVisible();
  });

  test('should hide the indicator icons from assistive technology', async ({
    page,
  }) => {
    const icons = page.locator('sl-link [part="icon"]');
    await expect(icons).toHaveCount(6);
    for (const icon of await icons.all()) {
      await expect(icon).not.toHaveAccessibleName(/.+/);
    }
  });

  test('should activate internal link with Enter', async ({ page }) => {
    const link = page.getByRole('link', { name: 'Internal link', exact: true });
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/sl-button$/);
  });

  test('should open new tab link with Enter', async ({ page }) => {
    const link = page.getByRole('link', { name: /Internal link in new tab/ });
    await link.focus();
    await expect(link).toBeFocused();

    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.keyboard.press('Enter'),
    ]);
    await expect(newPage).toHaveURL(/\/sl-button$/);
  });

  test('should not activate link with Space', async ({ page }) => {
    const link = page.getByRole('link', { name: 'Internal link', exact: true });
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page).toHaveURL(/\/sl-link$/);
  });

  test('should have a visible focus indicator', async ({ page }) => {
    await page.getByRole('button', { name: 'Collapse navigation' }).click();
    const link = page.getByRole('link', { name: 'Internal link', exact: true });
    await link.focus();
    await expect(link).toBeFocused();

    const outline = await link.evaluate((el) => {
      const host = el.closest('sl-link') ?? el;
      const anchorStyle = getComputedStyle(el);
      const hostStyle = getComputedStyle(host);
      return {
        anchor:
          anchorStyle.outlineStyle !== 'none' &&
          anchorStyle.outlineWidth !== '0px',
        host:
          hostStyle.outlineStyle !== 'none' && hostStyle.outlineWidth !== '0px',
      };
    });
    expect(outline.anchor || outline.host).toBe(true);
  });
});
