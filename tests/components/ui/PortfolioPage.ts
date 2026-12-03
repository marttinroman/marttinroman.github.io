import { expect } from '@playwright/test';
import { UiBase } from '@ui/UiBase';

export class PortfolioPage extends UiBase {
  // Locators
  readonly langToggle = this.page.locator('#lang-toggle');
  readonly themeToggle = this.page.locator('#theme-toggle');
  readonly heroTitle = this.page.locator('[data-i18n="hero_title"]');
  readonly heroBio = this.page.locator('[data-i18n="hero_bio"]');
  readonly availabilityBadge = this.page.locator('[data-i18n="hero_availability"]');
  readonly githubHeroBtn = this.page.locator('a[href="https://github.com/marttinroman"]');
  readonly linkedinHeroBtn = this.page.locator('a[href="https://linkedin.com/in/marttinroman"]');
  readonly downloadCvBtn = this.page.locator('#download-cv-btn');
  readonly contactBtn = this.page.locator('a[href^="mailto:"]');
  readonly copyEmailBtn = this.page.locator('#copy-email-btn');
  readonly toast = this.page.locator('#toast');
  readonly avatarImg = this.page.locator('img[alt*="Marttin Roman"]');
  readonly presentationVideo = this.page.locator('#presentation-video');
  readonly videoUnmuteOverlay = this.page.locator('#video-unmute-overlay');
  readonly certBadgeImg = this.page.locator(
    'img[src*="google-cloud-computing-foundations-certificate.png"]',
  );

  readonly flagshipRepoLink = this.page.locator('a[href*="autonomous-qa-engine"]');

  // Atomic Test Components (ATCs)
  async loadPortfolio() {
    await this.goto('/');
    await expect(this.heroTitle).toBeVisible();
  }

  async verifyInitialEnglishLocale() {
    const lang = await this.getHtmlAttribute('lang');
    expect(lang).toBe('en');
    await expect(this.availabilityBadge).toHaveText('Available for remote & international roles');
    await expect(this.heroTitle).toHaveText('| 🤖 AI Agentic Engineer | ⚙️  Backend Developer | 💻 QA Automation SDET 🧪 |');
    await expect(this.downloadCvBtn).toBeVisible();
    await expect(this.downloadCvBtn).toContainText('Download CV');
  }

  async toggleLanguageToSpanish() {
    await this.langToggle.click();
    const lang = await this.getHtmlAttribute('lang');
    expect(lang).toBe('es');
    await expect(this.availabilityBadge).toHaveText('Disponible para roles remotos e internacionales');
    await expect(this.heroTitle).toHaveText('| 🤖 AI Agentic Engineer | ⚙️  Backend Developer | 💻 QA Automation SDET 🧪 |');
    await expect(this.downloadCvBtn).toBeVisible();
    await expect(this.downloadCvBtn).toContainText('Descargar CV');
  }

  async toggleTheme() {
    const wasDark = await this.isElementDark();
    await this.themeToggle.click();
    const isDarkNow = await this.isElementDark();
    expect(isDarkNow).toBe(!wasDark);
  }

  async verifyOutboundRepositories() {
    for (const repoUrl of this.config.expectedRepositories) {
      const link = this.page.locator(`a[href="${repoUrl}"]`);
      await expect(link).toBeAttached();
      const target = await link.getAttribute('target');
      const rel = await link.getAttribute('rel');
      expect(target).toBe('_blank');
      expect(rel).toContain('noopener');
      expect(rel).toContain('noreferrer');
    }
  }

  async triggerEmailCopy() {
    await this.copyEmailBtn.click();
    await expect(this.toast).toBeVisible();
    await expect(this.toast).toHaveClass(/opacity-100/);
  }

  async verifyPresentationVideo() {
    await expect(this.presentationVideo).toBeVisible();
    await expect(this.presentationVideo).toHaveAttribute('autoplay', '');
    await expect(this.presentationVideo).toHaveAttribute('loop', '');
    const poster = await this.presentationVideo.getAttribute('poster');
    expect(poster).toContain('video-poster.jpg');
    const source = this.presentationVideo.locator('source').first();
    const src = await source.getAttribute('src');
    expect(src).toContain(this.config.expectedVideoSlug);
  }

  async verifyVideoSoundActivation() {
    // Si el overlay está visible por política de autoplay del navegador, hacer click para activar sonido
    if (await this.videoUnmuteOverlay.isVisible()) {
      await this.videoUnmuteOverlay.click();
      await expect(this.videoUnmuteOverlay).toBeHidden();
    }
    const isMuted = await this.presentationVideo.evaluate((v: HTMLVideoElement) => v.muted);
    expect(isMuted).toBe(false);
  }

  async verifyOutboundCertifications() {
    await expect(this.certBadgeImg).toBeVisible();
    for (const credUrl of this.config.expectedCredentials) {
      const link = this.page.locator(`a[href="${credUrl}"]`).first();
      await expect(link).toBeAttached();
      const target = await link.getAttribute('target');
      const rel = await link.getAttribute('rel');
      expect(target).toBe('_blank');
      expect(rel).toContain('noopener');
      expect(rel).toContain('noreferrer');
    }
  }

  async verifyHeroActionOrderAndCvDownload() {
    const heroLinks = this.downloadCvBtn.locator('..').locator('a');
    await expect(heroLinks).toHaveCount(4);
    await expect(heroLinks.nth(0)).toHaveAttribute('href', 'https://github.com/marttinroman');
    await expect(heroLinks.nth(1)).toHaveAttribute('href', 'https://linkedin.com/in/marttinroman');
    await expect(heroLinks.nth(2)).toHaveAttribute('href', this.config.expectedCvPath);
    await expect(heroLinks.nth(2)).toHaveAttribute('download', this.config.expectedCvFilename);
    const contactHref = await heroLinks.nth(3).getAttribute('href');
    expect(contactHref).toContain(`mailto:${this.config.expectedEmail}`);

    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadCvBtn.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe(this.config.expectedCvFilename);
    expect(await download.failure()).toBeNull();
  }

  async verifyHeroSocialAndActionIcons() {
    if (!(await this.isElementDark())) {
      await this.themeToggle.click();
    }
    expect(await this.isElementDark()).toBe(true);

    const githubDarkImg = this.githubHeroBtn.locator('img[src*="github-dark-gradient.png"]');
    const githubLightSvg = this.githubHeroBtn.locator('svg');

    await expect(githubDarkImg).toBeVisible();
    const darkImgLoaded = await githubDarkImg.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
    );
    expect(darkImgLoaded).toBe(true);
    await expect(githubLightSvg).toBeHidden();
    await expect(this.linkedinHeroBtn.locator('svg')).toBeVisible();
    await expect(this.downloadCvBtn.locator('svg')).toBeVisible();
    await expect(this.contactBtn.locator('svg')).toBeVisible();

    await this.themeToggle.click();
    expect(await this.isElementDark()).toBe(false);

    await expect(githubLightSvg).toBeVisible();
    await expect(githubDarkImg).toBeHidden();
    await expect(this.linkedinHeroBtn.locator('svg')).toBeVisible();
    await expect(this.downloadCvBtn.locator('svg')).toBeVisible();
    await expect(this.contactBtn.locator('svg')).toBeVisible();
  }
}
