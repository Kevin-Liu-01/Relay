import { test, expect } from '@playwright/test';
import { once } from 'node:events';
import { createLiveServer } from '../../hosted/local.mjs';

test('one-sentence composer keeps every run control reachable, sized and keyboard operable', async ({
  page,
}) => {
  const server = createLiveServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await expect(page.getByRole('heading', { level: 1, name: 'Relay' })).toBeVisible();
    await expect(
      page.locator('.composer').getByRole('group', { name: 'Model access' }),
    ).toBeVisible();
    await expect(page.locator('.connection-status')).toHaveCount(0);
    await page.evaluate(() => document.fonts.ready);
    const measurements = [];
    for (const width of [1920, 1440, 1280, 1024, 800, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      const geometry = await page.evaluate(() => {
        const rect = (selector) => {
          const { top, bottom, left, right, height } = document
            .querySelector(selector)
            .getBoundingClientRect();
          return { top, bottom, left, right, height };
        };
        return {
          width: innerWidth,
          height: innerHeight,
          overflow: document.documentElement.scrollWidth > innerWidth,
          nav: rect('.nav'),
          arena: rect('.arena'),
          composer: rect('.composer'),
          access: rect('.access-switch'),
          run: rect('.run-actions'),
        };
      });
      measurements.push(geometry);
      expect(geometry.overflow).toBe(false);
      // Header, stage and composer stack without overlap; the composer sits at the bottom.
      expect(geometry.arena.top).toBeGreaterThanOrEqual(geometry.nav.bottom - 1);
      expect(geometry.composer.top).toBeGreaterThanOrEqual(geometry.arena.bottom - 1);
      expect(geometry.height - geometry.composer.bottom).toBeLessThanOrEqual(24);
      // At the narrowest widths Run may take its own row below the access switch.
      if (geometry.run.top < geometry.access.bottom) {
        expect(geometry.access.right + 4).toBeLessThanOrEqual(geometry.run.left);
        expect(
          Math.abs(
            (geometry.access.top + geometry.access.bottom) / 2 -
              (geometry.run.top + geometry.run.bottom) / 2,
          ),
        ).toBeLessThan(1);
      }
      // One sentence on wide screens.
      if (width >= 1280) expect(geometry.composer.height).toBeLessThan(80);
      for (const name of ['Task', 'Model', 'Interface']) {
        const control = page.getByRole('combobox', { name, exact: true });
        await expect(control).toBeInViewport();
        expect((await control.boundingBox()).height).toBeGreaterThanOrEqual(38);
      }
      for (const name of ['Your key', 'Run']) {
        const control = page.getByRole('button', { name, exact: true });
        await expect(control).toBeInViewport();
        expect((await control.boundingBox()).height).toBeGreaterThanOrEqual(34);
      }
      if ([1440, 800, 390].includes(width))
        await page.screenshot({
          path: `evidence/visual/relay-integrated-header-${width}.png`,
          fullPage: true,
        });
    }
    const task = page.getByRole('combobox', { name: 'Task', exact: true });
    await task.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(task).toBeFocused();
    await test.info().attach('header-geometry', {
      body: JSON.stringify(measurements, null, 2),
      contentType: 'application/json',
    });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
