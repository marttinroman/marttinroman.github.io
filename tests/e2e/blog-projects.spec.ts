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
    await expect(cards).toHaveCount(5);
    await expect(page.locator('#collection-count')).toHaveText('5');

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
    await expect(page.locator('#collection-list article')).toHaveCount(5);
    await page.locator('#collection-list article').first().locator('h2 a').click();
    await expect(page.locator('.article-content')).toBeVisible();
    await page.locator('header nav a[href="../projects/index.html"]').click();
    await expect(page.locator('#collection-list article')).toHaveCount(12);
  });

  test('should omit empty media wrappers when entries have no media field', async ({ page }) => {
    await page.goto('/blog/index.html');
    await expect(page.locator('#collection-list [data-media-preview]')).toHaveCount(2);
    await expect(
      page.locator('#collection-list article').nth(2).locator('[data-media-preview]'),
    ).toHaveCount(0);
  });

  test('should show video in EN, image in ES, and preserve emojis/hashtags for South Korea safety guide', async ({
    page,
  }) => {
    await page.goto('/blog/post.html?slug=south-korea-humanoid-safety-guide');
    await expect(page.locator('[data-media-detail="video"] video source')).toHaveAttribute(
      'src',
      'https://github.com/marttinroman/marttinroman.github.io/releases/download/blog-media/south-korea-humanoid-safety-guide-en.mp4',
    );
    await expect(page.locator('.article-content')).toContainText('🤖🦺');
    await expect(page.locator('.article-content')).toContainText('#HumanoidRobotics');

    await page.locator('#lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('[data-media-detail="image"] img')).toHaveAttribute(
      'src',
      '../docs/img/blog/south-korea-humanoid-safety-guide-es.webp',
    );
    await expect(page.locator('.article-content')).toContainText('#RobóticaHumanoide');
  });

  test('should show video in EN and image in ES for the Weight Diffusion post', async ({ page }) => {
    await page.goto('/blog/post.html?slug=weight-diffusion-humanoid-policies');
    await expect(page.locator('[data-media-detail="video"] video source')).toHaveAttribute(
      'src',
      'https://github.com/marttinroman/marttinroman.github.io/releases/download/blog-media/weight-diffusion-humanoid-policies-en.mp4',
    );
    await expect(page.locator('[data-media-detail="video"] video')).toHaveAttribute(
      'poster',
      '../docs/img/blog/weight-diffusion-humanoid-policies-en.webp',
    );

    await page.locator('#lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('[data-media-detail="image"] img')).toHaveAttribute(
      'src',
      '../docs/img/blog/weight-diffusion-humanoid-policies-es.webp',
    );
  });

  test('should render youtube thumbnail on preview without iframe and embed on http detail', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'BLOG_DATA', {
        configurable: true,
        get() {
          return [
            {
              slug: 'yt-media-test',
              date: '2026-12-28',
              category: 'ai',
              tags: ['AI', 'Video'],
              readTime: '2 min',
              title: { en: 'YouTube Media Test', es: 'Prueba YouTube' },
              summary: { en: 'Testing YouTube preview and embed.', es: 'Probando YouTube.' },
              body: { en: '## Details\n\nBody text.', es: '## Detalles\n\nTexto.' },
              media: {
                type: 'youtube',
                src: 'https://youtu.be/dQw4w9WgXcQ',
                alt: { en: 'Demo video', es: 'Video demo' },
              },
            },
          ];
        },
        set() {},
      });
    });

    await page.goto('/blog/index.html');
    const preview = page.locator('#collection-list [data-media-preview="youtube"]');
    await expect(preview).toBeVisible();
    await expect(preview.locator('img')).toHaveAttribute('src', /dQw4w9WgXcQ/);
    await expect(page.locator('#collection-list iframe')).toHaveCount(0);

    await preview.click();
    await expect(page).toHaveURL(/\/blog\/post\.html\?slug=yt-media-test/);
    const iframe = page.locator('[data-media-detail="youtube"] iframe');
    await expect(iframe).toBeVisible();
    await expect(iframe).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
  });

  test('should render youtube fallback on file:// and native video player for MP4 releases', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'BLOG_DATA', {
        configurable: true,
        get() {
          return [
            {
              slug: 'yt-file-test',
              date: '2026-12-28',
              category: 'ai',
              tags: ['AI'],
              readTime: '2 min',
              title: { en: 'YouTube Local Test', es: 'Prueba YouTube Local' },
              summary: { en: 'Fallback test.', es: 'Prueba fallback.' },
              body: { en: 'Body.', es: 'Cuerpo.' },
              media: {
                type: 'youtube',
                src: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                alt: { en: 'Demo video', es: 'Video demo' },
              },
            },
            {
              slug: 'release-video-test',
              date: '2026-12-27',
              category: 'robotics',
              tags: ['Robotics'],
              readTime: '2 min',
              title: { en: 'Release MP4 Test', es: 'Prueba MP4 Release' },
              summary: { en: 'GitHub Release MP4 test.', es: 'Prueba MP4 Release.' },
              body: { en: 'Body.', es: 'Cuerpo.' },
              media: {
                type: 'video',
                src: 'https://github.com/marttinroman/marttinroman.github.io/releases/download/blog-media/demo.mp4',
                alt: { en: 'Release demo', es: 'Demo release' },
              },
            },
          ];
        },
        set() {},
      });
    });

    await page.goto(`file://${process.cwd()}/blog/post.html?slug=yt-file-test`);
    const fallback = page.locator('[data-media-detail="youtube-fallback"] a');
    await expect(fallback).toBeVisible();
    await expect(fallback).toHaveAttribute('href', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');

    await page.goto('/blog/post.html?slug=release-video-test');
    const source = page.locator('[data-media-detail="video"] video source');
    await expect(source).toHaveAttribute(
      'src',
      'https://github.com/marttinroman/marttinroman.github.io/releases/download/blog-media/demo.mp4',
    );
  });
});
