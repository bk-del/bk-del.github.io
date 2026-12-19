import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const width of [1440, 820, 390, 320]) {
  test(`portfolio reading flow and ARVP evidence at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('/')
    await expect(page.locator('.compact-project')).toHaveCount(2)
    await expect(page.locator('.compact-job h3', { hasText: 'Correct-AI' })).toHaveCount(1)
    await expect(page.locator('.compact-research')).toBeVisible()
    await expect(page.locator('.compact-projects')).not.toContainText('Correct-AI')
    await expect(page.locator('.hero h1')).toContainText('Brendan')
    if (width === 1440 || width === 390) {
      const homepageAccessibility = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(homepageAccessibility.violations).toEqual([])
    }
    await page.getByRole('link', { name: 'Explore my time at ARVP' }).click()
    await expect(page.locator('#arvp-title')).toBeFocused()
    await expect(page).toHaveTitle('ARVP — Brendan Flynn')
    await expect(page.locator('.arvp-scorecard')).toHaveCount(7)
    await page.getByRole('link', { name: /Battery system redesign/ }).click()
    await expect(page.locator('#battery-swaps')).toBeFocused()
    const batteryPhotos = page.locator('#battery-swaps > .case-photo-grid img')
    await expect(batteryPhotos).toHaveCount(3)
    await expect(batteryPhotos.last()).toHaveAttribute('src', /6579-display/)
    await expect(page.getByRole('heading', { name: 'Decisions and constraints' })).toBeVisible()
    await expect(page.locator('main details')).toHaveCount(0)
    await expect(page.locator('#battery-swaps .detail-reading img')).toHaveCount(0)
    await page.locator('img').evaluateAll((images) =>
      Promise.all(
        images.map((image) => {
          if (image instanceof HTMLImageElement) {
            image.loading = 'eager'
            return image.decode()
          }
        }),
      ),
    )
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false)
    expect(errors).toEqual([])
    await page.screenshot({ path: `.cache/review/reader-arvp-${width}.png`, fullPage: true })
    if (width === 1440 || width === 390) {
      const accessibility = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(accessibility.violations).toEqual([])
    }
    await page.getByRole('link', { name: 'Back to ARVP overview' }).first().click()
    await page.getByRole('link', { name: /Electronics layout/ }).click()
    await expect(page.locator('#electrical-layout .case-photo-grid img')).toHaveCount(3)
    const layoutPhotos = await page
      .locator('#electrical-layout .case-photo-grid img')
      .evaluateAll((images) => images.map((image) => image.getAttribute('src')))
    expect(layoutPhotos.map((src) => src?.match(/657\d/)?.[0])).toEqual(['6574', '6576', '6575'])
    await page.getByRole('link', { name: 'Back to ARVP overview' }).first().click()
    await page.getByRole('link', { name: /Competition recovery/ }).click()
    await expect(page.locator('#recovery .case-photo img')).toHaveAttribute('src', /6577-display/)
    await page.getByRole('link', { name: 'Back to ARVP overview' }).first().click()
    await page.getByRole('link', { name: 'Back to projects', exact: false }).click()
    await expect(page.locator('#projects')).toBeFocused()
    await expect(page.locator('.hero')).toHaveCount(1)
    await expect(page).not.toHaveTitle('ARVP — Brendan Flynn')
    await page.goBack()
    await expect(page.locator('#arvp-title')).toBeVisible()
  })
}

test('ARVP deep links support reload, jump navigation, and the skip link', async ({ page }) => {
  await page.goto('/#/projects/arvp/can-interface')
  await expect(page.locator('#can-interface').getByRole('heading', { name: 'My contribution' })).toBeVisible()
  await expect(page.locator('#can-interface')).toBeFocused()
  await page.reload()
  await expect(page.locator('#can-interface').getByRole('heading', { name: 'My contribution' })).toBeVisible()
  await page.getByRole('link', { name: 'Back to ARVP overview' }).first().click()
  await page.getByRole('link', { name: /Battery system redesign/ }).click()
  await expect(page.locator('#battery-swaps')).toBeFocused()
  await expect(page).toHaveURL(/#\/projects\/arvp\/battery-swaps$/)
  const skip = page.getByRole('link', { name: 'Skip to case study' })
  await skip.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#battery-swaps')).toBeFocused()
})
