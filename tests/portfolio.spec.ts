import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('desktop content, images, accessibility, and keyboard mission navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => { if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1:5173')) errors.push(`${response.status()}: ${response.url()}`) })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('BrendanFlynn')
  for (const name of ['Kenai.', 'Koda.', 'Arctos.']) await expect(page.getByRole('heading', { name, exact: true })).toBeVisible()
  for (const image of await page.locator('img').all()) {
    await image.scrollIntoViewIfNeeded()
    await expect(image).toBeVisible()
    await expect.poll(() => image.evaluate(node => node instanceof HTMLImageElement && node.complete && node.naturalWidth > 0)).toBe(true)
  }
  const detect = page.getByRole('tab', { name: '01 Detect' })
  await detect.click()
  await detect.press('ArrowRight')
  await expect(page.getByRole('tab', { name: '02 Localize' })).toBeFocused()
  await expect(page.getByRole('tabpanel')).toContainText('VL53L1X')
  await page.keyboard.press('End')
  await expect(page.getByRole('tabpanel')).toContainText('manual-flight testing')
  await page.keyboard.press('Home')
  await expect(detect).toHaveAttribute('aria-selected', 'true')
  await page.locator('.discipline summary').first().click()
  await expect(page.locator('.discipline').first()).toHaveAttribute('open', '')
  await expect(page.getByRole('heading', { name: 'CorrectAI', exact: true })).toBeVisible()
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0)
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(results.violations).toEqual([])
  expect(errors).toEqual([])
})

test('mobile menu supports focus, Escape, and section navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Menu', exact: true })
  await menu.click()
  await expect(page.getByRole('navigation').getByRole('link', { name: 'About', exact: true })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await menu.click()
  const menuAudit = await new AxeBuilder({ page }).include('header').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(menuAudit.violations).toEqual([])
  await page.getByRole('navigation').getByRole('link', { name: 'Systems', exact: true }).click()
  await expect(page).toHaveURL(/#systems$/)
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
  await expect(page.locator('#systems')).toBeFocused()
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(results.violations).toEqual([])
})

test('layout stays inside the viewport across desktop, laptop, tablet, and phone', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, height] of [[1920,1080], [1366,768], [820,1180], [390,844], [320,740]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    for (const section of ['#top','#about','#systems','.drone','#experience','#projects','#beyond','#contact']) {
      await page.locator(section).scrollIntoViewIfNeeded()
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, `${width} × ${height} at ${section}`).toBeLessThanOrEqual(1)
    }
  }
})

test('ambient preference persists and system reduced motion overrides it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Ambient motion on', exact: true })
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
  await page.reload()
  await expect(page.getByRole('button', { name: 'Ambient motion off', exact: true })).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('button', { name: 'Ambient motion off', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.getByRole('button', { name: 'Reduced motion', exact: true })).toBeDisabled()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
})
