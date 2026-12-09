/**
 * @file Documentation End-to-End Tests
 * @description Tests documentation index.
 */
import { test, expect } from '@playwright/test';

test.describe('Documentation', () => {
  /**
   * Should load documentation index and display key sections.
   */
  test('should load documentation index', async ({ page }) => {
    await page.goto('/documentation');
    await expect(
      page.getByRole('heading', { name: /documentation/i, level: 1 })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /single brewery/i })
    ).toBeVisible();
    await expect(page.getByText(/Get a single brewery/i)).toBeVisible();
    await expect(page.getByText(/Returns a list of breweries/i)).toBeVisible();
  });

  test('should preserve markdown links, anchors, and list styling', async ({
    page,
  }) => {
    await page.goto('/documentation');

    const heading = page.getByRole('heading', { name: 'Bulk data', level: 2 });
    await expect(heading).toHaveAttribute('id', 'bulk-data');

    const anchor = heading.locator('a.anchor-link');
    await expect(anchor).toHaveAttribute('href', '#bulk-data');
    await expect(anchor).toHaveAttribute('aria-hidden', 'true');
    await expect(anchor).toHaveAttribute('tabindex', '-1');
    await expect
      .poll(() =>
        anchor.evaluate((el) => getComputedStyle(el, '::before').content)
      )
      .toBe('"#"');

    const externalLink = page.getByRole('link', {
      name: 'Dataset repository',
      exact: true,
    });
    await expect(externalLink).toHaveAttribute('target', '_blank');
    await expect(externalLink).toHaveAttribute('rel', /noreferrer/);

    const internalLink = page
      .getByRole('link', {
        name: 'by_type',
        exact: true,
      })
      .first();
    await expect(internalLink).toHaveAttribute('href', '#by_type');
    await expect(internalLink).not.toHaveAttribute('target', '_blank');

    await expect(
      page.locator('#markdown-content strong', { hasText: 'Note:' }).first()
    ).toBeVisible();

    const listStyle = await page
      .locator('#markdown-content ul')
      .first()
      .evaluate((el) => getComputedStyle(el).listStyleType);
    expect(listStyle).toBe('disc');
  });
});
