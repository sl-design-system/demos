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
    const activeElements = [
      'Internal link',
      'Back to accordion',
      'Internal link in new tab (opens in a new tab)',
      'External link (opens in a new tab)',
      'Email link',
      'Telephone link',
      'Focus me',
    ] as const;

    // WebKit on macOS only moves focus to links with Alt+Tab by default.
    const nextFocusKey = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';

    await page.getByRole('button', { name: 'Collapse navigation' }).click();

    for (const activeElement of activeElements) {
      await page.keyboard.press(nextFocusKey);
      const focusedOn = await getFocusedElement(page);
      // Normalize whitespace; WebKit's innerText drops the space before the
      // visually hidden "(opens in a new tab)" text.
      const normalized = focusedOn
        ?.replace(/\s*\(/g, ' (')
        .replace(/\s+/g, ' ');
      expect(normalized).toBe(activeElement);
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

  test('should have a visible focus indicator', async ({
    page,
    browserName,
  }) => {
    await page.getByRole('button', { name: 'Collapse navigation' }).click();

    // Focus via the keyboard so :focus-visible applies.
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    const link = page.getByRole('link', { name: 'Internal link', exact: true });
    await expect(link).toBeFocused();

    // The focus ring is drawn on the slotted anchor; by default its outline is
    // `transparent solid`, so also verify the color is not transparent.
    const outline = await link.evaluate((el) => {
      const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(el);
      const alpha = outlineColor
        .match(/rgba?\(([^)]+)\)/)?.[1]
        .split(/[\s,/]+/)[3];
      return {
        style: outlineStyle,
        width: parseFloat(outlineWidth),
        transparent:
          outlineColor === 'transparent' ||
          (alpha !== undefined && parseFloat(alpha) === 0),
      };
    });

    expect(outline.style).not.toBe('none');
    expect(outline.width).toBeGreaterThan(0);
    expect(outline.transparent).toBe(false);
  });
});
