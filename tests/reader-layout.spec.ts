import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const width of [1440, 820, 390, 320]) {
  test(`portfolio reading flow and ARVP evidence at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/')
    await expect(page.locator('.compact-project')).toHaveCount(2)
    await expect(page.locator('.compact-job h3', { hasText: 'Correct-AI' })).toHaveCount(1)
    await expect(page.locator('.compact-research')).toBeVisible()
    await expect(page.locator('.compact-projects')).not.toContainText('Correct-AI')
    await expect(page.locator('.hero h1')).toContainText('Brendan')
    if (width === 1440 || width === 390) {
      const homepageAccessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(homepageAccessibility.violations).toEqual([])
    }
    await page.getByRole('link', { name: 'Explore the ARVP project' }).click()
    await expect(page.locator('#arvp-title')).toBeFocused()
    await expect(page).toHaveTitle('ARVP — Brendan Flynn')
    await expect(page.locator('.featured-case').first()).toHaveAttribute('id', 'battery-swaps')
    await expect(page.locator('#battery-swaps > .case-photo-grid img')).toHaveCount(2)
    await expect(page.locator('#electrical-layout .case-photo-grid img')).toHaveCount(3)
    const layoutPhotos = await page.locator('#electrical-layout .case-photo-grid img').evaluateAll(images => images.map(image => image.getAttribute('src')))
    expect(layoutPhotos.map(src => src?.match(/657\d/)?.[0])).toEqual(['6574', '6576', '6575'])
    await expect(page.locator('#recovery .case-photo img')).toHaveAttribute('src', /6577-display/)
    await expect(page.locator('#battery-swaps .engineering-details')).not.toHaveAttribute('open')
    const details = page.locator('#battery-swaps .engineering-details summary')
    await details.focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('#battery-swaps .engineering-details')).toHaveAttribute('open')
    await expect(page.locator('#battery-swaps .detail-reading img')).toHaveAttribute('src', /6579-display/)
    await page.locator('details').evaluateAll(items => items.forEach(item => { if (item instanceof HTMLDetailsElement) item.open = true }))
    await page.locator('img').evaluateAll(images => Promise.all(images.map(image => { if (image instanceof HTMLImageElement) { image.loading = 'eager'; return image.decode() } })))
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false)
    expect(errors).toEqual([])
    await page.screenshot({ path: `.cache/review/reader-arvp-expanded-${width}.png`, fullPage: true })
    await page.locator('details').evaluateAll(items => items.forEach(item => { if (item instanceof HTMLDetailsElement) item.open = false }))
    await page.screenshot({ path: `.cache/review/reader-arvp-${width}.png`, fullPage: true })
    if (width === 1440 || width === 390) {
      const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(accessibility.violations).toEqual([])
    }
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
  await expect(page.locator('#can-interface')).toHaveAttribute('open')
  await expect(page.locator('#can-interface')).toBeFocused()
  await page.reload()
  await expect(page.locator('#can-interface')).toHaveAttribute('open')
  await page.getByRole('link', { name: 'Battery pods', exact: true }).click()
  await expect(page.locator('#battery-swaps')).toBeFocused()
  await expect(page).toHaveURL(/#\/projects\/arvp\/battery-swaps$/)
  const skip = page.getByRole('link', { name: 'Skip to engineering case studies' })
  await skip.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#battery-swaps')).toBeFocused()
})
