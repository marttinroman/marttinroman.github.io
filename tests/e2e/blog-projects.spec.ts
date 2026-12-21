import { expect, test } from '@playwright/test';

test.describe('Blog & Projects Multi-Page Verification Suite', () => {
  test('should expose Home, Blog, and Projects links in both header and footer on index.html', async ({
    page,
  }) => {
    await page.goto('/index.html');

    const headerNav = page.locator('header nav[aria-label="Primary navigation"]');
    const footerNav = page.locator('footer nav[aria-label="Footer navigation"]');

    await expect(headerNav.locator('a[href="index.html"]')).toBeVisible();
    await expect(headerNav.locator('a[href="blog/index.html"]')).toBeVisible();
    await expect(headerNav.locator('a[href="projects/index.html"]')).toBeVisible();

    await expect(footerNav.locator('a[href="index.html"]')).toBeVisible();
    await expect(footerNav.locator('a[href="blog/index.html"]')).toBeVisible();
    await expect(footerNav.locator('a[href="projects/index.html"]')).toBeVisible();
  });

  test('should show Blog titles and summaries only on list, filter, open full post, and navigate back', async ({
    page,
  }) => {
    await page.goto('/index.html');
    await page.locator('header nav a[href="blog/index.html"]').click();
    await expect(page).toHaveURL(/\/blog\/index\.html$/);

    const cards = page.locator('#collection-list article');
    await expect(cards).toHaveCount(3);
    await expect(page.locator('#collection-count')).toHaveText('3');

    // Verify full body text is NOT rendered in the listing page
    const listText = (await page.locator('#collection-list').textContent()) ?? '';
    expect(listText).not.toContain('Why latency is usually not just the model');
    expect(listText).not.toContain('Every sensor fails in a different way');

    // Filter by AI
    await page.locator('#collection-filters button[data-filter="ai"]').click();
    await expect(cards).toHaveCount(1);

    // Open full post
    await cards.first().locator('h2 a').click();
    await expect(page).toHaveURL(/\/blog\/post\.html\?slug=evaluating-ai-agents-deterministic-gates/);
    await expect(page.locator('.article-content')).toContainText(
      'Testing probabilistic systems in CI/CD',
    );

    // Navigate back to Blog
    await page.locator('#detail-pagination a[href="index.html"]').click();
    await expect(page).toHaveURL(/\/blog\/index\.html$/);

    // Navigate back to Home
    await page.locator('header nav a[href="../index.html"]').click();
    await expect(page).toHaveURL(/\/index\.html$/);
  });

  test('should list 5 own and 7 enterprise projects, exclude non-sharable NDA terms, and open detail view', async ({
    page,
  }) => {
    await page.goto('/projects/index.html');

    const cards = page.locator('#collection-list article');
    await expect(cards).toHaveCount(12);
    await expect(page.locator('#collection-count')).toHaveText('12');

    // Filter independent (5)
    await page.locator('#collection-filters button[data-filter="independent"]').click();
    await expect(cards).toHaveCount(5);

    // Filter enterprise (7)
    await page.locator('#collection-filters button[data-filter="enterprise"]').click();
    await expect(cards).toHaveCount(7);

    // Ensure non-sharable terms are strictly absent
    const enterpriseText = (await page.locator('#collection-list').textContent()) ?? '';
    expect(enterpriseText.toLowerCase()).not.toContain('aderant');
    expect(enterpriseText.toLowerCase()).not.toContain('onyx suite');

    // Open first enterprise project and switch language to ES
    await cards.first().locator('h2 a').click();
    await expect(page).toHaveURL(/\/projects\/project\.html\?slug=/);
    await expect(page.locator('.article-content')).toBeVisible();

    await page.locator('#lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('#detail-pagination')).toContainText('Volver a Proyectos');
    await expect(page.locator('#detail-pagination')).toContainText('Volver al Inicio');
  });

  test('should persist language and theme across Home, Blog, and Projects', async ({ page }) => {
    await page.goto('/index.html');
    await page.locator('#lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');

    // Toggle to light theme
    const wasDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    await page.locator('#theme-toggle').click();

    await page.locator('header nav a[href="blog/index.html"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    const isDarkOnBlog = await page.evaluate(() =>
      document.documentElement.classList.contains('dark'),
    );
    expect(isDarkOnBlog).toBe(!wasDark);
    await expect(page.locator('[data-i18n="blog_title"]')).toContainText(
      'Blog de Ingeniería, IA, Robótica y Computer Vision',
    );
  });

  test('should show friendly 404 state for unknown slug', async ({ page }) => {
    await page.goto('/blog/post.html?slug=does-not-exist');
    await expect(page.locator('#detail-container')).toContainText('Entry not found');
    await expect(page.locator('#detail-container a[href="index.html"]')).toBeVisible();
    await expect(page.locator('#detail-container a[href="../index.html"]')).toBeVisible();
  });

  test('should work directly over file:// protocol without CORS errors', async ({ page }) => {
    const fileUrl = `file://${process.cwd()}/index.html`;
    await page.goto(fileUrl);
    await page.locator('header nav a[href="blog/index.html"]').click();
    await expect(page.locator('#collection-list article')).toHaveCount(3);
    await page.locator('#collection-list article').first().locator('h2 a').click();
    await expect(page.locator('.article-content')).toBeVisible();
    await page.locator('header nav a[href="../projects/index.html"]').click();
    await expect(page.locator('#collection-list article')).toHaveCount(12);
  });
});
